/**
 * Executeur d'actions pour les automations
 * Sprint 8 - ProspectHub CRM
 */

import type { SupabaseClient } from '@supabase/supabase-js'
import type { ActionData, ActionConfig, ActionType } from './types'
import { calculateWaitDelayMinutes } from './actions'
import type { EvaluationContext } from './evaluator'

export interface ActionResult {
  success: boolean
  action_type: ActionType
  message: string
  data?: Record<string, unknown>
  error?: string
  scheduled_for?: string
}

interface ExecutorDependencies {
  supabase: SupabaseClient
  sendEmail?: (to: string, subject: string, body: string) => Promise<boolean>
}

/**
 * Remplace les tokens {{field}} dans un texte par les valeurs du contexte
 */
function interpolateTokens(text: string, context: EvaluationContext): string {
  return text.replace(/\{\{(\w+(?:\.\w+)*)\}\}/g, (_, path: string) => {
    const parts = path.split('.')
    let value: unknown = context

    for (const part of parts) {
      if (value === null || value === undefined) return ''
      if (typeof value === 'object') {
        value = (value as Record<string, unknown>)[part]
      } else {
        return ''
      }
    }

    return value !== null && value !== undefined ? String(value) : ''
  })
}

/**
 * Execute l'action send_email
 */
async function executeSendEmail(
  config: ActionConfig,
  context: EvaluationContext,
  deps: ExecutorDependencies
): Promise<ActionResult> {
  const { supabase } = deps

  const templateId = config.template_id
  if (!templateId) {
    return {
      success: false,
      action_type: 'send_email',
      message: 'Template ID manquant',
      error: 'MISSING_TEMPLATE_ID',
    }
  }

  const { data: template, error: templateError } = await supabase
    .from('email_templates')
    .select('subject, body')
    .eq('id', templateId)
    .single()

  if (templateError || !template) {
    return {
      success: false,
      action_type: 'send_email',
      message: 'Template non trouve',
      error: templateError?.message || 'TEMPLATE_NOT_FOUND',
    }
  }

  const lead = context.lead as Record<string, unknown> | undefined
  const recipientEmail = lead?.email as string | undefined

  if (!recipientEmail) {
    return {
      success: false,
      action_type: 'send_email',
      message: 'Email destinataire manquant',
      error: 'MISSING_RECIPIENT_EMAIL',
    }
  }

  const subject = interpolateTokens(config.subject || template.subject, context)
  const body = interpolateTokens(config.body || template.body, context)

  if (deps.sendEmail) {
    const sent = await deps.sendEmail(recipientEmail, subject, body)
    if (!sent) {
      return {
        success: false,
        action_type: 'send_email',
        message: 'Echec envoi email',
        error: 'EMAIL_SEND_FAILED',
      }
    }
  }

  await supabase.from('automation_emails_sent').insert({
    organization_id: context.organization_id,
    recipient_email: recipientEmail,
    subject,
    body,
    lead_id: lead?.id,
    sent_at: new Date().toISOString(),
  })

  return {
    success: true,
    action_type: 'send_email',
    message: `Email envoye a ${recipientEmail}`,
    data: { recipient: recipientEmail, subject },
  }
}

/**
 * Execute l'action create_task
 */
async function executeCreateTask(
  config: ActionConfig,
  context: EvaluationContext,
  deps: ExecutorDependencies
): Promise<ActionResult> {
  const { supabase } = deps

  const title = interpolateTokens(config.task_title || '', context)
  if (!title) {
    return {
      success: false,
      action_type: 'create_task',
      message: 'Titre de tache manquant',
      error: 'MISSING_TASK_TITLE',
    }
  }

  const description = config.task_description
    ? interpolateTokens(config.task_description, context)
    : null

  const dueDate = config.due_days
    ? new Date(Date.now() + config.due_days * 24 * 60 * 60 * 1000).toISOString()
    : null

  const lead = context.lead as Record<string, unknown> | undefined
  const deal = context.deal as Record<string, unknown> | undefined

  const { data: task, error: insertError } = await supabase
    .from('tasks')
    .insert({
      organization_id: context.organization_id,
      title,
      description,
      task_type: config.task_type || 'other',
      priority: config.task_priority || 'medium',
      assigned_to: config.assigned_to || null,
      due_date: dueDate,
      associated_lead_id: lead?.id || null,
      associated_deal_id: deal?.id || null,
      status: 'pending',
      is_automated: true,
    })
    .select('id')
    .single()

  if (insertError) {
    return {
      success: false,
      action_type: 'create_task',
      message: 'Erreur creation tache',
      error: insertError.message,
    }
  }

  return {
    success: true,
    action_type: 'create_task',
    message: `Tache creee: ${title}`,
    data: { task_id: task.id, title },
  }
}

/**
 * Execute l'action update_lead
 */
