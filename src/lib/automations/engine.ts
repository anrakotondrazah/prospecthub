/**
 * Moteur d'execution des automations
 * Sprint 8 - ProspectHub CRM
 */

import type { SupabaseClient } from '@supabase/supabase-js'
import type { AutomationData, TriggerType, ActionData, ConditionData } from './types'
import { evaluateConditions, matchesTriggerConfig } from './evaluator'
import type { EvaluationContext } from './evaluator'
import { executeAction, type ActionResult } from './executor'

export interface AutomationExecutionResult {
  automation_id: number
  automation_name: string
  success: boolean
  conditions_matched: boolean
  actions_executed: number
  actions_failed: number
  results: ActionResult[]
  error?: string
  duration_ms: number
}

interface EngineConfig {
  maxActionsPerRun?: number
  stopOnFirstError?: boolean
  dryRun?: boolean
}

const DEFAULT_CONFIG: Required<EngineConfig> = {
  maxActionsPerRun: 50,
  stopOnFirstError: false,
  dryRun: false,
}

/**
 * Charge une automation complete depuis la BDD
 */
async function loadAutomation(
  supabase: SupabaseClient,
  automationId: number
): Promise<AutomationData | null> {
  const { data: automation, error } = await supabase
    .from('automations')
    .select(`
      *,
      conditions:automation_conditions(*),
      actions:automation_actions(*)
    `)
    .eq('id', automationId)
    .single()

  if (error || !automation) {
    return null
  }

  return automation as AutomationData
}

/**
 * Charge les automations actives pour un trigger specifique
 */
async function loadActiveAutomations(
  supabase: SupabaseClient,
  organizationId: number,
  triggerType: TriggerType
): Promise<AutomationData[]> {
  const { data: automations, error } = await supabase
    .from('automations')
    .select(`
      *,
      conditions:automation_conditions(*),
      actions:automation_actions(*)
    `)
    .eq('organization_id', organizationId)
    .eq('trigger_type', triggerType)
    .eq('status', 'active')

  if (error || !automations) {
    return []
  }

  return automations as AutomationData[]
}

/**
 * Cree un log d'execution
 */
async function createExecutionLog(
  supabase: SupabaseClient,
  automationId: number,
  triggeredBy: string,
  context: EvaluationContext
): Promise<number> {
  const entityType = context.lead
    ? 'lead'
    : context.deal
      ? 'deal'
      : context.task
        ? 'task'
        : context.form
          ? 'form'
          : null

  const entityId =
    (context.lead?.id as number) ||
    (context.deal?.id as number) ||
    (context.task?.id as number) ||
    (context.form?.id as number) ||
    null

  const { data: log, error } = await supabase
    .from('automation_logs')
    .insert({
      automation_id: automationId,
      triggered_by: triggeredBy,
      entity_type: entityType,
      entity_id: entityId,
      status: 'running',
      started_at: new Date().toISOString(),
      input_data: context,
      output_data: {},
      metadata: {},
    })
    .select('id')
    .single()

  if (error) {
    throw new Error(`Failed to create execution log: ${error.message}`)
  }

  return log.id
}

/**
 * Met a jour un log d'execution
 */
async function updateExecutionLog(
  supabase: SupabaseClient,
  logId: number,
  status: 'completed' | 'failed' | 'skipped',
  outputData: Record<string, unknown>,
  errorMessage?: string
): Promise<void> {
  await supabase
    .from('automation_logs')
    .update({
      status,
      completed_at: new Date().toISOString(),
      output_data: outputData,
      error_message: errorMessage || null,
    })
    .eq('id', logId)
}

/**
 * Met a jour les statistiques d'une automation
 */
async function updateAutomationStats(
  supabase: SupabaseClient,
  automationId: number,
  success: boolean
): Promise<void> {
  const { data: automation } = await supabase
    .from('automations')
    .select('stats')
    .eq('id', automationId)
    .single()

  const currentStats = (automation?.stats as { triggered: number; completed: number; failed: number }) || {
    triggered: 0,
    completed: 0,
    failed: 0,
  }

  const newStats = {
    triggered: currentStats.triggered + 1,
    completed: success ? currentStats.completed + 1 : currentStats.completed,
    failed: success ? currentStats.failed : currentStats.failed + 1,
  }

  await supabase
    .from('automations')
    .update({
      stats: newStats,
      last_triggered_at: new Date().toISOString(),
    })
    .eq('id', automationId)
}

/**
 * Execute une automation specifique
 */
