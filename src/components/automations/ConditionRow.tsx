'use client'

import { useState, useEffect } from 'react'
import { Trash2 } from 'lucide-react'
import { ModernSelect } from '@/components/ui/modern-select'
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
 /** Callback pour modifier l’opérateur reliant cette condition à la précédente. */
 onLogicChange?: (logicOperator: LogicOperator) => void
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

 // Preserve incomplete decimal input (e.g., "1.", "1.0", "-.")
 // Don't convert to number while user is still typing
 if (trimmed.endsWith('.') || trimmed === '-' || trimmed === '-.') {
  return value
 }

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
 onLogicChange,
}: ConditionRowProps) {
 const triggerDefinition = TRIGGER_DEFINITIONS[triggerType]
 const availableFields = triggerDefinition?.availableFields || []
 const operatorDefinition = OPERATOR_DEFINITIONS[condition.operator]
 const needsValue = operatorDefinition?.needsValue ?? true

 // Local state for value input to preserve decimal typing (e.g., "1.0", "1.05")
 const [valueDraft, setValueDraft] = useState({
  sourceValue: condition.value,
  text: String(condition.value ?? ''),
 })

 // Sync valueDraft when external value changes (e.g., condition removed and row reused)
 useEffect(() => {
  if (valueDraft.sourceValue !== condition.value) {
   setValueDraft({
    sourceValue: condition.value,
    text: String(condition.value ?? ''),
   })
  }
 }, [condition.value, valueDraft.sourceValue])

 const localValueText = valueDraft.text

 const handleFieldChange = (key: keyof ConditionData, value: unknown) => {
  onChange({
   ...condition,
   [key]: value,
  })
 }

 // Commit parsed value on blur
 const handleValueBlur = () => {
  const typedValue = parseTypedValue(localValueText)
  handleFieldChange('value', typedValue)
 }

 return (
  <div className="flex items-start gap-3 group">
   {/* Opérateur reliant cette condition à la précédente. */}
   <div className="flex-shrink-0 w-[88px]">
    {!isFirst ? (
     <ModernSelect
      value={condition.logic_operator}
      onChange={(val) => {
       const newLogicOp = val as LogicOperator
       if (onLogicChange) {
        onLogicChange(newLogicOp)
       } else {
        handleFieldChange('logic_operator', newLogicOp)
       }
      }}
      ariaLabel="Opérateur logique avec la condition précédente"
      options={logicOptions.map((op) => ({
       value: op,
       label: op === 'AND' ? 'ET' : 'OU',
      }))}
     />
    ) : (
     <div className="w-full h-9 flex items-center justify-center">
      <span className="text-xs font-medium text-[#9BA0A6] dark:text-[#8B949E]">SI</span>
     </div>
    )}
   </div>

   {/* Field Path */}
   <div className="flex-1 min-w-0">
    <ModernSelect
     value={condition.field_path || ''}
     onChange={(val) => handleFieldChange('field_path', val)}
     ariaLabel="Champ de condition"
     options={[
      { value: '', label: 'Champ' },
      ...availableFields.map((field) => ({
       value: field,
       label: field,
      })),
     ]}
     placeholder="Champ"
    />
   </div>

   {/* Operator */}
   <div className="flex-shrink-0 w-40">
    <ModernSelect
     value={condition.operator}
     onChange={(val) => handleFieldChange('operator', val as ConditionOperator)}
     ariaLabel="Opérateur de comparaison"
     options={operatorOptions.map((op) => ({
      value: op,
      label: OPERATOR_DEFINITIONS[op].label,
     }))}
    />
   </div>

   {/* Value - local state preserves typing, commits on blur */}
   <div className="flex-1 min-w-0">
    {needsValue ? (
     <input
      type="text"
      value={localValueText}
      onChange={(e) => setValueDraft({ sourceValue: condition.value, text: e.target.value })}
      onBlur={handleValueBlur}
      aria-label="Valeur de la condition"
      placeholder="Valeur"
      className="w-full px-3 py-2 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder-[#9BA0A6] dark:placeholder-[#8B949E] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
     />
    ) : (
     <div className="h-9" />
    )}
   </div>

   {/* Remove Button */}
   <button
    type="button"
    onClick={onRemove}
    className="flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-[10px] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] hover:bg-[#FDE8E5] transition-all"
    aria-label="Supprimer la condition"
   >
    <Trash2 className="w-4 h-4 text-[#B42318]" />
   </button>
  </div>
 )
}
