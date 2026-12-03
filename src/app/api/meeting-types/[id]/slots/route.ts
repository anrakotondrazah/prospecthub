import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const timeSchema = z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, 'Format de temps invalide (HH:MM)').refine((val) => {
  const parts = val.split(':')
  const hours = parseInt(parts[0], 10)
  const minutes = parseInt(parts[1], 10)
  return hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59
}, { message: 'Heure invalide' })

function normalizeTime(time: string): string {
  const parts = time.split(':')
  if (parts.length === 2) {
    return `${parts[0]}:${parts[1]}:00`
  }
  return time
}

// Valid IANA timezone names (common ones used in app)
const validTimezones = new Set([
  'Europe/Paris', 'Europe/London', 'Europe/Berlin', 'Europe/Madrid', 'Europe/Rome',
  'Europe/Amsterdam', 'Europe/Brussels', 'Europe/Zurich', 'Europe/Vienna',
  'America/New_York', 'America/Chicago', 'America/Los_Angeles', 'America/Toronto',
  'Asia/Tokyo', 'Asia/Shanghai', 'Asia/Singapore', 'Asia/Dubai',
  'Australia/Sydney', 'Pacific/Auckland', 'UTC',
])

const createSlotSchema = z.object({
  day_of_week: z.number().int().min(0).max(6),
  start_time: timeSchema,
  end_time: timeSchema,
  timezone: z.string().default('Europe/Paris').refine(
    (tz) => validTimezones.has(tz),
    { message: 'Fuseau horaire non reconnu' }
  ),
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

    // Get slots
    const { data: slots, error: fetchError } = await supabase
      .from('meeting_slots')
      .select('*')
      .eq('meeting_type_id', id)
      .order('day_of_week', { ascending: true })
      .order('start_time', { ascending: true })

    if (fetchError) {
      console.error('Error fetching slots:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des creneaux' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      slots: slots || [],
    })
  } catch (error) {
    console.error('Meeting slots API error:', error)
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
    const validation = createSlotSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: 'Donnees invalides', errors: validation.error.issues },
        { status: 400 }
      )
    }

    const data = validation.data

    // Normalize times to HH:MM:SS for consistent comparison
    const normalizedStart = normalizeTime(data.start_time)
    const normalizedEnd = normalizeTime(data.end_time)

    // Check time logic (end_time > start_time) with normalized values
    if (normalizedEnd <= normalizedStart) {
      return NextResponse.json(
        { success: false, message: 'L\'heure de fin doit etre apres l\'heure de debut' },
        { status: 400 }
      )
    }

    // Insert slot with normalized times
    const { data: slot, error: insertError } = await supabase
      .from('meeting_slots')
      .insert({
        meeting_type_id: id,
        day_of_week: data.day_of_week,
        start_time: normalizedStart,
        end_time: normalizedEnd,
        timezone: data.timezone,
      })
      .select()
      .single()

    if (insertError) {
      console.error('Error creating slot:', insertError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation du creneau' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      slot,
    }, { status: 201 })
  } catch (error) {
    console.error('Meeting slots API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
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

    const { searchParams } = new URL(request.url)
    const slotId = searchParams.get('slot_id')
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

    if (!slotId || !uuidRegex.test(slotId)) {
      return NextResponse.json(
        { success: false, message: 'ID de creneau invalide' },
        { status: 400 }
      )
    }

    // Verify meeting type belongs to org and slot belongs to meeting type
    const { data: slot } = await supabase
      .from('meeting_slots')
      .select(`
        id,
        meeting_type:meeting_types (
          id,
          organization_id
        )
      `)
      .eq('id', slotId)
      .eq('meeting_type_id', id)
      .single()

    const meetingTypeData = Array.isArray(slot?.meeting_type) ? slot.meeting_type[0] : slot?.meeting_type
    if (!slot || meetingTypeData?.organization_id !== profile.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Creneau non trouve' },
        { status: 404 }
      )
    }

    // Delete slot using safe RPC that takes advisory lock
    // This serializes with booking creation to prevent race conditions
    const { data: result, error: deleteError } = await supabase
      .rpc('delete_meeting_slot_safe', {
        p_slot_id: slotId,
        p_organization_id: profile.organization_id,
      })

    if (deleteError) {
      console.error('Error deleting slot:', deleteError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression du creneau' },
        { status: 500 }
      )
    }

    if (!result?.success) {
      return NextResponse.json(
        { success: false, message: result?.error || 'Creneau non trouve' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Creneau supprime',
    })
  } catch (error) {
    console.error('Meeting slots API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
