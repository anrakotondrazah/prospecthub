import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Allowed action types (match database schema)
const ALLOWED_ACTION_TYPES = [
  'send_email',
  'send_notification',
  'update_field',
  'create_task',
  'add_to_list',
  'remove_from_list',
  'enroll_in_sequence',
  'update_deal_stage',
  'assign_owner',
  'webhook',
  'delay',
  'update_lead',
  'update_deal',
  'add_to_sequence',
  'wait',
] as const

// Validation helper for action
function validateAction(
  data: unknown
): { valid: true } | { valid: false; message: string } {
  // Reject null, undefined, arrays, non-objects
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { valid: false, message: 'Action invalide (doit etre un objet non-null)' }
  }

  const action = data as Record<string, unknown>

  // action_type validation
  if (action.action_type !== undefined) {
    if (!ALLOWED_ACTION_TYPES.includes(action.action_type as typeof ALLOWED_ACTION_TYPES[number])) {
      return { valid: false, message: `action_type invalide (valeurs autorisees: ${ALLOWED_ACTION_TYPES.join(', ')})` }
    }
  }

  // action_config validation (must be plain object, reject arrays)
  if (action.action_config !== undefined && action.action_config !== null) {
    if (typeof action.action_config !== 'object' || Array.isArray(action.action_config)) {
      return { valid: false, message: 'action_config invalide (doit etre un objet, pas un tableau)' }
    }
  }

  // display_order validation (must be number)
  if (action.display_order !== undefined && action.display_order !== null) {
    if (typeof action.display_order !== 'number' || action.display_order < 0) {
      return { valid: false, message: 'display_order invalide (doit etre un nombre >= 0)' }
    }
  }

  // delay_minutes validation (must be number >= 0)
  if (action.delay_minutes !== undefined && action.delay_minutes !== null) {
    if (typeof action.delay_minutes !== 'number' || action.delay_minutes < 0) {
      return { valid: false, message: 'delay_minutes invalide (doit etre un nombre >= 0)' }
    }
  }

  // is_enabled validation (must be boolean)
  if (action.is_enabled !== undefined && action.is_enabled !== null) {
    if (typeof action.is_enabled !== 'boolean') {
      return { valid: false, message: 'is_enabled invalide (doit etre un booleen)' }
    }
  }

  return { valid: true }
}

// Helper: verify automation belongs to organization
async function verifyAutomationAccess(
  supabase: Awaited<ReturnType<typeof createClient>>,
  automationId: string,
  organizationId: string
): Promise<{ success: true } | { success: false; response: NextResponse }> {
  const { data: automation, error } = await supabase
    .from('automations')
    .select('id')
    .eq('id', automationId)
    .eq('organization_id', organizationId)
    .single()

  if (error || !automation) {
    return {
      success: false,
      response: NextResponse.json(
        { success: false, message: 'Automation non trouvee' },
        { status: 404 }
      ),
    }
  }

  return { success: true }
}

