import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const createPublicBookingSchema = z.object({
  scheduled_at: z.string().datetime({ offset: true, message: 'Format datetime invalide (ISO 8601 avec offset requis)' }).refine(
    (val) => {
      const parsed = new Date(val)
      return !isNaN(parsed.getTime()) && parsed.toISOString().startsWith(val.substring(0, 10))
    },
    { message: 'Date invalide' }
  ),
  booker_name: z.string().min(1, 'Le nom est obligatoire').max(200, 'Nom trop long').refine(
    (val) => val.trim().length >= 1,
    { message: 'Le nom ne peut pas etre vide' }
  ),
  booker_email: z.string().email('Email invalide').max(320, 'Email trop long'),
  booker_phone: z.string().max(50, 'Telephone trop long').optional(),
  timezone: z.string().max(100).default('Europe/Paris'),
  responses: z.record(
    z.string().max(100).regex(/^[a-zA-Z0-9_-]+$/, 'Cle de reponse invalide'),
    z.union([z.string().max(2000), z.number(), z.boolean(), z.null()])
  ).refine(obj => !obj || Object.keys(obj).length <= 50, 'Trop de reponses').optional(),
  notes: z.string().max(5000, 'Notes trop longues').optional(),
  // Client-generated UUID for retry safety (prevents duplicate bookings)
  idempotency_key: z.string().uuid().optional(),
  // Organization ID from GET response - prevents stale page submitting to wrong org
  expected_organization_id: z.number().int().positive().optional(),
  // Meeting type ID from GET response - prevents slug reuse attacks within same org
  expected_meeting_type_id: z.string().uuid().optional(),
})

// Schema for validating SQL function return
const bookingResultSchema = z.object({
  success: z.boolean(),
  error: z.string().optional(),
  booking: z.object({
    id: z.string(),
    scheduled_at: z.string(),
    duration: z.number(),
    status: z.string(),
    requires_confirmation: z.boolean(),
  }).optional(),
})

