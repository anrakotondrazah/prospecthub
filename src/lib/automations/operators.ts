/**
 * Definitions des operateurs de condition
 * Sprint 8 - ProspectHub CRM
 */

import type { ConditionOperator } from './types'

// Types de donnees supportes pour les champs
export type FieldType = 'string' | 'number' | 'boolean' | 'date' | 'array'

// Definition d'un operateur de condition
export interface OperatorDefinition {
  /** Operateur technique */
  operator: ConditionOperator
  /** Label affiche a l'utilisateur */
  label: string
  /** Types de champs compatibles */
  applicableTypes: FieldType[]
  /** L'operateur necessite une valeur de comparaison */
  needsValue: boolean
  /** Description pour aide */
  description?: string
}

// Definitions de tous les operateurs disponibles
export const OPERATOR_DEFINITIONS: Record<ConditionOperator, OperatorDefinition> = {
  equals: {
    operator: 'equals',
    label: 'est egal a',
    applicableTypes: ['string', 'number', 'boolean', 'date'],
    needsValue: true,
    description: 'La valeur doit etre exactement identique',
  },

  not_equals: {
    operator: 'not_equals',
    label: 'est different de',
    applicableTypes: ['string', 'number', 'boolean', 'date'],
    needsValue: true,
    description: 'La valeur ne doit pas etre identique',
  },

  contains: {
    operator: 'contains',
    label: 'contient',
    applicableTypes: ['string', 'array'],
    needsValue: true,
    description: 'La valeur doit contenir le texte ou l\'element',
  },

  not_contains: {
    operator: 'not_contains',
    label: 'ne contient pas',
    applicableTypes: ['string', 'array'],
    needsValue: true,
    description: 'La valeur ne doit pas contenir le texte ou l\'element',
  },

  starts_with: {
    operator: 'starts_with',
    label: 'commence par',
    applicableTypes: ['string'],
    needsValue: true,
    description: 'La valeur doit commencer par le texte',
  },

  ends_with: {
    operator: 'ends_with',
    label: 'se termine par',
    applicableTypes: ['string'],
    needsValue: true,
    description: 'La valeur doit se terminer par le texte',
  },

  gt: {
    operator: 'gt',
    label: 'superieur a',
    applicableTypes: ['number', 'date'],
    needsValue: true,
    description: 'La valeur doit etre strictement superieure',
  },

  gte: {
    operator: 'gte',
    label: 'superieur ou egal a',
    applicableTypes: ['number', 'date'],
    needsValue: true,
    description: 'La valeur doit etre superieure ou egale',
  },

  lt: {
    operator: 'lt',
    label: 'inferieur a',
    applicableTypes: ['number', 'date'],
    needsValue: true,
    description: 'La valeur doit etre strictement inferieure',
  },

  lte: {
    operator: 'lte',
    label: 'inferieur ou egal a',
    applicableTypes: ['number', 'date'],
    needsValue: true,
    description: 'La valeur doit etre inferieure ou egale',
  },

  is_empty: {
    operator: 'is_empty',
    label: 'est vide',
    applicableTypes: ['string', 'number', 'array'],
    needsValue: false,
    description: 'Le champ est vide ou non defini',
  },

  is_not_empty: {
    operator: 'is_not_empty',
    label: 'n\'est pas vide',
    applicableTypes: ['string', 'number', 'array'],
    needsValue: false,
    description: 'Le champ a une valeur definie',
  },
}

/**
 * Recupere la definition d'un operateur
 */
export function getOperatorDefinition(operator: ConditionOperator): OperatorDefinition {
  return OPERATOR_DEFINITIONS[operator]
}

/**
 * Recupere les operateurs compatibles avec un type de champ
 */
export function getOperatorsForFieldType(fieldType: FieldType): OperatorDefinition[] {
  return Object.values(OPERATOR_DEFINITIONS).filter((op) =>
    op.applicableTypes.includes(fieldType)
  )
}

/**
 * Recupere tous les operateurs disponibles
 */
export function getAvailableOperators(): OperatorDefinition[] {
  return Object.values(OPERATOR_DEFINITIONS)
}

/**
 * Verifie si un operateur est compatible avec un type de champ
 */
export function isOperatorCompatible(
  operator: ConditionOperator,
  fieldType: FieldType
): boolean {
  const definition = OPERATOR_DEFINITIONS[operator]
  return definition.applicableTypes.includes(fieldType)
}

