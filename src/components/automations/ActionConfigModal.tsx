'use client'

import { useState, useCallback, useEffect } from 'react'
import { X, Plus, Trash2 } from 'lucide-react'
import { AnimatedCheckbox } from '@/components/ui/buttons'
import { ModernSelect } from '@/components/ui/modern-select'
import type { ActionData, ActionType, ActionConfig } from '@/lib/automations/types'
import { ACTION_DEFINITIONS, getAvailableActions, validateActionConfig } from '@/lib/automations/actions'

type FieldUpdate = { field: string; value: string | number | boolean }

function getFieldUpdates(config: ActionConfig): FieldUpdate[] {
 if (!config.field_updates) return []
 if (Array.isArray(config.field_updates)) {
  return config.field_updates as FieldUpdate[]
 }
 return Object.entries(config.field_updates).map(([field, value]) => ({
  field,
  value: typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean'
   ? value
   : String(value ?? ''),
 }))
}

interface ActionConfigModalProps {
 isOpen: boolean
 onClose: () => void
 action: ActionData | null
 onSave: (action: ActionData) => void
 /** Liste des templates email (pour send_email) */
 emailTemplates?: Array<{ id: number; name: string }>
 /** Liste des sequences (pour add_to_sequence) */
 sequences?: Array<{ id: number; name: string }>
 /** Liste des utilisateurs (pour create_task, send_notification) */
 users?: Array<{ id: string; name: string }>
}

function createDefaultAction(actionType: ActionType): ActionData {
 return {
  action_type: actionType,
  action_config: {},
  delay_minutes: 0,
  display_order: 0,
  is_enabled: true,
 }
}

