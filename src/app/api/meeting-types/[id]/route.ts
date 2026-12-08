import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const updateMeetingTypeSchema = z.object({
  name: z.string().min(1).optional(),
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/).optional(),
  duration: z.number().int().min(5).max(480).optional(),
  description: z.string().nullable().optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  location_type: z.enum(['video', 'phone', 'in_person', 'custom']).optional(),
  location_details: z.string().nullable().optional(),
  buffer_before: z.number().int().min(0).max(1440).optional(),
  buffer_after: z.number().int().min(0).max(1440).optional(),
  min_notice: z.number().int().min(0).max(43200).optional(),
  max_days_ahead: z.number().int().min(1).max(365).optional(),
  requires_confirmation: z.boolean().optional(),
  is_active: z.boolean().optional(),
})

// Schema for validating SQL function return
const deleteResultSchema = z.object({
  success: z.boolean(),
  error: z.string().optional(),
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

    // Get meeting type with slots
    const { data: meetingType, error: fetchError } = await supabase
      .from('meeting_types')
      .select(`
        *,
        owner:owner_id (
          id,
          first_name,
          last_name,
          avatar_url
        ),
        slots:meeting_slots (
          id,
          day_of_week,
          start_time,
          end_time,
          timezone,
          created_at
        )
      `)
      .eq('id', id)
      .eq('organization_id', profile.organization_id)
      .single()

    if (fetchError) {
      console.error('Error fetching meeting type:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Type de rendez-vous non trouve' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      meeting_type: meetingType,
    })
  } catch (error: unknown) {
    console.error('Meeting type API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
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
    const validation = updateMeetingTypeSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: 'Donnees invalides', errors: validation.error.issues },
        { status: 400 }
      )
    }

    const data = validation.data

    // Check slug uniqueness if slug is being updated
    if (data.slug) {
      const { data: existing } = await supabase
        .from('meeting_types')
        .select('id')
        .eq('organization_id', profile.organization_id)
        .eq('slug', data.slug)
        .neq('id', id)
        .single()

      if (existing) {
        return NextResponse.json(
          { success: false, message: 'Ce slug existe deja' },
          { status: 409 }
        )
      }
    }

    // Update meeting type
    const { data: meetingType, error: updateError } = await supabase
      .from('meeting_types')
      .update(data)
      .eq('id', id)
      .eq('organization_id', profile.organization_id)
      .select()
      .single()

    if (updateError) {
      console.error('Error updating meeting type:', updateError)
      // Handle unique constraint violation (slug must be globally unique)
      if (updateError.code === '23505') {
        return NextResponse.json(
          { success: false, message: 'Ce slug est deja utilise. Choisissez un slug unique.' },
          { status: 409 }
        )
      }
      // Handle no row found (PGRST116)
      if (updateError.code === 'PGRST116') {
        return NextResponse.json(
          { success: false, message: 'Type de rendez-vous non trouve' },
          { status: 404 }
        )
      }
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la mise a jour du type de rendez-vous' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      meeting_type: meetingType,
    })
  } catch (error: unknown) {
    console.error('Meeting type API error:', error)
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

    // Use atomic delete function to prevent race condition between check and delete
    const { data: result, error: rpcError } = await supabase
      .rpc('delete_meeting_type_safe', {
        p_meeting_type_id: id,
        p_organization_id: profile.organization_id,
      })

    if (rpcError) {
      console.error('Error calling delete_meeting_type_safe:', rpcError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression du type de rendez-vous' },
        { status: 500 }
      )
    }

    // Validate SQL function return format
    const parseResult = deleteResultSchema.safeParse(result)
    if (!parseResult.success) {
      console.error('Unexpected delete_meeting_type_safe response format:', result)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression' },
        { status: 500 }
      )
    }

    const deleteResult = parseResult.data

    // Handle function result
    if (!deleteResult.success) {
      const errorMsg = deleteResult?.error || ''
      if (errorMsg.includes('bookings')) {
        return NextResponse.json(
          { success: false, message: 'Impossible de supprimer: des reservations futures existent' },
          { status: 409 }
        )
      }
      if (errorMsg.includes('not found')) {
        return NextResponse.json(
          { success: false, message: 'Type de rendez-vous non trouve' },
          { status: 404 }
        )
      }
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Type de rendez-vous supprime',
    })
  } catch (error: unknown) {
    console.error('Meeting type API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
