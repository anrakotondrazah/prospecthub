import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const createPublicBookingSchema = z.object({
  scheduled_at: z.string(),
  booker_name: z.string().min(1, 'Le nom est obligatoire'),
  booker_email: z.string().email('Email invalide'),
  booker_phone: z.string().optional(),
  timezone: z.string().default('Europe/Paris'),
  responses: z.record(z.string(), z.unknown()).optional(),
  notes: z.string().optional(),
})

type RouteParams = {
  params: Promise<{ slug: string }>
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const supabase = await createClient()
    const { slug } = await params

    // No auth required for public booking page

    // Get meeting type by slug
    const { data: meetingType, error: fetchError } = await supabase
      .from('meeting_types')
      .select(`
        id,
        name,
        slug,
        description,
        duration,
        color,
        location_type,
        location_details,
        buffer_before,
        buffer_after,
        min_notice,
        max_days_ahead,
        requires_confirmation,
        questions,
        organization:organization_id (
          name,
          logo_url
        ),
        owner:owner_id (
          id,
          raw_user_meta_data
        )
      `)
      .eq('slug', slug)
      .eq('is_active', true)
      .single()

    if (fetchError || !meetingType) {
      return NextResponse.json(
        { success: false, message: 'Type de rendez-vous non trouve ou inactif' },
        { status: 404 }
      )
    }

    // Get available slots for requested date
    const searchParams = request.nextUrl.searchParams
    const date = searchParams.get('date')

    let availableSlots = null
    if (date) {
      // Call the SQL function to get available slots
      const { data: slots, error: slotsError } = await supabase
        .rpc('get_available_slots', {
          p_meeting_type_id: meetingType.id,
          p_date: date,
          p_timezone: searchParams.get('timezone') || 'Europe/Paris',
        })

      if (!slotsError) {
        availableSlots = slots
      }
    }

    return NextResponse.json({
      success: true,
      meeting_type: meetingType,
      available_slots: availableSlots,
    })
  } catch (error) {
    console.error('Public booking API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const supabase = await createClient()
    const { slug } = await params

    // No auth required for public booking

    // Get meeting type by slug
    const { data: meetingType, error: fetchError } = await supabase
      .from('meeting_types')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .single()

    if (fetchError || !meetingType) {
      return NextResponse.json(
        { success: false, message: 'Type de rendez-vous non trouve ou inactif' },
        { status: 404 }
      )
    }

    const body = await request.json()

    // Validate with zod
    const validation = createPublicBookingSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: 'Donnees invalides', errors: validation.error.issues },
        { status: 400 }
      )
    }

    const data = validation.data

    // Validate scheduled time
    const scheduledAt = new Date(data.scheduled_at)
    const now = new Date()
    const minNoticeMs = meetingType.min_notice * 60 * 1000
    const maxDaysMs = meetingType.max_days_ahead * 24 * 60 * 60 * 1000

    if (scheduledAt.getTime() < now.getTime() + minNoticeMs) {
      return NextResponse.json(
        { success: false, message: `Le rendez-vous doit etre reserve au moins ${meetingType.min_notice} minutes a l\'avance` },
        { status: 400 }
      )
    }

    if (scheduledAt.getTime() > now.getTime() + maxDaysMs) {
      return NextResponse.json(
        { success: false, message: `Le rendez-vous ne peut pas etre reserve plus de ${meetingType.max_days_ahead} jours a l\'avance` },
        { status: 400 }
      )
    }

    // Check if time slot is available (including buffers)
    const bufferBefore = meetingType.buffer_before || 0
    const bufferAfter = meetingType.buffer_after || 0
    const startWithBuffer = new Date(scheduledAt.getTime() - bufferBefore * 60000)
    const endWithBuffer = new Date(scheduledAt.getTime() + (meetingType.duration + bufferAfter) * 60000)

    const { data: conflictingBookings } = await supabase
      .from('meeting_bookings')
      .select('id, scheduled_at, duration')
      .eq('meeting_type_id', meetingType.id)
      .in('status', ['pending', 'confirmed'])
      .gte('scheduled_at', startWithBuffer.toISOString())
      .lt('scheduled_at', endWithBuffer.toISOString())
      .limit(1)

    if (conflictingBookings && conflictingBookings.length > 0) {
      return NextResponse.json(
        { success: false, message: 'Ce creneau n\'est plus disponible' },
        { status: 409 }
      )
    }

    // Try to find existing contact by email
    const { data: existingContact } = await supabase
      .from('leads')
      .select('id')
      .eq('organization_id', meetingType.organization_id)
      .eq('email', data.booker_email)
      .single()

    // Create new contact if doesn't exist
    let contactId = existingContact?.id
    if (!contactId) {
      const names = data.booker_name.split(' ')
      const firstName = names[0]
      const lastName = names.slice(1).join(' ')

      const { data: newContact } = await supabase
        .from('leads')
        .insert({
          organization_id: meetingType.organization_id,
          first_name: firstName,
          last_name: lastName || '',
          email: data.booker_email,
          phone: data.booker_phone || null,
          source: 'booking',
          status: 'new',
        })
        .select('id')
        .single()

      contactId = newContact?.id || null
    }

    // Insert booking
    const { data: booking, error: insertError } = await supabase
      .from('meeting_bookings')
      .insert({
        meeting_type_id: meetingType.id,
        organization_id: meetingType.organization_id,
        contact_id: contactId,
        booker_name: data.booker_name,
        booker_email: data.booker_email,
        booker_phone: data.booker_phone || null,
        scheduled_at: data.scheduled_at,
        duration: meetingType.duration,
        timezone: data.timezone,
        location_type: meetingType.location_type,
        location_details: meetingType.location_details,
        status: meetingType.requires_confirmation ? 'pending' : 'confirmed',
        responses: data.responses || {},
        notes: data.notes || null,
      })
      .select()
      .single()

    if (insertError) {
      console.error('Error creating public booking:', insertError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation de la reservation' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      booking: {
        id: booking.id,
        scheduled_at: booking.scheduled_at,
        duration: booking.duration,
        status: booking.status,
        requires_confirmation: meetingType.requires_confirmation,
      },
      message: meetingType.requires_confirmation
        ? 'Reservation en attente de confirmation'
        : 'Reservation confirmee',
    }, { status: 201 })
  } catch (error) {
    console.error('Public booking API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
