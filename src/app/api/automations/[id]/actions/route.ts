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
] as const

// Validation helper for action
function validateAction(
  data: Record<string, unknown>
): { valid: true } | { valid: false; message: string } {
  // action_type validation
  if (data.action_type !== undefined) {
    if (!ALLOWED_ACTION_TYPES.includes(data.action_type as typeof ALLOWED_ACTION_TYPES[number])) {
      return { valid: false, message: `action_type invalide (valeurs autorisees: ${ALLOWED_ACTION_TYPES.join(', ')})` }
    }
  }

  // action_config validation (must be object or null/undefined)
  if (data.action_config !== undefined && data.action_config !== null && typeof data.action_config !== 'object') {
    return { valid: false, message: 'action_config invalide (doit etre un objet ou null)' }
  }

  // order_index validation (must be number)
  if (data.order_index !== undefined && data.order_index !== null) {
    if (typeof data.order_index !== 'number' || data.order_index < 0) {
      return { valid: false, message: 'order_index invalide (doit etre un nombre >= 0)' }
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

    // Fetch actions ordered by order_index
    const { data: actions, error: fetchError } = await supabase
      .from('automation_actions')
      .select('*')
      .eq('automation_id', id)
      .order('order_index', { ascending: true })

    if (fetchError) {
      console.error('Error fetching actions:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des actions' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      actions: actions || [],
    })
  } catch (error) {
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

    const { action_type, action_config, order_index } = body

    // Validation
    const validation = validateAction(body)
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: validation.message },
        { status: 400 }
      )
    }

    // Get max order_index if not provided
    let finalOrderIndex = order_index
    if (finalOrderIndex === undefined || finalOrderIndex === null) {
      const { data: maxAction } = await supabase
        .from('automation_actions')
        .select('order_index')
        .eq('automation_id', id)
        .order('order_index', { ascending: false })
        .limit(1)
        .single()

      finalOrderIndex = maxAction ? (maxAction.order_index || 0) + 1 : 0
    }

    // Insert action
    const { data: action, error: insertError } = await supabase
      .from('automation_actions')
      .insert({
        automation_id: id,
        action_type: action_type || 'send_notification',
        action_config: action_config || null,
        order_index: finalOrderIndex,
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
  } catch (error) {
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

    // Delete existing actions
    const { error: deleteError } = await supabase
      .from('automation_actions')
      .delete()
      .eq('automation_id', id)

    if (deleteError) {
      console.error('Error deleting actions:', deleteError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la mise a jour des actions' },
        { status: 500 }
      )
    }

    // Insert new actions if any
    if (actions.length > 0) {
      const actionsToInsert = actions.map((a: Record<string, unknown>, index: number) => ({
        automation_id: id,
        action_type: a.action_type || 'send_notification',
        action_config: a.action_config || null,
        order_index: a.order_index !== undefined ? a.order_index : index,
      }))

      const { error: insertError } = await supabase
        .from('automation_actions')
        .insert(actionsToInsert)

      if (insertError) {
        console.error('Error inserting actions:', insertError)
        return NextResponse.json(
          { success: false, message: 'Erreur lors de la mise a jour des actions' },
          { status: 500 }
        )
      }
    }

    // Fetch updated actions
    const { data: updatedActions } = await supabase
      .from('automation_actions')
      .select('*')
      .eq('automation_id', id)
      .order('order_index', { ascending: true })

    return NextResponse.json({
      success: true,
      actions: updatedActions || [],
    })
  } catch (error) {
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
  } catch (error) {
    console.error('Actions API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
