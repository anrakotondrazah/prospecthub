import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import type { ConditionOperator } from '@/lib/automations/types'

// Allowed operators (import from registry to maintain single source of truth)
const ALLOWED_OPERATORS: readonly ConditionOperator[] = [
  'equals',
  'not_equals',
  'contains',
  'not_contains',
  'starts_with',
  'ends_with',
  'gt',
  'gte',
  'lt',
  'lte',
  'is_empty',
  'is_not_empty',
] as const

// Allowed field paths whitelist (security: prevent arbitrary field access)
// Synced with availableFields from src/lib/automations/triggers.ts
const ALLOWED_FIELD_PATHS = [
  // Lead fields (lead_created, lead_updated)
  'first_name',
  'last_name',
  'email',
  'phone',
  'company_name',
  'company_siret',
  'source',
  'status',
  'score',
  'is_hot',
  'estimated_value',
  'tags',
  'owner_id',
  // Deal fields (deal_created, deal_stage_changed, deal_stale)
  'name',
  'value',
  'currency',
  'probability',
  'priority',
  'deal_type',
  'stage_id',
  'company_id',
  'lead_id',
  'expected_close_date',
  // Form fields (form_submitted)
  'form_id',
  'form_name',
  'submission_data',
  'source_url',
  // Task fields (task_completed)
  'title',
  'task_type',
  'assigned_to',
  'associated_lead_id',
  'associated_company_id',
  'associated_deal_id',
] as const

// Validation helper for condition
function validateCondition(
  data: Record<string, unknown>
): { valid: true } | { valid: false; message: string } {
  // field_path validation (OBLIGATOIRE selon schema)
  if (data.field_path !== undefined && data.field_path !== null) {
    if (typeof data.field_path !== 'string' || data.field_path.trim() === '') {
      return { valid: false, message: 'field_path invalide (doit etre une string non vide, ex: "status", "value")' }
    }
    // Security: whitelist validation
    if (!ALLOWED_FIELD_PATHS.includes(data.field_path as typeof ALLOWED_FIELD_PATHS[number])) {
      return { valid: false, message: 'field_path non autorise' }
    }
  }

  // operator validation
  if (data.operator !== undefined) {
    if (!ALLOWED_OPERATORS.includes(data.operator as typeof ALLOWED_OPERATORS[number])) {
      return { valid: false, message: `operator invalide (valeurs autorisees: ${ALLOWED_OPERATORS.join(', ')})` }
    }
  }

  // logic_operator validation (doit etre uppercase AND ou OR)
  if (data.logic_operator !== undefined && data.logic_operator !== null) {
    const logicOp = String(data.logic_operator).toUpperCase()
    if (logicOp !== 'AND' && logicOp !== 'OR') {
      return { valid: false, message: 'logic_operator invalide (doit etre AND ou OR)' }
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

    // Fetch conditions
    const { data: conditions, error: fetchError } = await supabase
      .from('automation_conditions')
      .select('*')
      .eq('automation_id', id)
      .order('display_order', { ascending: true })

    if (fetchError) {
      console.error('Error fetching conditions:', fetchError?.code, fetchError?.message)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des conditions' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      conditions: conditions || [],
    })
  } catch (error) {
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

    const { field_path, operator, value, condition_group, logic_operator, display_order } = body

    // Validation
    const validation = validateCondition(body)
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: validation.message },
        { status: 400 }
      )
    }

    // field_path est OBLIGATOIRE
    if (!field_path || typeof field_path !== 'string') {
      return NextResponse.json(
        { success: false, message: 'field_path est obligatoire (ex: "status", "value", "score")' },
        { status: 400 }
      )
    }

    // Insert condition
    const { data: condition, error: insertError } = await supabase
      .from('automation_conditions')
      .insert({
        automation_id: id,
        field_path: field_path,
        operator: operator || 'equals',
        value: value !== undefined ? value : null,
        condition_group: condition_group ?? 0,
        logic_operator: (logic_operator || 'AND').toUpperCase(),
        display_order: display_order ?? 0,
      })
      .select('*')
      .single()

    if (insertError) {
      console.error('Error creating condition:', insertError?.code, insertError?.message)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation de la condition' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      condition,
    })
  } catch (error) {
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

    // Valider que toutes les conditions ont un field_path
    for (let i = 0; i < conditions.length; i++) {
      const c = conditions[i] as Record<string, unknown>
      if (!c.field_path || typeof c.field_path !== 'string') {
        return NextResponse.json(
          {
            success: false,
            message: `Condition #${i + 1}: field_path est obligatoire (ex: "status", "value", "score")`
          },
          { status: 400 }
        )
      }
    }

    conditions.forEach((c: Record<string, unknown>, index: number) => {
      const conditionData = {
        automation_id: id,
        field_path: c.field_path as string,
        operator: c.operator || 'equals',
        value: c.value !== undefined ? c.value : null,
        condition_group: c.condition_group ?? 0,
        logic_operator: (c.logic_operator || 'AND').toString().toUpperCase(),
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

    // PHASE 1: Update existing conditions
    // NOTE: Pas vraiment atomique - si un update echoue au milieu, les precedents sont deja modifies
    // TODO: Utiliser une RPC function PostgreSQL pour vraie atomicite
    const updateErrors: string[] = []
    for (const condition of conditionsWithId) {
      const { error: updateError } = await supabase
        .from('automation_conditions')
        .update(condition.data)
        .eq('id', condition.id)
        .eq('automation_id', id)

      if (updateError) {
        console.error('Error updating condition:', updateError?.code, updateError?.message)
        updateErrors.push(`Condition ${condition.id}: ${updateError.message}`)
      }
    }

    if (updateErrors.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: 'Erreur lors de la mise a jour des conditions',
          details: updateErrors
        },
        { status: 500 }
      )
    }

    // PHASE 2: Insert new conditions
    if (conditionsToInsert.length > 0) {
      const { error: insertError } = await supabase
        .from('automation_conditions')
        .insert(conditionsToInsert)

      if (insertError) {
        console.error('Error inserting conditions:', insertError?.code, insertError?.message)
        return NextResponse.json(
          { success: false, message: 'Erreur lors de la creation des conditions' },
          { status: 500 }
        )
      }
    }

    // PHASE 3: Delete removed conditions (seulement si PHASE 1 et 2 ont reussi)
    const idsToDelete = [...existingIds].filter(id => !preservedIds.has(id))
    if (idsToDelete.length > 0) {
      const { error: deleteError } = await supabase
        .from('automation_conditions')
        .delete()
        .in('id', idsToDelete)

      if (deleteError) {
        console.error('Error deleting old conditions:', deleteError?.code, deleteError?.message)
        // Ne pas echouer la requete si seul le delete echoue
        // Les nouvelles conditions sont deja sauvegardees
      }
    }

    // Fetch updated conditions
    const { data: updatedConditions } = await supabase
      .from('automation_conditions')
      .select('*')
      .eq('automation_id', id)
      .order('display_order', { ascending: true })

    return NextResponse.json({
      success: true,
      conditions: updatedConditions || [],
    })
  } catch (error) {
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
      console.error('Error deleting condition:', deleteError?.code, deleteError?.message)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression de la condition' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Condition supprimee avec succes',
    })
  } catch (error) {
    console.error('Conditions API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