async function executeUpdateLead(
  config: ActionConfig,
  context: EvaluationContext,
  deps: ExecutorDependencies
): Promise<ActionResult> {
  const { supabase } = deps
  const lead = context.lead as Record<string, unknown> | undefined

  if (!lead?.id) {
    return {
      success: false,
      action_type: 'update_lead',
      message: 'Lead non trouve dans le contexte',
      error: 'MISSING_LEAD',
    }
  }

  const updates = config.field_updates || {}
  if (Object.keys(updates).length === 0) {
    return {
      success: false,
      action_type: 'update_lead',
      message: 'Aucun champ a mettre a jour',
      error: 'NO_UPDATES',
    }
  }

  const { error: updateError } = await supabase
    .from('leads')
    .update(updates)
    .eq('id', lead.id)
    .eq('organization_id', context.organization_id)

  if (updateError) {
    return {
      success: false,
      action_type: 'update_lead',
      message: 'Erreur mise a jour lead',
      error: updateError.message,
    }
  }

  return {
    success: true,
    action_type: 'update_lead',
    message: `Lead ${lead.id} mis a jour`,
    data: { lead_id: lead.id, updates },
  }
}

/**
 * Execute l'action update_deal
 */
async function executeUpdateDeal(
  config: ActionConfig,
  context: EvaluationContext,
  deps: ExecutorDependencies
): Promise<ActionResult> {
  const { supabase } = deps
  const deal = context.deal as Record<string, unknown> | undefined

  if (!deal?.id) {
    return {
      success: false,
      action_type: 'update_deal',
      message: 'Deal non trouve dans le contexte',
      error: 'MISSING_DEAL',
    }
  }

  const updates = config.field_updates || {}
  if (Object.keys(updates).length === 0) {
    return {
      success: false,
      action_type: 'update_deal',
      message: 'Aucun champ a mettre a jour',
      error: 'NO_UPDATES',
    }
  }

  const { error: updateError } = await supabase
    .from('deals')
    .update(updates)
    .eq('id', deal.id)
    .eq('organization_id', context.organization_id)

  if (updateError) {
    return {
      success: false,
      action_type: 'update_deal',
      message: 'Erreur mise a jour deal',
      error: updateError.message,
    }
  }

  return {
    success: true,
    action_type: 'update_deal',
    message: `Deal ${deal.id} mis a jour`,
    data: { deal_id: deal.id, updates },
  }
}

/**
 * Execute l'action add_to_sequence
 */
async function executeAddToSequence(
  config: ActionConfig,
  context: EvaluationContext,
  deps: ExecutorDependencies
): Promise<ActionResult> {
  const { supabase } = deps
  const lead = context.lead as Record<string, unknown> | undefined

  if (!lead?.id) {
    return {
      success: false,
      action_type: 'add_to_sequence',
      message: 'Lead non trouve dans le contexte',
      error: 'MISSING_LEAD',
    }
  }

  if (!config.sequence_id) {
    return {
      success: false,
      action_type: 'add_to_sequence',
      message: 'Sequence ID manquant',
      error: 'MISSING_SEQUENCE_ID',
    }
  }

  const { data: existing } = await supabase
    .from('sequence_enrollments')
    .select('id')
    .eq('sequence_id', config.sequence_id)
    .eq('lead_id', lead.id)
    .eq('status', 'active')
    .single()

  if (existing) {
    return {
      success: true,
      action_type: 'add_to_sequence',
      message: 'Lead deja inscrit dans la sequence',
      data: { enrollment_id: existing.id },
    }
  }

  const { data: enrollment, error: enrollError } = await supabase
    .from('sequence_enrollments')
    .insert({
      organization_id: context.organization_id,
      sequence_id: config.sequence_id,
      lead_id: lead.id,
      status: 'active',
      current_step: 0,
      enrolled_at: new Date().toISOString(),
      is_automated: true,
    })
    .select('id')
    .single()

  if (enrollError) {
    return {
      success: false,
      action_type: 'add_to_sequence',
      message: 'Erreur inscription sequence',
      error: enrollError.message,
    }
  }

  return {
    success: true,
    action_type: 'add_to_sequence',
    message: `Lead inscrit dans la sequence ${config.sequence_id}`,
    data: { enrollment_id: enrollment.id },
  }
}

/**
 * Execute l'action send_notification
 */
async function executeSendNotification(
  config: ActionConfig,
  context: EvaluationContext,
  deps: ExecutorDependencies
): Promise<ActionResult> {
  const { supabase } = deps

  const title = interpolateTokens(config.notification_title || '', context)
  const message = interpolateTokens(config.notification_message || '', context)

  if (!title || !message) {
    return {
      success: false,
      action_type: 'send_notification',
      message: 'Titre ou message manquant',
      error: 'MISSING_NOTIFICATION_CONTENT',
    }
  }

  const userIds: string[] = []

  if (config.notify_owner) {
    const lead = context.lead as Record<string, unknown> | undefined
    const deal = context.deal as Record<string, unknown> | undefined
    const ownerId = (lead?.owner_id || deal?.owner_id) as string | undefined
    if (ownerId) {
      userIds.push(ownerId)
    }
  }

  if (config.notify_user_ids && config.notify_user_ids.length > 0) {
    userIds.push(...config.notify_user_ids)
  }

  const uniqueUserIds = [...new Set(userIds)]

  if (uniqueUserIds.length === 0) {
    return {
      success: false,
      action_type: 'send_notification',
      message: 'Aucun destinataire pour la notification',
      error: 'NO_RECIPIENTS',
    }
  }

  const notifications = uniqueUserIds.map((userId) => ({
    organization_id: context.organization_id,
    user_id: userId,
    title,
    message,
    type: 'automation',
    is_read: false,
    created_at: new Date().toISOString(),
  }))

  const { error: insertError } = await supabase
    .from('notifications')
    .insert(notifications)

  if (insertError) {
    return {
      success: false,
      action_type: 'send_notification',
      message: 'Erreur creation notification',
      error: insertError.message,
    }
  }

  return {
    success: true,
    action_type: 'send_notification',
    message: `Notification envoyee a ${uniqueUserIds.length} utilisateur(s)`,
    data: { user_ids: uniqueUserIds },
  }
}