// GET - Fetch actions for an automation
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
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

    // Verify automation access
    const accessCheck = await verifyAutomationAccess(supabase, id, profile.organization_id)
    if (!accessCheck.success) {
      return accessCheck.response
    }

    // Fetch actions ordered by display_order
    const { data: actions, error: fetchError } = await supabase
      .from('automation_actions')
      .select('*')
      .eq('automation_id', id)
      .order('display_order', { ascending: true })

    if (fetchError) {
      console.error('Error fetching actions:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des actions' },
        { status: 500 }
      )
    }

    // Distinguish between failed lookup (error above) and empty list (actions is [])
    return NextResponse.json({
      success: true,
      actions: actions ?? [],
    })
  } catch (error: unknown) {
    console.error('Actions API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// POST - Add a new action to an automation
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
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

    // Verify automation access
    const accessCheck = await verifyAutomationAccess(supabase, id, profile.organization_id)
    if (!accessCheck.success) {
      return accessCheck.response
    }

    // Parse request body
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide' },
        { status: 400 }
      )
    }

    const { action_type, action_config, display_order, delay_minutes, is_enabled } = body

    // Validation
    const validation = validateAction(body)
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: validation.message },
        { status: 400 }
      )
    }

    // Get max display_order if not provided
    let finalDisplayOrder = display_order
    if (finalDisplayOrder === undefined || finalDisplayOrder === null) {
      const { data: maxAction } = await supabase
        .from('automation_actions')
        .select('display_order')
        .eq('automation_id', id)
        .order('display_order', { ascending: false })
        .limit(1)
        .single()

      finalDisplayOrder = maxAction ? (maxAction.display_order || 0) + 1 : 0
    }

    // Insert action with all fields
    const { data: action, error: insertError } = await supabase
      .from('automation_actions')
      .insert({
        automation_id: id,
        action_type: action_type || 'send_notification',
        action_config: action_config || {},
        display_order: finalDisplayOrder,
        delay_minutes: delay_minutes ?? 0,
        is_enabled: is_enabled ?? true,
      })
      .select('*')
      .single()

    if (insertError) {
      console.error('Error creating action:', insertError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation de l\'action' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      action,
    })
  } catch (error: unknown) {
    console.error('Actions API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// PUT - Bulk update actions for an automation (with reordering)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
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

    // Verify automation access
    const accessCheck = await verifyAutomationAccess(supabase, id, profile.organization_id)
    if (!accessCheck.success) {
      return accessCheck.response
    }

    // Parse request body
    const body = await request.json().catch(() => null)
    if (!body || !Array.isArray(body.actions)) {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide (actions doit etre un tableau)' },
        { status: 400 }
      )
    }

    const { actions } = body

    // Validate all actions
    for (const action of actions) {
      const validation = validateAction(action)
      if (!validation.valid) {
        return NextResponse.json(
          { success: false, message: validation.message },
          { status: 400 }
        )
      }
    }

    // Smart update: preserve existing IDs, update in place, insert new, delete removed
    // This maintains referential integrity for logs and other FK references

    // Get existing action IDs
    const { data: existingActions } = await supabase
      .from('automation_actions')
      .select('id')
      .eq('automation_id', id)

    const existingIds = new Set(existingActions?.map(a => a.id) || [])

    // Separate actions into updates vs inserts
    const actionsWithId: Array<{ id: number; data: Record<string, unknown> }> = []
    const actionsToInsert: Array<Record<string, unknown>> = []
    const preservedIds = new Set<number>()

    actions.forEach((a: Record<string, unknown>, index: number) => {
      const actionData = {
        automation_id: id,
        action_type: a.action_type || 'send_notification',
        action_config: a.action_config || {},
        display_order: a.display_order ?? index,
        delay_minutes: (a.delay_minutes as number) ?? 0,
        is_enabled: a.is_enabled ?? true,
      }

      const actionId = Number(a.id)
      if (a.id != null && Number.isInteger(actionId) && existingIds.has(actionId)) {
        // Existing action - update it
        actionsWithId.push({ id: actionId, data: actionData })
        preservedIds.add(actionId)
      } else {
        // New action - insert it
        actionsToInsert.push(actionData)
      }
    })

    // Update existing actions
    for (const action of actionsWithId) {
      const { error: updateError } = await supabase
        .from('automation_actions')
        .update(action.data)
        .eq('id', action.id)
        .eq('automation_id', id)

      if (updateError) {
        console.error('Error updating action:', updateError)
        return NextResponse.json(
          { success: false, message: 'Erreur lors de la mise a jour des actions' },
          { status: 500 }
        )
      }
    }

    // Insert new actions
    if (actionsToInsert.length > 0) {
      const { error: insertError } = await supabase
        .from('automation_actions')
        .insert(actionsToInsert)

      if (insertError) {
        console.error('Error inserting actions:', insertError)
        return NextResponse.json(
          { success: false, message: 'Erreur lors de la creation des actions' },
          { status: 500 }
        )
      }
    }

    // Delete removed actions (IDs that existed but are not in the new list)
    const idsToDelete = [...existingIds].filter(id => !preservedIds.has(id))
    if (idsToDelete.length > 0) {
      const { error: deleteError } = await supabase
        .from('automation_actions')
        .delete()
        .in('id', idsToDelete)

      if (deleteError) {
        console.error('Error deleting old actions:', deleteError)
        // Non-fatal - log but continue
      }
    }

    // Fetch updated actions
    const { data: updatedActions, error: readbackError } = await supabase
      .from('automation_actions')
      .select('*')
      .eq('automation_id', id)
      .order('display_order', { ascending: true })

    if (readbackError) {
      console.error('Error reading back actions:', readbackError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la relecture des actions' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      actions: updatedActions ?? [],
    })
  } catch (error: unknown) {
    console.error('Actions API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// DELETE - Delete a specific action
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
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

    // Get action_id from query params
    const { searchParams } = new URL(request.url)
    const actionId = searchParams.get('action_id')

    if (!actionId) {
      return NextResponse.json(
        { success: false, message: 'action_id requis' },
        { status: 400 }
      )
    }

    // Verify automation access
    const accessCheck = await verifyAutomationAccess(supabase, id, profile.organization_id)
    if (!accessCheck.success) {
      return accessCheck.response
    }

    // Delete action
    const { error: deleteError } = await supabase
      .from('automation_actions')
      .delete()
      .eq('id', actionId)
      .eq('automation_id', id)

    if (deleteError) {
      console.error('Error deleting action:', deleteError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression de l\'action' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Action supprimee avec succes',
    })
  } catch (error: unknown) {
    console.error('Actions API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
