import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Allowed condition fields (match database schema)
const ALLOWED_FIELD_TYPES = [
  'lead_field',
  'deal_field',
  'form_field',
  'custom_field',
] as const

const ALLOWED_OPERATORS = [
  'equals',
  'not_equals',
  'contains',
  'not_contains',
  'starts_with',
  'ends_with',
  'greater_than',
  'less_than',
  'gt',
  'gte',
  'lt',
  'lte',
  'is_empty',
  'is_not_empty',
  'in_list',
  'not_in_list',
] as const

// Validation helper for condition
function validateCondition(
  data: unknown
): { valid: true } | { valid: false; message: string } {
  // Reject null, undefined, arrays, non-objects
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { valid: false, message: 'Condition invalide (doit etre un objet non-null)' }
  }

  const condition = data as Record<string, unknown>

  // field_type validation
  if (condition.field_type !== undefined) {
    if (!ALLOWED_FIELD_TYPES.includes(condition.field_type as typeof ALLOWED_FIELD_TYPES[number])) {
      return { valid: false, message: `field_type invalide (valeurs autorisees: ${ALLOWED_FIELD_TYPES.join(', ')})` }
    }
  }

  // field_path validation (required)
  if (condition.field_path === undefined || condition.field_path === null || condition.field_path === '') {
    return { valid: false, message: 'field_path est requis et ne peut pas etre vide' }
  }
  if (typeof condition.field_path !== 'string') {
    return { valid: false, message: 'field_path doit etre une string' }
  }

  // operator validation
  if (condition.operator !== undefined) {
    if (!ALLOWED_OPERATORS.includes(condition.operator as typeof ALLOWED_OPERATORS[number])) {
      return { valid: false, message: `operator invalide (valeurs autorisees: ${ALLOWED_OPERATORS.join(', ')})` }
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

// GET - Fetch conditions for an automation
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

    // Fetch conditions (sorted by condition_group then display_order)
    const { data: conditions, error: fetchError } = await supabase
      .from('automation_conditions')
      .select('*')
      .eq('automation_id', id)
      .order('condition_group', { ascending: true })
      .order('display_order', { ascending: true })

    if (fetchError) {
      console.error('Error fetching conditions:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des conditions' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      conditions: conditions || [],
    })
  } catch (error: unknown) {
    console.error('Conditions API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// POST - Add a new condition to an automation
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

    const { field_type, field_name, field_path, operator, value, condition_group, logic_operator, display_order } = body

    // Validation
    const validation = validateCondition(body)
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: validation.message },
        { status: 400 }
      )
    }

    // Insert condition
    const { data: condition, error: insertError } = await supabase
      .from('automation_conditions')
      .insert({
        automation_id: id,
        field_type: field_type || 'lead_field',
        field_name: field_name || null,
        field_path: field_path || null,
        operator: operator || 'equals',
        value: value !== undefined ? value : null,
        condition_group: condition_group ?? 0,
        logic_operator: logic_operator || 'AND',
        display_order: display_order ?? 0,
      })
      .select('*')
      .single()

    if (insertError) {
      console.error('Error creating condition:', insertError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation de la condition' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      condition,
    })
  } catch (error: unknown) {
    console.error('Conditions API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// PUT - Bulk update conditions for an automation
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
    if (!body || !Array.isArray(body.conditions)) {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide (conditions doit etre un tableau)' },
        { status: 400 }
      )
    }

    const { conditions } = body

    // Validate all conditions
    for (const condition of conditions) {
      const validation = validateCondition(condition)
      if (!validation.valid) {
        return NextResponse.json(
          { success: false, message: validation.message },
          { status: 400 }
        )
      }
    }

    // Smart update: preserve existing IDs, update in place, insert new, delete removed
    const { data: existingConditions } = await supabase
      .from('automation_conditions')
      .select('id')
      .eq('automation_id', id)

    const existingIds = new Set(existingConditions?.map((c) => c.id) || [])

    // Separate conditions into updates vs inserts
    const conditionsWithId: Array<{ id: number; data: Record<string, unknown> }> = []
    const conditionsToInsert: Array<Record<string, unknown>> = []
    const preservedIds = new Set<number>()

    conditions.forEach((c: Record<string, unknown>, index: number) => {
      // Note: field_type and field_name do not exist in DB schema (020_automations.sql)
      // Only field_path is used for condition evaluation
      const conditionData = {
        automation_id: id,
        field_path: c.field_path || null,
        operator: c.operator || 'equals',
        value: c.value !== undefined ? c.value : null,
        condition_group: c.condition_group ?? 0,
        logic_operator: c.logic_operator || 'AND',
        display_order: c.display_order ?? index,
      }

      const conditionId = Number(c.id)
      if (c.id != null && Number.isInteger(conditionId) && existingIds.has(conditionId)) {
        conditionsWithId.push({ id: conditionId, data: conditionData })
        preservedIds.add(conditionId)
      } else {
        conditionsToInsert.push(conditionData)
      }
    })

    // Update existing conditions
    for (const condition of conditionsWithId) {
      const { error: updateError } = await supabase
        .from('automation_conditions')
        .update(condition.data)
        .eq('id', condition.id)
        .eq('automation_id', id)

      if (updateError) {
        console.error('Error updating condition:', updateError)
        return NextResponse.json(
          { success: false, message: 'Erreur lors de la mise a jour des conditions' },
          { status: 500 }
        )
      }
    }

    // Insert new conditions
    if (conditionsToInsert.length > 0) {
      const { error: insertError } = await supabase
        .from('automation_conditions')
        .insert(conditionsToInsert)

      if (insertError) {
        console.error('Error inserting conditions:', insertError)
        return NextResponse.json(
          { success: false, message: 'Erreur lors de la creation des conditions' },
          { status: 500 }
        )
      }
    }

    // Delete removed conditions
    const idsToDelete = [...existingIds].filter(id => !preservedIds.has(id))
    if (idsToDelete.length > 0) {
      const { error: deleteError } = await supabase
        .from('automation_conditions')
        .delete()
        .in('id', idsToDelete)

      if (deleteError) {
        console.error('Error deleting old conditions:', deleteError)
      }
    }

    // Fetch updated conditions
    const { data: updatedConditions, error: readbackError } = await supabase
      .from('automation_conditions')
      .select('*')
      .eq('automation_id', id)
      .order('condition_group', { ascending: true })
      .order('display_order', { ascending: true })

    if (readbackError) {
      console.error('Error reading back conditions:', readbackError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la relecture des conditions' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      conditions: updatedConditions ?? [],
    })
  } catch (error: unknown) {
    console.error('Conditions API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// DELETE - Delete a specific condition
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

    // Get condition_id from query params
    const { searchParams } = new URL(request.url)
    const conditionId = searchParams.get('condition_id')

    if (!conditionId) {
      return NextResponse.json(
        { success: false, message: 'condition_id requis' },
        { status: 400 }
      )
    }

    // Verify automation access
    const accessCheck = await verifyAutomationAccess(supabase, id, profile.organization_id)
    if (!accessCheck.success) {
      return accessCheck.response
    }

    // Delete condition
    const { error: deleteError } = await supabase
      .from('automation_conditions')
      .delete()
      .eq('id', conditionId)
      .eq('automation_id', id)

    if (deleteError) {
      console.error('Error deleting condition:', deleteError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression de la condition' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Condition supprimee avec succes',
    })
  } catch (error: unknown) {
    console.error('Conditions API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
