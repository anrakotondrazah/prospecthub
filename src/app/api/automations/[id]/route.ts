import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Allowed values for automation fields (match database constraints)
const ALLOWED_TRIGGER_TYPES = [
  'lead_created',
  'lead_updated',
  'deal_created',
  'deal_stage_changed',
  'deal_stale',
  'form_submitted',
  'task_completed',
] as const

const ALLOWED_STATUS = ['draft', 'active', 'paused', 'archived'] as const

// Validation helper for PATCH (partial update)
function validateAutomationUpdate(
  data: Record<string, unknown>
): { valid: true } | { valid: false; message: string } {
  // Name validation (if supplied)
  if (data.name !== undefined) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
      return { valid: false, message: 'Nom invalide (doit etre une string non vide)' }
    }
  }

  // Status validation (if supplied)
  if (data.status !== undefined) {
    if (!ALLOWED_STATUS.includes(data.status as typeof ALLOWED_STATUS[number])) {
      return { valid: false, message: `Status invalide (valeurs autorisees: ${ALLOWED_STATUS.join(', ')})` }
    }
  }

  // Trigger type validation (if supplied)
  if (data.trigger_type !== undefined) {
    if (!ALLOWED_TRIGGER_TYPES.includes(data.trigger_type as typeof ALLOWED_TRIGGER_TYPES[number])) {
      return { valid: false, message: `Type de declencheur invalide (valeurs autorisees: ${ALLOWED_TRIGGER_TYPES.join(', ')})` }
    }
  }

  // Description validation (if supplied, must be string or null)
  if (data.description !== undefined && data.description !== null && typeof data.description !== 'string') {
    return { valid: false, message: 'Description invalide (doit etre une string ou null)' }
  }

  // trigger_config validation (if supplied, must be object or null)
  if (data.trigger_config !== undefined && data.trigger_config !== null && typeof data.trigger_config !== 'object') {
    return { valid: false, message: 'trigger_config invalide (doit etre un objet ou null)' }
  }

  // settings validation (if supplied, must be object or null)
  if (data.settings !== undefined && data.settings !== null && typeof data.settings !== 'object') {
    return { valid: false, message: 'settings invalide (doit etre un objet ou null)' }
  }

  return { valid: true }
}

// Helper: validate numeric ID
function isValidNumericId(id: string): boolean {
  const parsed = Number(id)
  return Number.isInteger(parsed) && parsed > 0
}

// GET - Fetch automation by ID with conditions and actions
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // Validate id is numeric
    if (!isValidNumericId(id)) {
      return NextResponse.json(
        { success: false, message: 'ID invalide (doit etre un entier positif)' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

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

    // Fetch automation with conditions and actions
    const { data: automation, error: fetchError } = await supabase
      .from('automations')
      .select(`
        *,
        conditions:automation_conditions(*),
        actions:automation_actions(*)
      `)
      .eq('id', id)
      .eq('organization_id', profile.organization_id)
      .single()

    if (fetchError) {
      console.error('Error fetching automation:', fetchError)
      // Distinguish between not found (PGRST116) and DB errors
      const isNotFound = fetchError.code === 'PGRST116' || fetchError.message?.includes('no rows')
      return NextResponse.json(
        { success: false, message: isNotFound ? 'Automation non trouvee' : 'Erreur base de donnees' },
        { status: isNotFound ? 404 : 500 }
      )
    }

    // Sort actions by display_order
    if (automation.actions && Array.isArray(automation.actions)) {
      automation.actions.sort((a: { display_order?: number }, b: { display_order?: number }) =>
        (a.display_order ?? 0) - (b.display_order ?? 0)
      )
    }

    return NextResponse.json({
      success: true,
      automation,
    })
  } catch (error: unknown) {
    console.error('Automation API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// PATCH - Update automation
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // Validate id is numeric
    if (!isValidNumericId(id)) {
      return NextResponse.json(
        { success: false, message: 'ID invalide (doit etre un entier positif)' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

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

    // Parse request body
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide' },
        { status: 400 }
      )
    }

    const { name, description, trigger_type, trigger_config, status, settings } = body

    // Validation
    const validation = validateAutomationUpdate(body)
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: validation.message },
        { status: 400 }
      )
    }

    // Build update object
    const updateData: Record<string, unknown> = {}
    if (name !== undefined) updateData.name = name
    if (description !== undefined) updateData.description = description
    if (trigger_type !== undefined) updateData.trigger_type = trigger_type
    // Only update trigger_config if it's a non-null object (don't allow null to clear config)
    if (trigger_config !== undefined && trigger_config !== null) {
      updateData.trigger_config = trigger_config
    }
    if (status !== undefined) updateData.status = status
    if (settings !== undefined) updateData.settings = settings

    // Update automation
    const { data: automation, error: updateError } = await supabase
      .from('automations')
      .update(updateData)
      .eq('id', id)
      .eq('organization_id', profile.organization_id)
      .select('*')
      .single()

    if (updateError) {
      console.error('Error updating automation:', updateError)
      // Distinguish between not found (PGRST116) and DB errors
      const isNotFound = updateError.code === 'PGRST116' || updateError.message?.includes('no rows')
      return NextResponse.json(
        { success: false, message: isNotFound ? 'Automation non trouvee' : 'Erreur lors de la mise a jour de l\'automation' },
        { status: isNotFound ? 404 : 500 }
      )
    }

    return NextResponse.json({
      success: true,
      automation,
    })
  } catch (error: unknown) {
    console.error('Automation API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// DELETE - Delete automation
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    // Validate id is numeric
    if (!isValidNumericId(id)) {
      return NextResponse.json(
        { success: false, message: 'ID invalide (doit etre un entier positif)' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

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

    // Delete automation (CASCADE will handle conditions, actions, and logs)
    const { error: deleteError } = await supabase
      .from('automations')
      .delete()
      .eq('id', id)
      .eq('organization_id', profile.organization_id)

    if (deleteError) {
      console.error('Error deleting automation:', deleteError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression de l\'automation' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Automation supprimee avec succes',
    })
  } catch (error: unknown) {
    console.error('Automation API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
