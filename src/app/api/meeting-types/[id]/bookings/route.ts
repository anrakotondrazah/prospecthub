import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

// Valid IANA timezone names (common ones used in app)
const validTimezones = new Set([
  'Europe/Paris', 'Europe/London', 'Europe/Berlin', 'Europe/Madrid', 'Europe/Rome',
  'Europe/Amsterdam', 'Europe/Brussels', 'Europe/Zurich', 'Europe/Vienna',
  'America/New_York', 'America/Chicago', 'America/Los_Angeles', 'America/Toronto',
  'Asia/Tokyo', 'Asia/Shanghai', 'Asia/Singapore', 'Asia/Dubai',
  'Australia/Sydney', 'Pacific/Auckland', 'UTC',
])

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

const createBookingSchema = z.object({
  scheduled_at: z.string().datetime({ offset: true, message: 'Format datetime invalide (ISO 8601 avec offset requis)' }).refine(
    (val) => !isNaN(Date.parse(val)),
    { message: 'Date invalide' }
  ),
  booker_name: z.string().min(1, 'Le nom est obligatoire').max(200, 'Nom trop long'),
  booker_email: z.string().email('Email invalide').max(320, 'Email trop long'),
  booker_phone: z.string().max(50, 'Telephone trop long').optional(),
  timezone: z.string().default('Europe/Paris').refine(
    (tz) => validTimezones.has(tz),
    { message: 'Fuseau horaire non reconnu' }
  ),
  responses: z.record(
    z.string().max(100),
    z.union([z.string().max(2000), z.number(), z.boolean(), z.null()])
  ).refine(obj => !obj || Object.keys(obj).length <= 50, 'Trop de reponses').optional(),
  notes: z.string().max(5000, 'Notes trop longues').optional(),
  idempotency_key: z.string().uuid().optional(),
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

    // Validate date filters if provided
    const isoDateRegex = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d{3})?Z?)?$/
    if (startDate && !isoDateRegex.test(startDate)) {
      return NextResponse.json(
        { success: false, message: 'Format de date invalide pour start_date (YYYY-MM-DD ou ISO 8601)' },
        { status: 400 }
      )
    }
    if (endDate && !isoDateRegex.test(endDate)) {
      return NextResponse.json(
        { success: false, message: 'Format de date invalide pour end_date (YYYY-MM-DD ou ISO 8601)' },
        { status: 400 }
      )
    }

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
      // If endDate is date-only (YYYY-MM-DD), use exclusive bound at start of next day
      // Otherwise use inclusive bound for explicit timestamps
      if (/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
        const nextDay = new Date(endDate)
        nextDay.setUTCDate(nextDay.getUTCDate() + 1)
        const nextDayStr = nextDay.toISOString().split('T')[0]
        query = query.lt('scheduled_at', nextDayStr)
      } else {
        query = query.lte('scheduled_at', endDate)
      }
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
  } catch (error: unknown) {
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
    const validation = createBookingSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: 'Donnees invalides', errors: validation.error.issues },
        { status: 400 }
      )
    }

    const data = validation.data

    // Use atomic function to prevent race conditions
    // This uses pg_advisory_xact_lock to serialize booking creation
    const { data: result, error: rpcError } = await supabase
      .rpc('create_public_booking', {
        p_meeting_type_id: id,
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
      const errorMsg = bookingResult.error || ''
      if (errorMsg.includes('no longer available') || errorMsg.includes('slot')) {
        return NextResponse.json(
          { success: false, message: 'Ce creneau n\'est plus disponible' },
          { status: 409 }
        )
      }
      if (errorMsg.includes('too close') || errorMsg.includes('min_notice')) {
        return NextResponse.json(
          { success: false, message: 'Reservation trop proche de l\'heure actuelle' },
          { status: 400 }
        )
      }
      if (errorMsg.includes('too far') || errorMsg.includes('advance')) {
        return NextResponse.json(
          { success: false, message: 'Reservation trop eloignee dans le futur' },
          { status: 400 }
        )
      }
      return NextResponse.json(
        { success: false, message: bookingResult.error || 'Erreur lors de la creation' },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      booking: bookingResult.booking,
    }, { status: 201 })
  } catch (error: unknown) {
    console.error('Meeting bookings API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
