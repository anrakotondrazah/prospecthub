'use client'

import type { TriggerType, TriggerConfig as TriggerConfigType } from '@/lib/automations/types'
import { TRIGGER_DEFINITIONS, triggerRequiresConfig } from '@/lib/automations/triggers'
import { ModernSelect } from '@/components/ui/modern-select'
import { ModernStepper } from '@/components/ui/modern-stepper'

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
       <ModernSelect
        value={String(config.from_stage_id ?? '')}
        onChange={(v) => handleChange('from_stage_id', v ? Number(v) : undefined)}
        options={[
         { value: '', label: 'Toutes les etapes' },
         ...pipelineStages.map((stage) => ({
          value: String(stage.id),
          label: stage.name,
         })),
        ]}
        placeholder="Toutes les etapes"
        ariaLabel="Etape source"
       />
      </div>
      <div>
       <label className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-2">
        Etape cible *
       </label>
       <ModernSelect
        value={String(config.to_stage_id ?? '')}
        onChange={(v) => handleChange('to_stage_id', v ? Number(v) : undefined)}
        options={[
         { value: '', label: 'Selectionnez une etape' },
         ...pipelineStages.map((stage) => ({
          value: String(stage.id),
          label: stage.name,
         })),
        ]}
        placeholder="Selectionnez une etape"
        ariaLabel="Etape cible"
       />
      </div>
     </>
    )}

    {/* deal_stale: stale_days */}
    {triggerType === 'deal_stale' && (
     <div>
      <label className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-2">
       Nombre de jours d&apos;inactivite *
      </label>
      <ModernStepper
       value={config.stale_days ?? 7}
       onChange={(v) => handleChange('stale_days', v)}
       min={1}
       max={365}
       ariaLabel="Jours d'inactivite"
      />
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
      <ModernSelect
       value={String(config.form_id ?? '')}
       onChange={(v) => handleChange('form_id', v ? Number(v) : undefined)}
       options={[
        { value: '', label: 'Selectionnez un formulaire' },
        ...forms.map((form) => ({
         value: String(form.id),
         label: form.name,
        })),
       ]}
       placeholder="Selectionnez un formulaire"
       ariaLabel="Formulaire"
      />
     </div>
    )}

    {/* lead_updated: field_changed */}
    {triggerType === 'lead_updated' && (
     <div>
      <label className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-2">
       Champ modifie *
      </label>
      <ModernSelect
       value={config.field_changed ?? ''}
       onChange={(v) => handleChange('field_changed', v || undefined)}
       options={[
        { value: '', label: 'Tous les champs' },
        ...(availableFields.length > 0
         ? availableFields.map((field) => ({
           value: field.value,
           label: field.label,
          }))
         : definition.availableFields.map((field) => ({
           value: field,
           label: field,
          }))),
       ]}
       placeholder="Tous les champs"
       ariaLabel="Champ modifie"
      />
      <p className="mt-2 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
       L&apos;automatisation ne se declenchera que si ce champ est modifie.
      </p>
     </div>
    )}
   </div>
  </div>
 )
}