/**
 * Execute l'action wait (delai)
 */
async function executeWait(
  config: ActionConfig,
  context: EvaluationContext,
  automationLogId: number,
  deps: ExecutorDependencies
): Promise<ActionResult> {
  const { supabase } = deps
  const delayMinutes = calculateWaitDelayMinutes(config)

  if (delayMinutes <= 0) {
    return {
      success: true,
      action_type: 'wait',
      message: 'Pas de delai configure',
    }
  }

  const scheduledFor = new Date(Date.now() + delayMinutes * 60 * 1000)

  const { error: scheduleError } = await supabase
    .from('automation_scheduled_actions')
    .insert({
      organization_id: context.organization_id,
      automation_log_id: automationLogId,
      scheduled_for: scheduledFor.toISOString(),
      status: 'pending',
    })

  if (scheduleError) {
    return {
      success: false,
      action_type: 'wait',
      message: 'Erreur planification delai',
      error: scheduleError.message,
    }
  }

  return {
    success: true,
    action_type: 'wait',
    message: `Action suivante planifiee dans ${delayMinutes} minutes`,
    scheduled_for: scheduledFor.toISOString(),
  }
}

/**
 * Execute l'action send_for_signature (OpenSign)
 */
async function executeSendForSignature(
  config: ActionConfig,
  context: EvaluationContext,
  deps: ExecutorDependencies
): Promise<ActionResult> {
  const { supabase } = deps

  if (!config.signature_template_id) {
    return {
      success: false,
      action_type: 'send_for_signature',
      message: 'Template de signature manquant',
      error: 'MISSING_SIGNATURE_TEMPLATE',
    }
  }

  const lead = context.lead as Record<string, unknown> | undefined
  let signerEmail: string | undefined

  if (config.signer_field === 'lead_email') {
    signerEmail = lead?.email as string | undefined
  } else if (config.signer_field === 'contact_email') {
    signerEmail = lead?.contact_email as string | undefined
  }

  if (!signerEmail) {
    return {
      success: false,
      action_type: 'send_for_signature',
      message: 'Email du signataire non trouve',
      error: 'MISSING_SIGNER_EMAIL',
    }
  }

  const { data: request, error: insertError } = await supabase
    .from('signature_requests')
    .insert({
      organization_id: context.organization_id,
      template_id: config.signature_template_id,
      signer_email: signerEmail,
      signer_name: `${lead?.first_name || ''} ${lead?.last_name || ''}`.trim(),
      message: config.signature_message || null,
      expires_at: config.signature_expires_days
        ? new Date(
            Date.now() + config.signature_expires_days * 24 * 60 * 60 * 1000
          ).toISOString()
        : null,
      status: 'pending',
      lead_id: lead?.id || null,
      is_automated: true,
    })
    .select('id')
    .single()

  if (insertError) {
    return {
      success: false,
      action_type: 'send_for_signature',
      message: 'Erreur creation demande signature',
      error: insertError.message,
    }
  }

  return {
    success: true,
    action_type: 'send_for_signature',
    message: `Demande de signature envoyee a ${signerEmail}`,
    data: { request_id: request.id, signer_email: signerEmail },
  }
}

/**
 * Execute une action selon son type
 */
export async function executeAction(
  action: ActionData,
  context: EvaluationContext,
  automationLogId: number,
  deps: ExecutorDependencies
): Promise<ActionResult> {
  const { action_type, action_config } = action

  switch (action_type) {
    case 'send_email':
      return executeSendEmail(action_config, context, deps)

    case 'create_task':
      return executeCreateTask(action_config, context, deps)

    case 'update_lead':
      return executeUpdateLead(action_config, context, deps)

    case 'update_deal':
      return executeUpdateDeal(action_config, context, deps)

    case 'add_to_sequence':
      return executeAddToSequence(action_config, context, deps)

    case 'send_notification':
      return executeSendNotification(action_config, context, deps)

    case 'wait':
      return executeWait(action_config, context, automationLogId, deps)

    case 'send_for_signature':
      return executeSendForSignature(action_config, context, deps)

    default:
      return {
        success: false,
        action_type,
        message: `Type d'action non supporte: ${action_type}`,
        error: 'UNSUPPORTED_ACTION_TYPE',
      }
  }
}
