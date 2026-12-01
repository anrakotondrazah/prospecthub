'use client'

import { useState, useEffect } from 'react'
import { Trash2 } from 'lucide-react'
import type {
  ConditionData,
  ConditionOperator,
  TriggerType,
  LogicOperator,
} from '@/lib/automations/types'
import { OPERATOR_DEFINITIONS } from '@/lib/automations/operators'
import { TRIGGER_DEFINITIONS } from '@/lib/automations/triggers'

interface ConditionRowProps {
  condition: ConditionData
  triggerType: TriggerType
  isFirst: boolean
  onChange: (condition: ConditionData) => void
  onRemove: () => void
  /** Callback pour modifier le logic_operator de la condition PRECEDENTE */
  onPreviousLogicChange?: (logicOperator: LogicOperator) => void
  /** Valeur du logic_operator de la condition precedente a afficher dans le select */
  previousLogicOperator?: LogicOperator
}

/**
 * Convertit une valeur string vers le type attendu (number, boolean, ou string)
 * basee sur le contenu de la valeur
 */
function parseTypedValue(value: string): string | number | boolean {
  // Trim pour eviter les espaces
  const trimmed = value.trim()

  // Boolean detection
  if (trimmed.toLowerCase() === 'true') return true
  if (trimmed.toLowerCase() === 'false') return false

  // Number detection (entier ou decimal)
  if (trimmed !== '' && !isNaN(Number(trimmed)) && isFinite(Number(trimmed))) {
    return Number(trimmed)
  }

  // Par defaut, retourner la string originale
  return value
}

const operatorOptions: ConditionOperator[] = [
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
]

const logicOptions: LogicOperator[] = ['AND', 'OR']

export function ConditionRow({
  condition,
  triggerType,
  isFirst,
  onChange,
  onRemove,
  onPreviousLogicChange,
  previousLogicOperator,
}: ConditionRowProps) {
  const triggerDefinition = TRIGGER_DEFINITIONS[triggerType]
  const availableFields = triggerDefinition?.availableFields || []
  const operatorDefinition = OPERATOR_DEFINITIONS[condition.operator]
  const needsValue = operatorDefinition?.needsValue ?? true

  // Draft value pour permettre la saisie de decimaux (ex: "1." -> "1.5")
  const [draftValue, setDraftValue] = useState<string>(String(condition.value ?? ''))

  // Sync draftValue quand condition.value change de l'exterieur
  useEffect(() => {
    setDraftValue(String(condition.value ?? ''))
  }, [condition.value])

  const handleFieldChange = (key: keyof ConditionData, value: unknown) => {
    onChange({
      ...condition,
      [key]: value,
    })
  }

  const handleValueBlur = () => {
    // Convertir la valeur en type correct (number, boolean, ou string) sur blur
    const typedValue = parseTypedValue(draftValue)
    handleFieldChange('value', typedValue)
  }

  return (
    <div className="flex items-start gap-3 group">
      {/* Logic Operator - affiche et modifie la condition PRECEDENTE */}
      <div className="flex-shrink-0 w-16">
        {!isFirst ? (
          <select
            value={previousLogicOperator ?? 'AND'}
            onChange={(e) => {
              const newLogicOp = e.target.value as LogicOperator
              // Modifier la condition precedente via callback
              if (onPreviousLogicChange) {
                onPreviousLogicChange(newLogicOp)
              }
            }}
            className="w-full px-2 py-2 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-xs font-medium text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition-all"
          >
            {logicOptions.map((op) => (
              <option key={op} value={op}>
                {op === 'AND' ? 'ET' : 'OU'}
              </option>
            ))}
          </select>
        ) : (
          <div className="w-full h-9 flex items-center justify-center">
            <span className="text-xs font-medium text-[#9BA0A6] dark:text-[#8B949E]">SI</span>
          </div>
        )}
      </div>

      {/* Field Path */}
      <div className="flex-1 min-w-0">
        <select
          value={condition.field_path}
          onChange={(e) => handleFieldChange('field_path', e.target.value)}
          className="w-full px-3 py-2 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition-all"
        >
          <option value="">Champ</option>
          {availableFields.map((field) => (
            <option key={field} value={field}>
              {field}
            </option>
          ))}
        </select>
      </div>

      {/* Operator */}
      <div className="flex-shrink-0 w-40">
        <select
          value={condition.operator}
          onChange={(e) => handleFieldChange('operator', e.target.value as ConditionOperator)}
          className="w-full px-3 py-2 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition-all"
        >
          {operatorOptions.map((op) => (
            <option key={op} value={op}>
              {OPERATOR_DEFINITIONS[op].label}
            </option>
          ))}
        </select>
      </div>

      {/* Value - converti automatiquement en number/boolean si applicable (sur blur) */}
      <div className="flex-1 min-w-0">
        {needsValue ? (
          <input
            type="text"
            value={draftValue}
            onChange={(e) => {
              // Garder le texte brut pendant la saisie pour permettre "1." -> "1.5"
              setDraftValue(e.target.value)
            }}
            onBlur={handleValueBlur}
            placeholder="Valeur"
            className="w-full px-3 py-2 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder-[#9BA0A6] dark:placeholder-[#8B949E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition-all"
          />
        ) : (
          <div className="h-9" />
        )}
      </div>

      {/* Remove Button */}
      <button
        onClick={onRemove}
        className="flex-shrink-0 p-2 rounded-[10px] opacity-0 group-hover:opacity-100 hover:bg-[#FDE8E5] transition-all"
        aria-label="Supprimer la condition"
      >
        <Trash2 className="w-4 h-4 text-[#B42318]" />
      </button>
    </div>
  )
}
