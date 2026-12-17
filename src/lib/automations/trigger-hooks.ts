/**
 * Hooks de declenchement pour les automations
 * Sprint 8 - ProspectHub CRM
 *
 * Ces fonctions sont appelees par les routes API apres les operations CRUD
 * pour declencher les automations correspondantes.
 */

import type { SupabaseClient } from '@supabase/supabase-js'
import { processAllAutomationsForTrigger, type AutomationExecutionResult } from './engine'
import type { EvaluationContext } from './evaluator'

export interface LeadEntity {
  id: number
  organization_id: number
  first_name?: string
  last_name?: string
  email?: string
  phone?: string
  company_name?: string
  source?: string
  status?: string
  score?: number
  is_hot?: boolean
  owner_id?: string
  tags?: string[]
  [key: string]: unknown
}

export interface DealEntity {
  id: number
  organization_id: number
  name: string
  value?: number
  currency?: string
  stage_id?: number
  priority?: string
  owner_id?: string
  company_id?: number
  lead_id?: number
  expected_close_date?: string
  tags?: string[]
  [key: string]: unknown
}

export interface TaskEntity {
  id: number
  organization_id: number
  title: string
  task_type?: string
  priority?: string
  assigned_to?: string
  associated_lead_id?: number
  associated_company_id?: number
  associated_deal_id?: number
  status?: string
  [key: string]: unknown
}

export interface FormSubmissionEntity {
  id: number
  organization_id: number
  form_id: number
  form_name?: string
  submission_data: Record<string, unknown>
  source_url?: string
  lead_id?: number
  [key: string]: unknown
}

/**
 * Declenche les automations pour un nouveau lead
 */
export async function onLeadCreated(
  supabase: SupabaseClient,
  lead: LeadEntity
): Promise<AutomationExecutionResult[]> {
  const context: EvaluationContext = {
    lead: lead as unknown as Record<string, unknown>,
    organization_id: lead.organization_id,
  }

  return processAllAutomationsForTrigger(
    supabase,
    lead.organization_id,
    'lead_created',
    context
  )
}

/**
 * Declenche les automations pour un lead modifie
 */
export async function onLeadUpdated(
  supabase: SupabaseClient,
  lead: LeadEntity,
  changedField?: string
): Promise<AutomationExecutionResult[]> {
  const context: EvaluationContext = {
    lead: {
      ...lead,
      changed_field: changedField,
    } as unknown as Record<string, unknown>,
    organization_id: lead.organization_id,
  }

  return processAllAutomationsForTrigger(
    supabase,
    lead.organization_id,
    'lead_updated',
    context
  )
}

/**
 * Declenche les automations pour un nouveau deal
 */
export async function onDealCreated(
  supabase: SupabaseClient,
  deal: DealEntity
): Promise<AutomationExecutionResult[]> {
  const context: EvaluationContext = {
    deal: deal as unknown as Record<string, unknown>,
    organization_id: deal.organization_id,
  }

  let leadData: Record<string, unknown> | undefined

  if (deal.lead_id) {
    const { data: lead } = await supabase
      .from('leads')
      .select('*')
      .eq('id', deal.lead_id)
      .single()

    if (lead) {
      leadData = lead
      context.lead = leadData
    }
  }

  return processAllAutomationsForTrigger(
    supabase,
    deal.organization_id,
    'deal_created',
    context
  )
}

/**
 * Declenche les automations pour un changement d'etape de deal
 */
export async function onDealStageChanged(
  supabase: SupabaseClient,
  deal: DealEntity,
  oldStageId: number,
  newStageId: number
): Promise<AutomationExecutionResult[]> {
  const context: EvaluationContext = {
    deal: {
      ...deal,
      old_stage_id: oldStageId,
      stage_id: newStageId,
    } as unknown as Record<string, unknown>,
    organization_id: deal.organization_id,
  }

  if (deal.lead_id) {
    const { data: lead } = await supabase
      .from('leads')
      .select('*')
      .eq('id', deal.lead_id)
      .single()

    if (lead) {
      context.lead = lead
    }
  }

  return processAllAutomationsForTrigger(
    supabase,
    deal.organization_id,
    'deal_stage_changed',
    context
  )
}

/**
 * Declenche les automations pour une tache terminee
 */
export async function onTaskCompleted(
  supabase: SupabaseClient,
  task: TaskEntity
): Promise<AutomationExecutionResult[]> {
  const context: EvaluationContext = {
    task: task as unknown as Record<string, unknown>,
    organization_id: task.organization_id,
  }

  if (task.associated_lead_id) {
    const { data: lead } = await supabase
      .from('leads')
      .select('*')
      .eq('id', task.associated_lead_id)
      .single()

    if (lead) {
      context.lead = lead
    }
  }

  if (task.associated_deal_id) {
    const { data: deal } = await supabase
      .from('deals')
      .select('*')
      .eq('id', task.associated_deal_id)
      .single()

    if (deal) {
      context.deal = deal
    }
  }

  return processAllAutomationsForTrigger(
    supabase,
    task.organization_id,
    'task_completed',
    context
  )
}

/**
 * Declenche les automations pour une soumission de formulaire
 */
export async function onFormSubmitted(
  supabase: SupabaseClient,
  submission: FormSubmissionEntity
): Promise<AutomationExecutionResult[]> {
  const context: EvaluationContext = {
    form: submission as unknown as Record<string, unknown>,
    organization_id: submission.organization_id,
  }

  if (submission.lead_id) {
    const { data: lead } = await supabase
      .from('leads')
      .select('*')
      .eq('id', submission.lead_id)
      .single()

    if (lead) {
      context.lead = lead
    }
  }

  return processAllAutomationsForTrigger(
    supabase,
    submission.organization_id,
    'form_submitted',
    context
  )
}

/**
 * Verifie et declenche les automations pour les deals inactifs (a appeler via cron)
 */
export async function checkStaleDeals(
  supabase: SupabaseClient,
  organizationId: number
): Promise<AutomationExecutionResult[]> {
  const { data: automations } = await supabase
    .from('automations')
    .select('id, trigger_config')
    .eq('organization_id', organizationId)
    .eq('trigger_type', 'deal_stale')
    .eq('status', 'active')

  if (!automations || automations.length === 0) {
    return []
  }

  const allResults: AutomationExecutionResult[] = []

  for (const automation of automations) {
    const staleDays = (automation.trigger_config as { stale_days?: number })?.stale_days || 7
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - staleDays)

    const { data: staleDeals } = await supabase
      .from('deals')
      .select('*')
      .eq('organization_id', organizationId)
      .lt('updated_at', cutoffDate.toISOString())
      .is('deleted_at', null)
      .neq('status', 'won')
      .neq('status', 'lost')

    if (!staleDeals || staleDeals.length === 0) {
      continue
    }

    for (const deal of staleDeals) {
      const context: EvaluationContext = {
        deal: deal as unknown as Record<string, unknown>,
        organization_id: organizationId,
      }

      const results = await processAllAutomationsForTrigger(
        supabase,
        organizationId,
        'deal_stale',
        context
      )

      allResults.push(...results)
    }
  }

  return allResults
}
