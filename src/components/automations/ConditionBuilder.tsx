'use client'

import { Plus } from 'lucide-react'
import type { ConditionData, TriggerType, LogicOperator } from '@/lib/automations/types'
import { ConditionRow } from './ConditionRow'

interface ConditionBuilderProps {
  conditions: ConditionData[]
  triggerType: TriggerType
  onChange: (conditions: ConditionData[]) => void
}

function createEmptyCondition(displayOrder: number): ConditionData {
  return {
    condition_group: 0,
    field_type: 'lead_field',
    field_name: '',
    field_path: '',
    operator: 'equals',
    value: '',
    logic_operator: 'AND',
    display_order: displayOrder,
  }
}

export function ConditionBuilder({
  conditions,
  triggerType,
  onChange,
}: ConditionBuilderProps) {
  const handleAddCondition = () => {
    const newCondition = createEmptyCondition(conditions.length)
    onChange([...conditions, newCondition])
  }

  const handleUpdateCondition = (index: number, updated: ConditionData) => {
    const newConditions = [...conditions]
    newConditions[index] = updated
    onChange(newConditions)
  }

  const handleRemoveCondition = (index: number) => {
    const newConditions = conditions.filter((_, i) => i !== index)
    // Recalculate display_order
    const reordered = newConditions.map((c, i) => ({ ...c, display_order: i }))
    onChange(reordered)
  }

  /**
   * Modifie le logic_operator de la condition precedente.
   * Le connector AND/OR affiche sur la row N definit comment elle se connecte a N-1.
   */
  const handlePreviousLogicChange = (index: number, logicOperator: LogicOperator) => {
    if (index <= 0) return // Pas de condition precedente pour la premiere
    const newConditions = [...conditions]
    // Le logic_operator est stocke sur la condition courante mais represente
    // la connexion avec la precedente, donc on le met sur l'index courant
    newConditions[index] = { ...newConditions[index], logic_operator: logicOperator }
    onChange(newConditions)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
          Conditions
        </label>
        <span className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
          {conditions.length === 0 ? 'Aucune condition' : `${conditions.length} condition(s)`}
        </span>
      </div>

      <div className="p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] border border-black/[0.08] dark:border-[#30363D]">
        {conditions.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3">
              Aucune condition definie. L&apos;automatisation s&apos;executera a chaque declenchement.
            </p>
            <button
              onClick={handleAddCondition}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#0066FF] hover:bg-[#0066FF]/10 rounded-[10px] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Ajouter une condition
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {conditions.map((condition, index) => (
              <ConditionRow
                key={condition.id ?? `condition-${index}`}
                condition={condition}
                triggerType={triggerType}
                isFirst={index === 0}
                onChange={(updated) => handleUpdateCondition(index, updated)}
                onRemove={() => handleRemoveCondition(index)}
                onPreviousLogicChange={(logicOp) => handlePreviousLogicChange(index, logicOp)}
              />
            ))}

            <button
              onClick={handleAddCondition}
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#0066FF] hover:bg-[#0066FF]/10 rounded-[10px] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Ajouter une condition
            </button>
          </div>
        )}
      </div>

      {conditions.length > 0 && (
        <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
          Les conditions sont evaluees dans l&apos;ordre. Utilisez ET/OU pour combiner plusieurs conditions.
        </p>
      )}
    </div>
  )
}