export function ActionConfigModal({
 isOpen,
 onClose,
 action,
 onSave,
 emailTemplates = [],
 sequences = [],
 users = [],
}: ActionConfigModalProps) {
 const [currentAction, setCurrentAction] = useState<ActionData>(
  action ?? createDefaultAction('send_email')
 )
 const [error, setError] = useState<string | null>(null)

 useEffect(() => {
  if (action) {
   setCurrentAction(action)
  } else {
   setCurrentAction(createDefaultAction('send_email'))
  }
  setError(null)
 }, [action, isOpen])

 const handleTypeChange = useCallback((type: ActionType) => {
  setCurrentAction((prev) => ({
   ...prev,
   action_type: type,
   action_config: {},
  }))
 }, [])

 const handleConfigChange = useCallback((key: keyof ActionConfig, value: unknown) => {
  setCurrentAction((prev) => ({
   ...prev,
   action_config: {
    ...prev.action_config,
    [key]: value,
   },
  }))
 }, [])

 const handleDelayChange = useCallback((minutes: number) => {
  setCurrentAction((prev) => ({
   ...prev,
   delay_minutes: minutes,
  }))
 }, [])

 const handleSubmit = useCallback(
  (e: React.FormEvent) => {
   e.preventDefault()
   setError(null)

   // Validation via validateActionConfig (gere tous les types y compris wait)
   const validation = validateActionConfig(currentAction.action_type, currentAction.action_config)
   if (!validation.valid) {
    // Message d'erreur specifique pour l'action wait
    if (currentAction.action_type === 'wait' && validation.missingFields.includes('wait_duration')) {
     setError('Veuillez definir un delai d\'attente (jours, heures ou minutes)')
     return
    }
    // Message generique pour les autres champs manquants
    setError(`Le champ "${validation.missingFields[0]}" est requis`)
    return
   }

   // Validation pour update_lead/update_deal: au moins 1 field_update avec field_name non-vide
   if (currentAction.action_type === 'update_lead' || currentAction.action_type === 'update_deal') {
    const updates = getFieldUpdates(currentAction.action_config)
    const validUpdates = updates.filter((u) => u.field && u.field.trim() !== '')
    if (validUpdates.length === 0) {
     setError('Au moins un champ avec un nom valide est requis')
     return
    }
   }

   onSave(currentAction)
   onClose()
  },
  [currentAction, onSave, onClose]
 )

 if (!isOpen) return null

 const definition = ACTION_DEFINITIONS[currentAction.action_type]
 const isEditing = action !== null

 return (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
   {/* Backdrop */}
   <div
    className="absolute inset-0 bg-black/50 backdrop-blur-sm"
    onClick={onClose}
   />

   {/* Modal */}
   <div
    role="dialog"
    aria-modal="true"
    className="relative w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto bg-white dark:bg-[#161B22] rounded-[14px] shadow-xl border border-black/[0.08] dark:border-[#30363D]"
   >
    {/* Header */}
    <div className="p-6 border-b border-black/[0.06] dark:border-[#30363D]">
     <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
       <div className="w-10 h-10 rounded-[14px] bg-[#7C3AED]/10 flex items-center justify-center">
        <definition.icon className="w-5 h-5 text-[#7C3AED]" />
       </div>
       <div>
        <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
         {isEditing ? 'Modifier l\'action' : 'Ajouter une action'}
        </h2>
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
         {definition.description}
        </p>
       </div>
      </div>
      <button
       onClick={onClose}
       className="p-2 rounded-[10px] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors"
       aria-label="Fermer"
      >
       <X className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
      </button>
     </div>
    </div>

    <form onSubmit={handleSubmit}>
     <div className="p-6 space-y-5">
      {/* Error */}
      {error && (
       <div className="p-3 bg-[#FDE8E5] dark:bg-[#B42318]/10 border border-[#FECACA] dark:border-[#B42318]/30 rounded-[14px]">
        <p className="text-sm text-[#B42318]">{error}</p>
       </div>
      )}

      {/* Action Type (si creation) */}
      {!isEditing && (
       <div>
        <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-3">
         Type d&apos;action *
        </label>
        <div className="grid grid-cols-2 gap-2">
         {getAvailableActions().map((def) => {
          const Icon = def.icon
          const isSelected = currentAction.action_type === def.type

          return (
           <label
            key={def.type}
            className={`flex items-center gap-2.5 p-3 rounded-[14px] border cursor-pointer transition-all ${
             isSelected
              ? 'border-[#7C3AED] bg-[#7C3AED]/5'
              : 'border-black/[0.08] dark:border-[#30363D] hover:border-black/[0.16] dark:hover:border-[#484F58]'
            }`}
           >
            <input
             type="radio"
             name="action_type"
             value={def.type}
             checked={isSelected}
             onChange={() => handleTypeChange(def.type)}
             className="sr-only"
            />
            <Icon
             className={`w-4 h-4 ${
              isSelected ? 'text-[#7C3AED]' : 'text-[#9BA0A6]'
             }`}
            />
            <span
             className={`text-sm font-medium ${
              isSelected
               ? 'text-[#7C3AED]'
               : 'text-[#0D0F14] dark:text-[#E6EDF3]'
             }`}
            >
             {def.label}
            </span>
           </label>
          )
         })}
        </div>
       </div>
      )}

      {/* Configuration selon le type */}
      {currentAction.action_type === 'send_email' && (
       <div className="space-y-4">
        <div>
         <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Template email *
         </label>
         <ModernSelect
          value={String(currentAction.action_config.template_id ?? '')}
          onChange={(val) =>
           handleConfigChange(
            'template_id',
            val ? Number(val) : undefined
           )
          }
          options={[
           { value: '', label: 'Selectionnez un template' },
           ...emailTemplates.map((template) => ({
            value: String(template.id),
            label: template.name,
           })),
          ]}
          placeholder="Selectionnez un template"
         />
        </div>
       </div>
      )}

      {currentAction.action_type === 'create_task' && (
       <div className="space-y-4">
        <div>
         <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Titre de la tache *
         </label>
         <input
          type="text"
          value={currentAction.action_config.task_title ?? ''}
          onChange={(e) => handleConfigChange('task_title', e.target.value)}
          placeholder="Ex: Appeler le prospect"
          className="w-full px-4 py-3 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder-[#9BA0A6] dark:placeholder-[#8B949E] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
         />
        </div>
        <div className="grid grid-cols-2 gap-4">
         <div>
          <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
           Type
          </label>
          <ModernSelect
           value={currentAction.action_config.task_type ?? 'call'}
           onChange={(val) => handleConfigChange('task_type', val)}
           options={[
            { value: 'call', label: 'Appel' },
            { value: 'email', label: 'Email' },
            { value: 'meeting', label: 'Réunion' },
            { value: 'other', label: 'Autre' },
           ]}
          />
         </div>
         <div>
          <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
           Priorité
          </label>
          <ModernSelect
           value={currentAction.action_config.task_priority ?? 'medium'}
           onChange={(val) => handleConfigChange('task_priority', val)}
           options={[
            { value: 'low', label: 'Basse' },
            { value: 'medium', label: 'Moyenne' },
            { value: 'high', label: 'Haute' },
            { value: 'urgent', label: 'Urgente' },
           ]}
          />
         </div>
        </div>
        <div>
         <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Échéance (jours)
         </label>
         <input
          type="number"
          min="0"
          max="365"
          value={currentAction.action_config.due_days ?? 1}
          onChange={(e) => {
           const val = parseInt(e.target.value, 10)
           handleConfigChange('due_days', Number.isNaN(val) ? 1 : val)
          }}
          className="w-32 px-3 py-2.5 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
         />
        </div>
        {users.length > 0 && (
         <div>
          <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
           Assigner a
          </label>
          <ModernSelect
           value={currentAction.action_config.assigned_to ?? ''}
           onChange={(val) =>
            handleConfigChange('assigned_to', val || undefined)
           }
           options={[
            { value: '', label: 'Proprietaire de l\'entite' },
            ...users.map((user) => ({
             value: user.id,
             label: user.name,
            })),
           ]}
           placeholder="Proprietaire de l'entite"
          />
         </div>
        )}
       </div>
      )}

      {currentAction.action_type === 'wait' && (
       <div className="space-y-4">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
         Definissez le delai d&apos;attente avant l&apos;action suivante.
        </p>
        <div className="grid grid-cols-3 gap-3">
         <div>
          <label className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">
           Jours
          </label>
          <input
           type="number"
           min="0"
           max="365"
           value={currentAction.action_config.wait_days ?? 0}
           onChange={(e) =>
            handleConfigChange('wait_days', parseInt(e.target.value, 10) || 0)
           }
           className="w-full px-3 py-2 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
          />
         </div>
         <div>
          <label className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">
           Heures
          </label>
          <input
           type="number"
           min="0"
           max="23"
           value={currentAction.action_config.wait_hours ?? 0}
           onChange={(e) =>
            handleConfigChange('wait_hours', parseInt(e.target.value, 10) || 0)
           }
           className="w-full px-3 py-2 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
          />
         </div>
         <div>
          <label className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">
           Minutes
          </label>
          <input
           type="number"
           min="0"
           max="59"
           value={currentAction.action_config.wait_minutes ?? 0}
           onChange={(e) =>
            handleConfigChange('wait_minutes', parseInt(e.target.value, 10) || 0)
           }
           className="w-full px-3 py-2 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
          />
         </div>
        </div>
       </div>
      )}

      {currentAction.action_type === 'add_to_sequence' && (
       <div>
        <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
         Sequence *
        </label>
        <ModernSelect
         value={String(currentAction.action_config.sequence_id ?? '')}
         onChange={(val) =>
          handleConfigChange(
           'sequence_id',
           val ? Number(val) : undefined
          )
         }
         options={[
          { value: '', label: 'Selectionnez une sequence' },
          ...sequences.map((seq) => ({
           value: String(seq.id),
           label: seq.name,
          })),
         ]}
         placeholder="Selectionnez une sequence"
        />
       </div>
      )}

      {currentAction.action_type === 'send_notification' && (
       <div className="space-y-4">
        <div>
         <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Titre *
         </label>
         <input
          type="text"
          value={currentAction.action_config.notification_title ?? ''}
          onChange={(e) => handleConfigChange('notification_title', e.target.value)}
          placeholder="Ex: Nouveau lead qualifie"
          className="w-full px-4 py-3 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder-[#9BA0A6] dark:placeholder-[#8B949E] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
         />
        </div>
        <div>
         <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Message *
         </label>
         <textarea
          value={currentAction.action_config.notification_message ?? ''}
          onChange={(e) => handleConfigChange('notification_message', e.target.value)}
          placeholder="Contenu de la notification..."
          rows={3}
          className="w-full px-4 py-3 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder-[#9BA0A6] dark:placeholder-[#8B949E] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all resize-none"
         />
        </div>
        <div className="flex items-center gap-3">
         <AnimatedCheckbox
          id="notify_owner"
          checked={currentAction.action_config.notify_owner ?? true}
          onChange={(checked) => handleConfigChange('notify_owner', checked)}
          aria-label="Notifier le proprietaire de l'entite"
         />
         <label
          htmlFor="notify_owner"
          className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] cursor-pointer"
         >
          Notifier le proprietaire de l&apos;entite
         </label>
        </div>
       </div>
      )}

      {currentAction.action_type === 'send_for_signature' && (
       <div className="space-y-4">
        <div className="p-3 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[10px]">
         <p className="text-xs text-[#7C3AED]">
          Envoie automatiquement un document pour signature electronique via OpenSign.
          Disponible sur les plans Pro et Enterprise.
         </p>
        </div>
        <div>
         <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Template de signature *
         </label>
         <ModernSelect
          value={currentAction.action_config.signature_template_id ?? ''}
          onChange={(val) => handleConfigChange('signature_template_id', val || undefined)}
          options={[
           { value: '', label: 'Selectionnez un template' },
           { value: 'default', label: 'Template par defaut' },
          ]}
          placeholder="Selectionnez un template"
         />
         <p className="mt-1 text-xs text-[#9BA0A6]">
          Configurez vos templates dans Paramètres &gt; Integrations &gt; OpenSign
         </p>
        </div>
        <div>
         <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Email du signataire *
         </label>
         <ModernSelect
          value={currentAction.action_config.signer_field ?? 'lead_email'}
          onChange={(val) => handleConfigChange('signer_field', val as 'lead_email' | 'contact_email')}
          options={[
           { value: 'lead_email', label: 'Email du lead' },
           { value: 'contact_email', label: 'Email du contact' },
          ]}
         />
        </div>
        <div>
         <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Message (optionnel)
         </label>
         <textarea
          value={currentAction.action_config.signature_message ?? ''}
          onChange={(e) => handleConfigChange('signature_message', e.target.value)}
          placeholder="Message accompagnant la demande de signature..."
          rows={3}
          className="w-full px-4 py-3 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder-[#9BA0A6] dark:placeholder-[#8B949E] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all resize-none"
         />
        </div>
        <div>
         <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Expiration (jours)
         </label>
         <input
          type="number"
          min="1"
          max="90"
          value={currentAction.action_config.signature_expires_days ?? 7}
          onChange={(e) => {
           const val = parseInt(e.target.value, 10)
           handleConfigChange('signature_expires_days', Number.isNaN(val) ? 7 : val)
          }}
          className="w-32 px-3 py-2.5 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
         />
         <p className="mt-1 text-xs text-[#9BA0A6]">
          Le destinataire aura ce nombre de jours pour signer
         </p>
        </div>
       </div>
      )}

      {(currentAction.action_type === 'update_lead' ||
       currentAction.action_type === 'update_deal') && (
       <div className="space-y-4">
        <div>
         <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Champs a modifier *
         </label>
         <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-3">
          Definissez les champs a mettre a jour sur {currentAction.action_type === 'update_lead' ? 'le lead' : 'le deal'}.
         </p>
        </div>

        {/* Liste des field_updates */}
        <div className="space-y-3">
         {(getFieldUpdates(currentAction.action_config) ?? []).map((update, index) => (
          <div key={index} className="flex items-center gap-3">
           <input
            type="text"
            value={update.field}
            onChange={(e) => {
             const updates = [...(getFieldUpdates(currentAction.action_config) ?? [])]
             updates[index] = { ...updates[index], field: e.target.value }
             handleConfigChange('field_updates', updates)
            }}
            placeholder="Nom du champ (ex: status)"
            className="flex-1 px-3 py-2.5 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder-[#9BA0A6] dark:placeholder-[#8B949E] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
           />
           <input
            type="text"
            value={typeof update.value === 'boolean' ? String(update.value) : update.value}
            onChange={(e) => {
             const updates = [...(getFieldUpdates(currentAction.action_config) ?? [])]
             updates[index] = { ...updates[index], value: e.target.value }
             handleConfigChange('field_updates', updates)
            }}
            placeholder="Nouvelle valeur"
            className="flex-1 px-3 py-2.5 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder-[#9BA0A6] dark:placeholder-[#8B949E] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
           />
           <button
            type="button"
            onClick={() => {
             const updates = [...(getFieldUpdates(currentAction.action_config) ?? [])]
             updates.splice(index, 1)
             handleConfigChange('field_updates', updates)
            }}
            className="p-2 rounded-[10px] hover:bg-[#FDE8E5] transition-colors"
            aria-label="Supprimer ce champ"
           >
            <Trash2 className="w-4 h-4 text-[#B42318]" />
           </button>
          </div>
         ))}
        </div>

        {/* Bouton ajouter un champ */}
        <button
         type="button"
         onClick={() => {
          const updates = [...(getFieldUpdates(currentAction.action_config) ?? [])]
          updates.push({ field: '', value: '' })
          handleConfigChange('field_updates', updates)
         }}
         className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#7C3AED] hover:bg-[#7C3AED]/5 rounded-[10px] transition-colors"
        >
         <Plus className="w-4 h-4" />
         Ajouter un champ
        </button>

        {/* Message si aucun champ */}
        {(!currentAction.action_config.field_updates || (getFieldUpdates(currentAction.action_config)).length === 0) && (
         <div className="p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] border border-dashed border-black/[0.12] dark:border-[#30363D]">
          <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E] text-center">
           Aucun champ configure. Cliquez sur &quot;Ajouter un champ&quot; pour commencer.
          </p>
         </div>
        )}
       </div>
      )}

      {/* Delai avant execution */}
      <div>
       <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
        Delai avant execution (minutes)
       </label>
       <input
        type="number"
        min="0"
        max="10080"
        value={currentAction.delay_minutes}
        onChange={(e) => handleDelayChange(parseInt(e.target.value, 10) || 0)}
        className="w-32 px-3 py-2.5 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED] transition-all"
       />
       <p className="mt-1 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
        0 = execution immediate apres l&apos;action precedente
       </p>
      </div>
     </div>

     {/* Footer */}
     <div className="p-6 border-t border-black/[0.06] dark:border-[#30363D] flex items-center justify-end gap-3">
      <button
       type="button"
       onClick={onClose}
       className="px-4 py-2.5 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
      >
       Annuler
      </button>
      <button
       type="submit"
       className="relative h-[42px] px-6 border-none rounded-[10px] z-[1] font-semibold text-sm shadow-md transition-all duration-[250ms] ease-out overflow-hidden bg-muted text-foreground before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:z-[-1] before:shadow-md before:transition-all before:duration-[250ms] before:ease-out before:bg-foreground hover:before:w-full hover:text-background active:scale-95"
      >
       {isEditing ? 'Enregistrer' : 'Ajouter'}
      </button>
     </div>
    </form>
   </div>
  </div>
 )
}
