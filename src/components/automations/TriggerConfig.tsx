'use client'

import type { TriggerType, TriggerConfig as TriggerConfigType } from '@/lib/automations/types'
import { TRIGGER_DEFINITIONS, triggerRequiresConfig } from '@/lib/automations/triggers'

interface TriggerConfigProps {
  triggerType: TriggerType
  config: TriggerConfigType
  onChange: (config: TriggerConfigType) => void
  /** Liste des etapes de pipeline (pour deal_stage_changed) */
  pipelineStages?: Array<{ id: number; name: string }>
  /** Liste des formulaires (pour form_submitted) */
  forms?: Array<{ id: number; name: string }>
  /** Liste des champs disponibles (pour lead_updated) */
  availableFields?: Array<{ value: string; label: string }>
}

export function TriggerConfig({
  triggerType,
  config,
  onChange,
  pipelineStages = [],
  forms = [],
  availableFields = [],
}: TriggerConfigProps) {
  const definition = TRIGGER_DEFINITIONS[triggerType]

  if (!triggerRequiresConfig(triggerType)) {
    return (
      <div className="p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] border border-black/[0.08] dark:border-[#30363D]">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          Aucune configuration requise pour ce declencheur.
        </p>
      </div>
    )
  }

  const handleChange = (key: keyof TriggerConfigType, value: unknown) => {
    onChange({
      ...config,
      [key]: value,
    })
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
        Configuration du declencheur
      </label>

      <div className="p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] border border-black/[0.08] dark:border-[#30363D] space-y-4">
        {/* deal_stage_changed: from_stage, to_stage */}
        {triggerType === 'deal_stage_changed' && (
          <>
            <div>
              <label className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-2">
                Etape source
              </label>
              <select
                value={config.from_stage_id ?? ''}
                onChange={(e) =>
                  handleChange('from_stage_id', e.target.value ? Number(e.target.value) : undefined)
                }
                className="w-full px-3 py-2.5 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition-all"
              >
                <option value="">Toutes les etapes</option>
                {pipelineStages.map((stage) => (
                  <option key={stage.id} value={stage.id}>
                    {stage.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-2">
                Etape cible *
              </label>
              <select
                value={config.to_stage_id ?? ''}
                onChange={(e) =>
                  handleChange('to_stage_id', e.target.value ? Number(e.target.value) : undefined)
                }
                className="w-full px-3 py-2.5 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition-all"
              >
                <option value="">Selectionnez une etape</option>
                {pipelineStages.map((stage) => (
                  <option key={stage.id} value={stage.id}>
                    {stage.name}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {/* deal_stale: stale_days */}
        {triggerType === 'deal_stale' && (
          <div>
            <label className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-2">
              Nombre de jours d&apos;inactivite *
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="1"
                max="365"
                value={config.stale_days ?? 7}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10)
                  // Clamp entre 1 et 365
                  const clamped = Number.isNaN(val) ? 7 : Math.min(365, Math.max(1, val))
                  handleChange('stale_days', clamped)
                }}
                className="w-32 px-3 py-2.5 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition-all"
              />
              <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">jours</span>
            </div>
            <p className="mt-2 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
              L&apos;automatisation se declenchera si le deal n&apos;a pas ete modifie depuis ce nombre de jours.
            </p>
          </div>
        )}

        {/* form_submitted: form_id */}
        {triggerType === 'form_submitted' && (
          <div>
            <label className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-2">
              Formulaire *
            </label>
            <select
              value={config.form_id ?? ''}
              onChange={(e) =>
                handleChange('form_id', e.target.value ? Number(e.target.value) : undefined)
              }
              className="w-full px-3 py-2.5 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition-all"
            >
              <option value="">Selectionnez un formulaire</option>
              {forms.map((form) => (
                <option key={form.id} value={form.id}>
                  {form.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* lead_updated: field_changed */}
        {triggerType === 'lead_updated' && (
          <div>
            <label className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-2">
              Champ modifie *
            </label>
            <select
              value={config.field_changed ?? ''}
              onChange={(e) => handleChange('field_changed', e.target.value || undefined)}
              className="w-full px-3 py-2.5 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition-all"
            >
              <option value="">Tous les champs</option>
              {availableFields.length > 0 ? (
                availableFields.map((field) => (
                  <option key={field.value} value={field.value}>
                    {field.label}
                  </option>
                ))
              ) : (
                definition.availableFields.map((field) => (
                  <option key={field} value={field}>
                    {field}
                  </option>
                ))
              )}
            </select>
            <p className="mt-2 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
              L&apos;automatisation ne se declenchera que si ce champ est modifie.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
