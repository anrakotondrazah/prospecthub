import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Allowed values for campaign fields (match database constraints)
const ALLOWED_STATUS = ['draft', 'scheduled', 'sending', 'sent', 'paused', 'cancelled'] as const

// Validation helper for update
function validateUpdateFields(
  data: Record<string, unknown>
): { valid: true } | { valid: false; message: string } {
  // Name validation
  if (data.name !== undefined) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
      return { valid: false, message: 'Nom invalide (doit etre une string non vide)' }
    }
  }

  // Status validation
  if (data.status !== undefined) {
    if (!ALLOWED_STATUS.includes(data.status as typeof ALLOWED_STATUS[number])) {
      return { valid: false, message: `Status invalide (valeurs autorisees: ${ALLOWED_STATUS.join(', ')})` }
    }
  }

  // Subject validation
  if (data.subject !== undefined && data.subject !== null && typeof data.subject !== 'string') {
    return { valid: false, message: 'Sujet invalide (doit etre une string ou null)' }
  }

  // Body validation
  if (data.body !== undefined && data.body !== null && typeof data.body !== 'string') {
    return { valid: false, message: 'Corps invalide (doit etre une string ou null)' }
  }

  // list_id validation
  if (data.list_id !== undefined && data.list_id !== null) {
    if (typeof data.list_id !== 'number' || !Number.isInteger(data.list_id)) {
      return { valid: false, message: 'list_id invalide (doit etre un entier ou null)' }
    }
  }

  // scheduled_at validation (ISO date string or null)
  if (data.scheduled_at !== undefined && data.scheduled_at !== null) {
    if (typeof data.scheduled_at !== 'string') {
      return { valid: false, message: 'scheduled_at invalide (doit etre une date ISO ou null)' }
    }
    const date = new Date(data.scheduled_at)
    if (isNaN(date.getTime())) {
      return { valid: false, message: 'scheduled_at invalide (format date ISO attendu)' }
    }
  }

  return { valid: true }
}

// Helper to parse campaign ID (supports numeric id or uuid)
function parseIdParam(id: string): { type: 'id' | 'uuid'; value: string | number } {
  const numericId = parseInt(id, 10)
  if (!isNaN(numericId) && numericId > 0) {
    return { type: 'id', value: numericId }
  }
  // UUID format validation
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  if (uuidRegex.test(id)) {
    return { type: 'uuid', value: id }
  }
  return { type: 'id', value: -1 } // Invalid
}

interface RouteContext {
  params: Promise<{ id: string }>
}

// GET - Fetch a single campaign by id or uuid
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const supabase = await createClient()
    const { id } = await context.params

    // Auth check
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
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

    // Parse ID
    const parsed = parseIdParam(id)
    if (parsed.value === -1) {
      return NextResponse.json(
        { success: false, message: 'Identifiant de campagne invalide' },
        { status: 400 }
      )
    }

    // Build query
    let query = supabase
      .from('campaigns')
      .select(`
        *,
        list:lists(id, name)
      `)
      .eq('organization_id', profile.organization_id)

    if (parsed.type === 'id') {
      query = query.eq('id', parsed.value)
    } else {
      query = query.eq('uuid', parsed.value)
    }

    const { data: campaign, error: fetchError } = await query.single()

    if (fetchError || !campaign) {
      return NextResponse.json(
        { success: false, message: 'Campagne non trouvee' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      campaign,
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// PUT - Update a campaign
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const supabase = await createClient()
    const { id } = await context.params

    // Auth check
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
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

    // Parse ID
    const parsed = parseIdParam(id)
    if (parsed.value === -1) {
      return NextResponse.json(
        { success: false, message: 'Identifiant de campagne invalide' },
        { status: 400 }
      )
    }

    // Parse request body
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide' },
        { status: 400 }
      )
    }

    // Validation
    const validation = validateUpdateFields(body)
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: 'message' in validation ? validation.message : 'Validation echouee' },
        { status: 400 }
      )
    }

    // Check campaign exists and belongs to org
    let existsQuery = supabase
      .from('campaigns')
      .select('id, status')
      .eq('organization_id', profile.organization_id)

    if (parsed.type === 'id') {
      existsQuery = existsQuery.eq('id', parsed.value)
    } else {
      existsQuery = existsQuery.eq('uuid', parsed.value)
    }

    const { data: existing, error: existsError } = await existsQuery.single()

    if (existsError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Campagne non trouvee' },
        { status: 404 }
      )
    }

    // Prevent editing sent/sending campaigns (except status change to pause)
    if (existing.status === 'sent' || existing.status === 'sending') {
      if (body.status !== 'paused' && body.status !== existing.status) {
        return NextResponse.json(
          { success: false, message: 'Impossible de modifier une campagne en cours ou envoyee' },
          { status: 400 }
        )
      }
    }

    // Verify list belongs to organization if provided
    if (body.list_id) {
      const { data: list, error: listError } = await supabase
        .from('lists')
        .select('id')
        .eq('id', body.list_id)
        .eq('organization_id', profile.organization_id)
        .single()

      if (listError || !list) {
        return NextResponse.json(
          { success: false, message: 'Liste non trouvee ou non autorisee' },
          { status: 400 }
        )
      }
    }

    // Build update object
    const updateData: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    }

    if (body.name !== undefined) updateData.name = body.name
    if (body.subject !== undefined) updateData.subject = body.subject
    if (body.body !== undefined) updateData.body = body.body
    if (body.list_id !== undefined) updateData.list_id = body.list_id
    if (body.status !== undefined) updateData.status = body.status
    if (body.scheduled_at !== undefined) updateData.scheduled_at = body.scheduled_at

    // Update campaign
    const { data: campaign, error: updateError } = await supabase
      .from('campaigns')
      .update(updateData)
      .eq('id', existing.id)
      .select('*')
      .single()

    if (updateError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la mise a jour de la campagne' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      campaign,
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// DELETE - Soft delete a campaign (set status to cancelled)
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const supabase = await createClient()
    const { id } = await context.params

    // Auth check
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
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

    // Parse ID
    const parsed = parseIdParam(id)
    if (parsed.value === -1) {
      return NextResponse.json(
        { success: false, message: 'Identifiant de campagne invalide' },
        { status: 400 }
      )
    }

    // Check campaign exists and belongs to org
    let existsQuery = supabase
      .from('campaigns')
      .select('id, status')
      .eq('organization_id', profile.organization_id)

    if (parsed.type === 'id') {
      existsQuery = existsQuery.eq('id', parsed.value)
    } else {
      existsQuery = existsQuery.eq('uuid', parsed.value)
    }

    const { data: existing, error: existsError } = await existsQuery.single()

    if (existsError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Campagne non trouvee' },
        { status: 404 }
      )
    }

    // Prevent deleting sent campaigns
    if (existing.status === 'sent') {
      return NextResponse.json(
        { success: false, message: 'Impossible de supprimer une campagne deja envoyee' },
        { status: 400 }
      )
    }

    // Soft delete - set status to cancelled
    const { error: deleteError } = await supabase
      .from('campaigns')
      .update({
        status: 'cancelled',
        updated_at: new Date().toISOString(),
      })
      .eq('id', existing.id)

    if (deleteError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression de la campagne' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Campagne supprimee',
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
