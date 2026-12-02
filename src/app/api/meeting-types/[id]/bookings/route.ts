import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const createBookingSchema = z.object({
  scheduled_at: z.string(),
  booker_name: z.string().min(1, 'Le nom est obligatoire'),
  booker_email: z.string().email('Email invalide'),
  booker_phone: z.string().optional(),
  timezone: z.string().default('Europe/Paris'),
  responses: z.record(z.string(), z.unknown()).optional(),
  notes: z.string().optional(),
})

type RouteParams = {
  params: Promise<{ id: string }>
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const supabase = await createClient()
    const { id } = await params

    // Auth check
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
    }

    // Get organization_id
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Verify meeting type belongs to org
    const { data: meetingType } = await supabase
      .from('meeting_types')
      .select('id')
      .eq('id', id)
      .eq('organization_id', profile.organization_id)
      .single()

    if (!meetingType) {
      return NextResponse.json(
        { success: false, message: 'Type de rendez-vous non trouve' },
        { status: 404 }
      )
    }

    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status')
    const startDate = searchParams.get('start_date')
    const endDate = searchParams.get('end_date')

    // Get bookings
    let query = supabase
      .from('meeting_bookings')
      .select(`
        id,
        booker_name,
        booker_email,
        booker_phone,
        scheduled_at,
        duration,
        timezone,
        location_type,
        location_details,
        meeting_url,
        status,
        responses,
        notes,
        internal_notes,
        created_at,
        contact:contact_id (
          id,
          first_name,
          last_name,
          email
        )
      `)
      .eq('meeting_type_id', id)
      .order('scheduled_at', { ascending: true })

    if (status) {
      query = query.eq('status', status)
    }

    if (startDate) {
      query = query.gte('scheduled_at', startDate)
    }

    if (endDate) {
      query = query.lte('scheduled_at', endDate)
    }

    const { data: bookings, error: fetchError } = await query

    if (fetchError) {
      console.error('Error fetching bookings:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des reservations' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      bookings: bookings || [],
    })
  } catch (error) {
    console.error('Meeting bookings API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const supabase = await createClient()
    const { id } = await params

    // Auth check
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
    }

    // Get organization_id
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Get meeting type
    const { data: meetingType, error: mtError } = await supabase
      .from('meeting_types')
      .select('*')
      .eq('id', id)
      .eq('organization_id', profile.organization_id)
      .single()

    if (mtError || !meetingType) {
      return NextResponse.json(
        { success: false, message: 'Type de rendez-vous non trouve' },
        { status: 404 }
      )
    }

    const body = await request.json()

    // Validate with zod
    const validation = createBookingSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: 'Donnees invalides', errors: validation.error.issues },
        { status: 400 }
      )
    }

    const data = validation.data

    // Check if time slot is available (with buffer consideration)
    const scheduledAt = new Date(data.scheduled_at)
    const bufferBefore = meetingType.buffer_before || 0
    const bufferAfter = meetingType.buffer_after || 0

    // Calculate the blocked time range (including buffers)
    const blockedStart = new Date(scheduledAt.getTime() - bufferBefore * 60000)
    const blockedEnd = new Date(scheduledAt.getTime() + (meetingType.duration + bufferAfter) * 60000)

    // Check for overlapping bookings (including their buffers)
    // A conflict exists if any existing booking's blocked range overlaps with new booking's blocked range
    // Use AND logic: bookings that START within our blocked window
    const { data: conflictingBookings, error: conflictError } = await supabase
      .from('meeting_bookings')
      .select('id, scheduled_at, duration')
      .eq('meeting_type_id', id)
      .in('status', ['pending', 'confirmed'])
      .gte('scheduled_at', blockedStart.toISOString())
      .lt('scheduled_at', blockedEnd.toISOString())
      .limit(1)

    if (conflictError) {
      console.error('Error checking conflicts:', conflictError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la verification de disponibilite' },
        { status: 500 }
      )
    }

    // Also check for bookings that START before our window but END after our start
    // (bookings that overlap from the left side)
    if (!conflictingBookings || conflictingBookings.length === 0) {
      const { data: leftOverlapBookings, error: leftError } = await supabase
        .from('meeting_bookings')
        .select('id, scheduled_at, duration')
        .eq('meeting_type_id', id)
        .in('status', ['pending', 'confirmed'])
        .lt('scheduled_at', blockedStart.toISOString())
        .limit(10)

      if (!leftError && leftOverlapBookings) {
        // Check if any of these bookings extend into our time window
        const hasLeftOverlap = leftOverlapBookings.some(booking => {
          const existingEnd = new Date(
            new Date(booking.scheduled_at).getTime() +
            ((booking.duration || meetingType.duration) + bufferAfter) * 60000
          )
          return existingEnd > blockedStart
        })

        if (hasLeftOverlap) {
          return NextResponse.json(
            { success: false, message: 'Ce creneau n\'est plus disponible' },
            { status: 409 }
          )
        }
      }
    }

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
      .eq('organization_id', profile.organization_id)
      .eq('email', data.booker_email)
      .single()

    // Insert booking
    const { data: booking, error: insertError } = await supabase
      .from('meeting_bookings')
      .insert({
        meeting_type_id: id,
        organization_id: profile.organization_id,
        contact_id: existingContact?.id || null,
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
      console.error('Error creating booking:', insertError)
      // Check for exclusion_violation (23P01) - slot conflict at DB level
      if (insertError.code === '23P01') {
        return NextResponse.json(
          { success: false, message: 'Ce creneau n\'est plus disponible' },
          { status: 409 }
        )
      }
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation de la reservation' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      booking,
    }, { status: 201 })
  } catch (error) {
    console.error('Meeting bookings API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