type RouteParams = {
  params: Promise<{ slug: string }>
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const supabase = await createClient()
    const { slug } = await params

    // No auth required for public booking page

    // Get meeting type by slug (slugs are globally unique per migration 022)
    // Include organization_id for stale-page protection (client must echo it back in POST)
    const { data: meetingType, error: fetchError } = await supabase
      .from('meeting_types')
      .select(`
        id,
        organization_id,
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
          first_name,
          last_name,
          avatar_url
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
    let slotsLoadFailed = false
    if (date) {
      // Call the SQL function to get available slots
      const { data: slots, error: slotsError } = await supabase
        .rpc('get_available_slots', {
          p_meeting_type_id: meetingType.id,
          p_date: date,
          p_timezone: searchParams.get('timezone') || 'Europe/Paris',
        })

      if (slotsError) {
        console.error('Error getting available slots:', slotsError)
        slotsLoadFailed = true
      } else {
        availableSlots = slots
      }
    }

    return NextResponse.json({
      success: true,
      meeting_type: meetingType,
      available_slots: availableSlots,
      slots_load_failed: slotsLoadFailed,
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

    // Get meeting type by slug (slugs are globally unique)
    // Include organization_id for stale-page protection
    const { data: meetingType, error: fetchError } = await supabase
      .from('meeting_types')
      .select('id, organization_id, min_notice, max_days_ahead, requires_confirmation')
      .eq('slug', slug)
      .eq('is_active', true)
      .single()

    if (fetchError || !meetingType) {
      return NextResponse.json(
        { success: false, message: 'Type de rendez-vous non trouve ou inactif' },
        { status: 404 }
      )
    }

    let body: unknown
    try {
      body = await request.json()
    } catch {
      return NextResponse.json(
        { success: false, message: 'JSON invalide' },
        { status: 400 }
      )
    }

    // Validate with zod
    const validation = createPublicBookingSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: 'Donnees invalides', errors: validation.error.issues },
        { status: 400 }
      )
    }

    const data = validation.data

    // Validate scheduled_at is a valid future date
    const scheduledDate = new Date(data.scheduled_at)
    if (isNaN(scheduledDate.getTime())) {
      return NextResponse.json(
        { success: false, message: 'Date de rendez-vous invalide' },
        { status: 400 }
      )
    }

    const now = new Date()

    // Check min_notice (minimum MINUTES before booking - stored as minutes in DB)
    if (meetingType.min_notice != null && meetingType.min_notice > 0) {
      const minNoticeMs = meetingType.min_notice * 60 * 1000
      const minAllowedTime = new Date(now.getTime() + minNoticeMs)
      if (scheduledDate < minAllowedTime) {
        const minutes = meetingType.min_notice
        return NextResponse.json(
          { success: false, message: `Le rendez-vous doit etre reserve au moins ${minutes} minutes a l'avance` },
          { status: 400 }
        )
      }
    }

    // Check max_days_ahead (maximum days in the future)
    if (meetingType.max_days_ahead != null && meetingType.max_days_ahead > 0) {
      const maxDaysMs = meetingType.max_days_ahead * 24 * 60 * 60 * 1000
      const maxAllowedTime = new Date(now.getTime() + maxDaysMs)
      if (scheduledDate > maxAllowedTime) {
        const days = meetingType.max_days_ahead
        return NextResponse.json(
          { success: false, message: `Le rendez-vous ne peut pas etre reserve plus de ${days} jours a l'avance` },
          { status: 400 }
        )
      }
    }

    // Stale page protection: if client provided expected_organization_id, verify it matches
    // This prevents submitting personal data to wrong org if slug was reassigned
    if (data.expected_organization_id !== undefined && data.expected_organization_id !== meetingType.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Cette page de reservation est obsolete. Veuillez actualiser.' },
        { status: 409 }
      )
    }

    // Additional stale page protection: verify meeting type ID matches
    // This prevents slug reuse attacks within the same organization
    if (data.expected_meeting_type_id !== undefined && data.expected_meeting_type_id !== meetingType.id) {
      return NextResponse.json(
        { success: false, message: 'Cette page de reservation est obsolete. Veuillez actualiser.' },
        { status: 409 }
      )
    }

    // Use SECURITY DEFINER function to create booking atomically
    // This prevents race conditions and handles all validation server-side
    // Pass idempotency_key if provided to enable safe retries
    const { data: result, error: rpcError } = await supabase
      .rpc('create_public_booking', {
        p_meeting_type_id: meetingType.id,
        p_scheduled_at: data.scheduled_at,
        p_booker_name: data.booker_name,
        p_booker_email: data.booker_email,
        p_booker_phone: data.booker_phone || null,
        p_timezone: data.timezone,
        p_responses: data.responses || {},
        p_notes: data.notes || null,
        p_idempotency_key: data.idempotency_key || null,
      })

    if (rpcError) {
      console.error('Error calling create_public_booking:', rpcError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation de la reservation' },
        { status: 500 }
      )
    }

    // Validate SQL function return format
    const parseResult = bookingResultSchema.safeParse(result)
    if (!parseResult.success) {
      console.error('Unexpected create_public_booking response format:', result)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation de la reservation' },
        { status: 500 }
      )
    }

    const bookingResult = parseResult.data

    if (!bookingResult.success) {
      // Map error messages to user-friendly French
      let message = 'Erreur lors de la creation de la reservation'
      const errorCode = bookingResult.error || ''

      if (errorCode.includes('too close')) {
        message = 'Le rendez-vous doit etre reserve suffisamment a l\'avance'
      } else if (errorCode.includes('too far')) {
        message = 'Le rendez-vous ne peut pas etre reserve aussi loin dans le futur'
      } else if (errorCode.includes('no longer available') || errorCode.includes('slot')) {
        message = 'Ce creneau n\'est plus disponible'
        return NextResponse.json({ success: false, message }, { status: 409 })
      } else if (errorCode.includes('not found')) {
        message = 'Type de rendez-vous non trouve ou inactif'
        return NextResponse.json({ success: false, message }, { status: 404 })
      }

      return NextResponse.json({ success: false, message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      booking: bookingResult.booking,
      message: bookingResult.booking?.requires_confirmation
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
