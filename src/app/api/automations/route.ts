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

// Validation helper
function validateAutomationFields(
  data: Record<string, unknown>,
  isCreate: boolean
): { valid: true } | { valid: false; message: string } {
  // Name validation (max 255 chars for database constraint)
  if (isCreate) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
      return { valid: false, message: 'Nom de l\'automation obligatoire (string non vide)' }
    }
    if (data.name.length > 255) {
      return { valid: false, message: 'Nom trop long (max 255 caracteres)' }
    }
  } else if (data.name !== undefined) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
      return { valid: false, message: 'Nom invalide (doit etre une string non vide)' }
    }
    if (data.name.length > 255) {
      return { valid: false, message: 'Nom trop long (max 255 caracteres)' }
    }
  }

  // Status validation
  if (data.status !== undefined) {
    if (!ALLOWED_STATUS.includes(data.status as typeof ALLOWED_STATUS[number])) {
      return { valid: false, message: `Status invalide (valeurs autorisees: ${ALLOWED_STATUS.join(', ')})` }
    }
  }

  // Trigger type validation
  if (data.trigger_type !== undefined) {
    if (!ALLOWED_TRIGGER_TYPES.includes(data.trigger_type as typeof ALLOWED_TRIGGER_TYPES[number])) {
      return { valid: false, message: `Type de declencheur invalide (valeurs autorisees: ${ALLOWED_TRIGGER_TYPES.join(', ')})` }
    }
  }

  // Description validation (must be string or null/undefined)
  if (data.description !== undefined && data.description !== null && typeof data.description !== 'string') {
    return { valid: false, message: 'Description invalide (doit etre une string ou null)' }
  }

  // trigger_config validation (must be plain object, reject arrays)
  if (data.trigger_config !== undefined && data.trigger_config !== null) {
    if (typeof data.trigger_config !== 'object' || Array.isArray(data.trigger_config)) {
      return { valid: false, message: 'trigger_config invalide (doit etre un objet, pas un tableau)' }
    }
  }

  // settings validation (must be plain object, reject arrays)
  if (data.settings !== undefined && data.settings !== null) {
    if (typeof data.settings !== 'object' || Array.isArray(data.settings)) {
      return { valid: false, message: 'settings invalide (doit etre un objet, pas un tableau)' }
    }
  }

  return { valid: true }
}

// GET - Fetch all automations for the organization with counts
export async function GET() {
  try {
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

    // Fetch automations with counts
    const { data: automations, error: fetchError } = await supabase
      .from('automations')
      .select(`
        *,
        conditions:automation_conditions(count),
        actions:automation_actions(count)
      `)
      .eq('organization_id', profile.organization_id)
      .order('created_at', { ascending: false })

    if (fetchError) {
      console.error('Error fetching automations:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des automations' },
        { status: 500 }
      )
    }

    // Transform counts from array to number
    const transformedAutomations = (automations || []).map(automation => ({
      ...automation,
      conditions_count: automation.conditions?.[0]?.count || 0,
      actions_count: automation.actions?.[0]?.count || 0,
      conditions: undefined,
      actions: undefined,
    }))

    return NextResponse.json({
      success: true,
      automations: transformedAutomations,
    })
  } catch (error: unknown) {
    console.error('Automations API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// POST - Create a new automation
export async function POST(request: NextRequest) {
  try {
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
    const validation = validateAutomationFields(body, true)
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: validation.message },
        { status: 400 }
      )
    }

    // Insert automation
    const { data: automation, error: insertError } = await supabase
      .from('automations')
      .insert({
        organization_id: profile.organization_id,
        created_by: user.id,
        name,
        description: description || null,
        trigger_type: trigger_type || 'lead_created',
        trigger_config: trigger_config || {},
        status: status || 'draft',
        settings: settings || null,
      })
      .select('*')
      .single()

    if (insertError) {
      console.error('Error creating automation:', insertError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation de l\'automation' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      automation,
    })
  } catch (error: unknown) {
    console.error('Automations API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