/**
 * Convertit une valeur en nombre comparable (supporte dates et nombres)
 * Retourne null si la conversion echoue
 */
function toComparableNumber(value: unknown): number | null {
  if (value === null || value === undefined) return null

  // Deja un nombre
  if (typeof value === 'number') {
    return isNaN(value) ? null : value
  }

  // String - peut etre une date ISO ou un nombre
  if (typeof value === 'string') {
    // Tenter de parser comme date ISO
    const dateMatch = /^\d{4}-\d{2}-\d{2}/.test(value)
    if (dateMatch) {
      const timestamp = Date.parse(value)
      return isNaN(timestamp) ? null : timestamp
    }
    // Sinon tenter comme nombre
    const num = Number(value)
    return isNaN(num) ? null : num
  }

  // Date object
  if (value instanceof Date) {
    const timestamp = value.getTime()
    return isNaN(timestamp) ? null : timestamp
  }

  return null
}

/**
 * Evalue une condition
 * Retourne true si la condition est satisfaite
 */
export function evaluateCondition(
  value: unknown,
  operator: ConditionOperator,
  compareValue: unknown
): boolean {
  switch (operator) {
    case 'equals':
      return value === compareValue

    case 'not_equals':
      return value !== compareValue

    case 'contains':
      if (typeof value === 'string' && typeof compareValue === 'string') {
        return value.toLowerCase().includes(compareValue.toLowerCase())
      }
      if (Array.isArray(value)) {
        return value.includes(compareValue)
      }
      return false

    case 'not_contains':
      if (typeof value === 'string' && typeof compareValue === 'string') {
        return !value.toLowerCase().includes(compareValue.toLowerCase())
      }
      if (Array.isArray(value)) {
        return !value.includes(compareValue)
      }
      return true

    case 'starts_with':
      if (typeof value === 'string' && typeof compareValue === 'string') {
        return value.toLowerCase().startsWith(compareValue.toLowerCase())
      }
      return false

    case 'ends_with':
      if (typeof value === 'string' && typeof compareValue === 'string') {
        return value.toLowerCase().endsWith(compareValue.toLowerCase())
      }
      return false

    case 'gt': {
      const numVal = toComparableNumber(value)
      const numCompare = toComparableNumber(compareValue)
      if (numVal === null || numCompare === null) return false
      return numVal > numCompare
    }

    case 'gte': {
      const numVal = toComparableNumber(value)
      const numCompare = toComparableNumber(compareValue)
      if (numVal === null || numCompare === null) return false
      return numVal >= numCompare
    }

    case 'lt': {
      const numVal = toComparableNumber(value)
      const numCompare = toComparableNumber(compareValue)
      if (numVal === null || numCompare === null) return false
      return numVal < numCompare
    }

    case 'lte': {
      const numVal = toComparableNumber(value)
      const numCompare = toComparableNumber(compareValue)
      if (numVal === null || numCompare === null) return false
      return numVal <= numCompare
    }

    case 'is_empty':
      if (value === null || value === undefined) return true
      if (typeof value === 'string') return value.trim() === ''
      if (Array.isArray(value)) return value.length === 0
      return false

    case 'is_not_empty':
      if (value === null || value === undefined) return false
      if (typeof value === 'string') return value.trim() !== ''
      if (Array.isArray(value)) return value.length > 0
      return true

    default:
      return false
  }
}

/**
 * Evalue un groupe de conditions avec operateur logique
 */
export function evaluateConditionGroup(
  conditions: Array<{
    value: unknown
    operator: ConditionOperator
    compareValue: unknown
    logicOperator: 'AND' | 'OR'
  }>
): boolean {
  if (conditions.length === 0) return true

  let result = evaluateCondition(
    conditions[0].value,
    conditions[0].operator,
    conditions[0].compareValue
  )

  for (let i = 1; i < conditions.length; i++) {
    const condition = conditions[i]
    const conditionResult = evaluateCondition(
      condition.value,
      condition.operator,
      condition.compareValue
    )

    // L'operateur logique de la condition precedente determine comment combiner
    const prevLogicOp = conditions[i - 1].logicOperator
    if (prevLogicOp === 'AND') {
      result = result && conditionResult
    } else {
      result = result || conditionResult
    }
  }

  return result
}
