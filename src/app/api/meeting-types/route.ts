import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const createMeetingTypeSchema = z.object({
  name: z.string().min(1, 'Le nom est obligatoire'),
  slug: z.string().min(1, 'Le slug est obligatoire').regex(/^[a-z0-9-]+$/, 'Le slug doit contenir uniquement des lettres minuscules, chiffres et tirets'),
  duration: z.number().int().min(5).max(480),
  description: z.string().optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Couleur invalide').default('#7C3AED'),
  location_type: z.enum(['video', 'phone', 'in_person', 'custom']).default('video'),
  location_details: z.string().optional(),
  buffer_before: z.number().int().min(0).max(1440).default(0),
  buffer_after: z.number().int().min(0).max(1440).default(0),
  min_notice: z.number().int().min(0).max(43200).default(60),
  max_days_ahead: z.number().int().min(1).max(365).default(60),
  requires_confirmation: z.boolean().default(false),
})

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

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

    const searchParams = request.nextUrl.searchParams
    const isActive = searchParams.get('is_active')

    let query = supabase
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
        is_active,
        created_at,
        updated_at,
        owner:owner_id (
          id,
          first_name,
          last_name
        )
      `)
      .eq('organization_id', profile.organization_id)
      .order('created_at', { ascending: false })

    if (isActive !== null) {
      query = query.eq('is_active', isActive === 'true')
    }

    const { data: meetingTypes, error: fetchError } = await query

    if (fetchError) {
      console.error('Error fetching meeting types:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des types de rendez-vous' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      meeting_types: meetingTypes || [],
    })
  } catch (error: unknown) {
    console.error('Meeting types API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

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
    const validation = createMeetingTypeSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: 'Donnees invalides', errors: validation.error.issues },
        { status: 400 }
      )
    }

    const data = validation.data

    // Check slug uniqueness
    const { data: existing } = await supabase
      .from('meeting_types')
      .select('id')
      .eq('organization_id', profile.organization_id)
      .eq('slug', data.slug)
      .single()

    if (existing) {
      return NextResponse.json(
        { success: false, message: 'Ce slug existe deja' },
        { status: 409 }
      )
    }

    // Insert meeting type
    const { data: meetingType, error: insertError } = await supabase
      .from('meeting_types')
      .insert({
        organization_id: profile.organization_id,
        owner_id: user.id,
        name: data.name,
        slug: data.slug,
        description: data.description || null,
        duration: data.duration,
        color: data.color,
        location_type: data.location_type,
        location_details: data.location_details || null,
        buffer_before: data.buffer_before,
        buffer_after: data.buffer_after,
        min_notice: data.min_notice,
        max_days_ahead: data.max_days_ahead,
        requires_confirmation: data.requires_confirmation,
      })
      .select()
      .single()

    if (insertError) {
      console.error('Error creating meeting type:', insertError)
      // Handle unique constraint violation (slug must be globally unique)
      if (insertError.code === '23505') {
        return NextResponse.json(
          { success: false, message: 'Ce slug est deja utilise. Choisissez un slug unique.' },
          { status: 409 }
        )
      }
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation du type de rendez-vous' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      meeting_type: meetingType,
    }, { status: 201 })
  } catch (error: unknown) {
    console.error('Meeting types API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
