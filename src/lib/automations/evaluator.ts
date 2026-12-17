/**
 * Evaluateur de conditions pour les automations
 * Sprint 8 - ProspectHub CRM
 */

import type { ConditionData, ConditionOperator, LogicOperator, TriggerConfig } from './types'

export interface EvaluationContext {
  lead?: Record<string, unknown>
  deal?: Record<string, unknown>
  task?: Record<string, unknown>
  form?: Record<string, unknown>
  user?: Record<string, unknown>
  organization_id: number
}

/**
 * Extrait une valeur d'un objet via un chemin (ex: "lead.company_name")
 */
function getValueByPath(obj: Record<string, unknown>, path: string): unknown {
  const parts = path.split('.')
  let current: unknown = obj

  for (const part of parts) {
    if (current === null || current === undefined) {
      return undefined
    }
    if (typeof current === 'object') {
      current = (current as Record<string, unknown>)[part]
    } else {
      return undefined
    }
  }

  return current
}

/**
 * Evalue un operateur de comparaison
 */
function evaluateOperator(
  fieldValue: unknown,
  operator: ConditionOperator,
  conditionValue: unknown
): boolean {
  switch (operator) {
    case 'equals':
      return fieldValue === conditionValue

    case 'not_equals':
      return fieldValue !== conditionValue

    case 'contains':
      if (typeof fieldValue === 'string' && typeof conditionValue === 'string') {
        return fieldValue.toLowerCase().includes(conditionValue.toLowerCase())
      }
      if (Array.isArray(fieldValue)) {
        return fieldValue.includes(conditionValue)
      }
      return false

    case 'not_contains':
      if (typeof fieldValue === 'string' && typeof conditionValue === 'string') {
        return !fieldValue.toLowerCase().includes(conditionValue.toLowerCase())
      }
      if (Array.isArray(fieldValue)) {
        return !fieldValue.includes(conditionValue)
      }
      return true

    case 'starts_with':
      if (typeof fieldValue === 'string' && typeof conditionValue === 'string') {
        return fieldValue.toLowerCase().startsWith(conditionValue.toLowerCase())
      }
      return false

    case 'ends_with':
      if (typeof fieldValue === 'string' && typeof conditionValue === 'string') {
        return fieldValue.toLowerCase().endsWith(conditionValue.toLowerCase())
      }
      return false

    case 'gt':
      if (typeof fieldValue === 'number' && typeof conditionValue === 'number') {
        return fieldValue > conditionValue
      }
      return false

    case 'gte':
      if (typeof fieldValue === 'number' && typeof conditionValue === 'number') {
        return fieldValue >= conditionValue
      }
      return false

    case 'lt':
      if (typeof fieldValue === 'number' && typeof conditionValue === 'number') {
        return fieldValue < conditionValue
      }
      return false

    case 'lte':
      if (typeof fieldValue === 'number' && typeof conditionValue === 'number') {
        return fieldValue <= conditionValue
      }
      return false

    case 'is_empty':
      return (
        fieldValue === null ||
        fieldValue === undefined ||
        fieldValue === '' ||
        (Array.isArray(fieldValue) && fieldValue.length === 0)
      )

    case 'is_not_empty':
      return !(
        fieldValue === null ||
        fieldValue === undefined ||
        fieldValue === '' ||
        (Array.isArray(fieldValue) && fieldValue.length === 0)
      )

    default:
      return false
  }
}

/**
 * Evalue une condition individuelle
 */
function evaluateCondition(
  condition: ConditionData,
  context: EvaluationContext
): boolean {
  const fieldPath = condition.field_path || condition.field_name
  const fieldValue = getValueByPath(context as unknown as Record<string, unknown>, fieldPath)

  return evaluateOperator(fieldValue, condition.operator, condition.value)
}

/**
 * Evalue un groupe de conditions avec operateur logique
 */
function evaluateConditionGroup(
  conditions: ConditionData[],
  context: EvaluationContext
): boolean {
  if (conditions.length === 0) {
    return true
  }

  const sortedConditions = [...conditions].sort(
    (a, b) => a.display_order - b.display_order
  )

  let result = evaluateCondition(sortedConditions[0], context)

  for (let i = 1; i < sortedConditions.length; i++) {
    const prevCondition = sortedConditions[i - 1]
    const currentCondition = sortedConditions[i]
    const currentResult = evaluateCondition(currentCondition, context)

    if (prevCondition.logic_operator === 'AND') {
      result = result && currentResult
    } else {
      result = result || currentResult
    }
  }

  return result
}

/**
 * Evalue toutes les conditions d'une automation
 * Groupe les conditions par condition_group puis combine avec AND
 */
export function evaluateConditions(
  conditions: ConditionData[],
  context: EvaluationContext
): boolean {
  if (!conditions || conditions.length === 0) {
    return true
  }

  const groups = new Map<number, ConditionData[]>()

  for (const condition of conditions) {
    const groupId = condition.condition_group
    if (!groups.has(groupId)) {
      groups.set(groupId, [])
    }
    groups.get(groupId)!.push(condition)
  }

  for (const [, groupConditions] of groups) {
    if (!evaluateConditionGroup(groupConditions, context)) {
      return false
    }
  }

  return true
}

/**
 * Teste si un contexte matche un declencheur specifique
 */
export function matchesTriggerConfig(
  triggerType: string,
  triggerConfig: TriggerConfig,
  context: EvaluationContext
): boolean {
  switch (triggerType) {
    case 'deal_stage_changed': {
      const fromStage = triggerConfig.from_stage_id
      const toStage = triggerConfig.to_stage_id
      const deal = context.deal as Record<string, unknown> | undefined

      if (!deal) return false

      if (fromStage !== undefined && deal.old_stage_id !== fromStage) {
        return false
      }
      if (toStage !== undefined && deal.stage_id !== toStage) {
        return false
      }
      return true
    }

    case 'form_submitted': {
      const formId = triggerConfig.form_id
      const form = context.form as Record<string, unknown> | undefined

      if (!form) return false
      if (formId !== undefined && form.id !== formId) {
        return false
      }
      return true
    }

    case 'lead_updated': {
      const fieldChanged = triggerConfig.field_changed
      const lead = context.lead as Record<string, unknown> | undefined

      if (!lead) return false
      if (fieldChanged && lead.changed_field !== fieldChanged) {
        return false
      }
      return true
    }

    default:
      return true
  }
}
