'use client'

import { Zap, Save, X } from 'lucide-react'
import type { AutomationData, TriggerConfig, ConditionData, ActionData } from '@/lib/automations/types'
import { TriggerSelector } from './TriggerSelector'
import { TriggerConfig as TriggerConfigComponent } from './TriggerConfig'
import { TRIGGER_DEFINITIONS } from '@/lib/automations/triggers'
import { ConditionBuilder } from './ConditionBuilder'
import { ActionBuilder } from './ActionBuilder'
import { FillButton } from '@/components/ui/buttons'

interface AutomationBuilderProps {
  automation: AutomationData
  conditions: ConditionData[]
  actions: ActionData[]
  onUpdateAutomation: (updates: Partial<AutomationData>) => void
  onUpdateConditions: (conditions: ConditionData[]) => void
  onUpdateActions: (actions: ActionData[]) => void
  onSave: () => void
  onCancel?: () => void
  isSaving?: boolean
  /** Liste des etapes de pipeline */
  pipelineStages?: Array<{ id: number; name: string }>
  /** Liste des formulaires */
  forms?: Array<{ id: number; name: string }>
  /** Liste des templates email */
  emailTemplates?: Array<{ id: number; name: string }>
  /** Liste des sequences */
  sequences?: Array<{ id: number; name: string }>
  /** Liste des utilisateurs */
  users?: Array<{ id: string; name: string }>
}

const STATUS_OPTIONS: Array<{ value: AutomationData['status']; label: string }> = [
  { value: 'draft', label: 'Brouillon' },
  { value: 'active', label: 'Active' },
  { value: 'paused', label: 'En pause' },
]

export function AutomationBuilder({
  automation,
  conditions,
  actions,
  onUpdateAutomation,
  onUpdateConditions,
  onUpdateActions,
  onSave,
  onCancel,
  isSaving = false,
  pipelineStages = [],
  forms = [],
  emailTemplates = [],
  sequences = [],
  users = [],
}: AutomationBuilderProps) {
  const handleTriggerChange = (triggerType: AutomationData['trigger_type']) => {
    onUpdateAutomation({
      trigger_type: triggerType,
      trigger_config: {}, // Reset config when trigger changes
    })
    // Keep only conditions that are compatible with the new trigger
    const newTriggerDef = TRIGGER_DEFINITIONS[triggerType]
    const compatibleFields = new Set(newTriggerDef.availableFields)
    const validConditions = conditions.filter((c) => compatibleFields.has(c.field_name))
    onUpdateConditions(validConditions)
  }

  const handleTriggerConfigChange = (config: TriggerConfig) => {
    onUpdateAutomation({ trigger_config: config })
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-[#0D1117]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border-b border-black/[0.08] dark:border-[#30363D]">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-[14px] bg-[#7C3AED]/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#7C3AED]" />
              </div>
              <div>
                <input
                  type="text"
                  value={automation.name}
                  onChange={(e) => onUpdateAutomation({ name: e.target.value })}
                  placeholder="Nom de l'automatisation"
                  className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] bg-transparent border-none outline-none focus:ring-0 placeholder-[#9BA0A6] dark:placeholder-[#8B949E]"
                />
                <input
                  type="text"
                  value={automation.description ?? ''}
                  onChange={(e) =>
                    onUpdateAutomation({ description: e.target.value || null })
                  }
                  placeholder="Description (optionnelle)"
                  className="block w-full text-sm text-[#4E525A] dark:text-[#8B949E] bg-transparent border-none outline-none focus:ring-0 placeholder-[#9BA0A6] dark:placeholder-[#8B949E]"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Status Selector */}
              <select
                value={automation.status}
                onChange={(e) =>
                  onUpdateAutomation({ status: e.target.value as AutomationData['status'] })
                }
                className="px-3 py-2 bg-[#F5F7F9] dark:bg-[#21262D] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              {onCancel && (
                <button
                  onClick={onCancel}
                  disabled={isSaving}
                  className="p-2.5 rounded-[10px] text-[#4E525A] dark:text-[#8B949E] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors disabled:opacity-50"
                  aria-label="Annuler"
                >
                  <X className="w-5 h-5" />
                </button>
              )}

              <FillButton onClick={onSave} disabled={isSaving || !automation.name.trim()}>
                {isSaving ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" role="status" aria-label="Enregistrement en cours">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Enregistrement...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Enregistrer
                  </span>
                )}
              </FillButton>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-8 space-y-8">
        {/* Section 1: Trigger */}
        <section className="bg-white dark:bg-[#161B22] rounded-[14px] border border-black/[0.08] dark:border-[#30363D] p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-6 rounded-full bg-[#7C3AED] flex items-center justify-center">
              <span className="text-xs font-bold text-white">1</span>
            </div>
            <h2 className="text-base font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Declencheur
            </h2>
          </div>

          <div className="space-y-6">
            <TriggerSelector
              value={automation.trigger_type}
              onChange={handleTriggerChange}
            />

            <TriggerConfigComponent
              triggerType={automation.trigger_type}
              config={automation.trigger_config}
              onChange={handleTriggerConfigChange}
              pipelineStages={pipelineStages}
              forms={forms}
            />
          </div>
        </section>

        {/* Section 2: Conditions */}
        <section className="bg-white dark:bg-[#161B22] rounded-[14px] border border-black/[0.08] dark:border-[#30363D] p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-6 rounded-full bg-[#7C3AED] flex items-center justify-center">
              <span className="text-xs font-bold text-white">2</span>
            </div>
            <h2 className="text-base font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Conditions (optionnel)
            </h2>
          </div>

          <ConditionBuilder
            conditions={conditions}
            triggerType={automation.trigger_type}
            onChange={onUpdateConditions}
          />
        </section>

        {/* Section 3: Actions */}
        <section className="bg-white dark:bg-[#161B22] rounded-[14px] border border-black/[0.08] dark:border-[#30363D] p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-6 rounded-full bg-[#7C3AED] flex items-center justify-center">
              <span className="text-xs font-bold text-white">3</span>
            </div>
            <h2 className="text-base font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Actions
            </h2>
          </div>

          <ActionBuilder
            actions={actions}
            onChange={onUpdateActions}
            emailTemplates={emailTemplates}
            sequences={sequences}
            users={users}
          />
        </section>
      </div>
    </div>
  )
}