export async function processAutomation(
  supabase: SupabaseClient,
  automationId: number,
  triggerType: TriggerType,
  context: EvaluationContext,
  config: EngineConfig = {}
): Promise<AutomationExecutionResult> {
  const startTime = Date.now()
  const mergedConfig = { ...DEFAULT_CONFIG, ...config }

  const automation = await loadAutomation(supabase, automationId)

  if (!automation) {
    return {
      automation_id: automationId,
      automation_name: 'Unknown',
      success: false,
      conditions_matched: false,
      actions_executed: 0,
      actions_failed: 0,
      results: [],
      error: 'Automation not found',
      duration_ms: Date.now() - startTime,
    }
  }

  if (automation.status !== 'active') {
    return {
      automation_id: automationId,
      automation_name: automation.name,
      success: false,
      conditions_matched: false,
      actions_executed: 0,
      actions_failed: 0,
      results: [],
      error: 'Automation is not active',
      duration_ms: Date.now() - startTime,
    }
  }

  if (!matchesTriggerConfig(triggerType, automation.trigger_config, context)) {
    return {
      automation_id: automationId,
      automation_name: automation.name,
      success: true,
      conditions_matched: false,
      actions_executed: 0,
      actions_failed: 0,
      results: [],
      duration_ms: Date.now() - startTime,
    }
  }

  const conditions = (automation.conditions || []) as ConditionData[]
  const conditionsMatched = evaluateConditions(conditions, context)

  if (!conditionsMatched) {
    return {
      automation_id: automationId,
      automation_name: automation.name,
      success: true,
      conditions_matched: false,
      actions_executed: 0,
      actions_failed: 0,
      results: [],
      duration_ms: Date.now() - startTime,
    }
  }

  let logId: number
  try {
    logId = await createExecutionLog(supabase, automationId, triggerType, context)
  } catch (err) {
    return {
      automation_id: automationId,
      automation_name: automation.name,
      success: false,
      conditions_matched: true,
      actions_executed: 0,
      actions_failed: 0,
      results: [],
      error: err instanceof Error ? err.message : 'Failed to create log',
      duration_ms: Date.now() - startTime,
    }
  }

  const actions = ((automation.actions || []) as ActionData[])
    .filter((a) => a.is_enabled)
    .sort((a, b) => a.display_order - b.display_order)
    .slice(0, mergedConfig.maxActionsPerRun)

  const results: ActionResult[] = []
  let actionsExecuted = 0
  let actionsFailed = 0
  let hasWaitAction = false

  for (const action of actions) {
    if (mergedConfig.dryRun) {
      results.push({
        success: true,
        action_type: action.action_type,
        message: '[DRY RUN] Action skipped',
      })
      actionsExecuted++
      continue
    }

    try {
      const result = await executeAction(action, context, logId, { supabase })
      results.push(result)

      if (result.success) {
        actionsExecuted++
        if (result.scheduled_for) {
          hasWaitAction = true
          break
        }
      } else {
        actionsFailed++
        if (mergedConfig.stopOnFirstError) {
          break
        }
      }
    } catch (err) {
      const errorResult: ActionResult = {
        success: false,
        action_type: action.action_type,
        message: 'Exception during action execution',
        error: err instanceof Error ? err.message : 'Unknown error',
      }
      results.push(errorResult)
      actionsFailed++

      if (mergedConfig.stopOnFirstError) {
        break
      }
    }
  }

  const overallSuccess = actionsFailed === 0
  const status = hasWaitAction
    ? 'pending'
    : overallSuccess
      ? 'completed'
      : 'failed'

  await updateExecutionLog(
    supabase,
    logId,
    status as 'completed' | 'failed',
    { results },
    overallSuccess ? undefined : `${actionsFailed} action(s) failed`
  )

  await updateAutomationStats(supabase, automationId, overallSuccess)

  return {
    automation_id: automationId,
    automation_name: automation.name,
    success: overallSuccess,
    conditions_matched: true,
    actions_executed: actionsExecuted,
    actions_failed: actionsFailed,
    results,
    duration_ms: Date.now() - startTime,
  }
}

/**
 * Execute toutes les automations actives pour un trigger
 */
export async function processAllAutomationsForTrigger(
  supabase: SupabaseClient,
  organizationId: number,
  triggerType: TriggerType,
  context: EvaluationContext,
  config: EngineConfig = {}
): Promise<AutomationExecutionResult[]> {
  const automations = await loadActiveAutomations(supabase, organizationId, triggerType)

  const results: AutomationExecutionResult[] = []

  for (const automation of automations) {
    const result = await processAutomation(
      supabase,
      automation.id,
      triggerType,
      { ...context, organization_id: organizationId },
      config
    )
    results.push(result)
  }

  return results
}
