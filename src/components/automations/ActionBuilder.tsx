'use client'

import { useState, useCallback } from 'react'
import { Plus } from 'lucide-react'
import type { ActionData } from '@/lib/automations/types'
import { ActionCard } from './ActionCard'
import { ActionConfigModal } from './ActionConfigModal'

interface ActionBuilderProps {
  actions: ActionData[]
  onChange: (actions: ActionData[]) => void
  /** Liste des templates email */
  emailTemplates?: Array<{ id: number; name: string }>
  /** Liste des sequences */
  sequences?: Array<{ id: number; name: string }>
  /** Liste des utilisateurs */
  users?: Array<{ id: string; name: string }>
}

export function ActionBuilder({
  actions,
  onChange,
  emailTemplates = [],
  sequences = [],
  users = [],
}: ActionBuilderProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingAction, setEditingAction] = useState<ActionData | null>(null)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)

  const handleOpenModal = useCallback((action: ActionData | null = null, index: number | null = null) => {
    setEditingAction(action)
    setEditingIndex(index)
    setIsModalOpen(true)
  }, [])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
    setEditingAction(null)
    setEditingIndex(null)
  }, [])

  const handleSaveAction = useCallback(
    (savedAction: ActionData) => {
      if (editingIndex !== null) {
        // Update existing
        const newActions = [...actions]
        newActions[editingIndex] = {
          ...savedAction,
          display_order: editingIndex,
        }
        onChange(newActions)
      } else {
        // Add new
        const newAction: ActionData = {
          ...savedAction,
          display_order: actions.length,
        }
        onChange([...actions, newAction])
      }
    },
    [actions, editingIndex, onChange]
  )

  const handleToggleAction = useCallback(
    (index: number) => {
      const newActions = [...actions]
      newActions[index] = {
        ...newActions[index],
        is_enabled: !newActions[index].is_enabled,
      }
      onChange(newActions)
    },
    [actions, onChange]
  )

  const handleRemoveAction = useCallback(
    (index: number) => {
      const newActions = actions.filter((_, i) => i !== index)
      // Recalculate display_order
      const reordered = newActions.map((a, i) => ({ ...a, display_order: i }))
      onChange(reordered)
    },
    [actions, onChange]
  )

  const handleMoveUp = useCallback(
    (index: number) => {
      if (index === 0) return
      const newActions = [...actions]
      const temp = newActions[index]
      newActions[index] = { ...newActions[index - 1], display_order: index }
      newActions[index - 1] = { ...temp, display_order: index - 1 }
      onChange(newActions)
    },
    [actions, onChange]
  )

  const handleMoveDown = useCallback(
    (index: number) => {
      if (index === actions.length - 1) return
      const newActions = [...actions]
      const temp = newActions[index]
      newActions[index] = { ...newActions[index + 1], display_order: index }
      newActions[index + 1] = { ...temp, display_order: index + 1 }
      onChange(newActions)
    },
    [actions, onChange]
  )

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
          Actions
        </label>
        <span className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
          {actions.length === 0 ? 'Aucune action' : `${actions.length} action(s)`}
        </span>
      </div>

      <div className="p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] border border-black/[0.08] dark:border-[#30363D]">
        {actions.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3">
              Aucune action definie. Ajoutez des actions pour automatiser vos processus.
            </p>
            <button
              onClick={() => handleOpenModal()}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#7C3AED] hover:bg-[#7C3AED]/10 rounded-[10px] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Ajouter une action
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {actions.map((action, index) => (
              <ActionCard
                key={action.id ?? `action-${index}`}
                action={action}
                index={index}
                onEdit={() => handleOpenModal(action, index)}
                onToggle={() => handleToggleAction(index)}
                onRemove={() => handleRemoveAction(index)}
                onMoveUp={index > 0 ? () => handleMoveUp(index) : undefined}
                onMoveDown={index < actions.length - 1 ? () => handleMoveDown(index) : undefined}
              />
            ))}

            <button
              onClick={() => handleOpenModal()}
              className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#7C3AED] hover:bg-[#7C3AED]/10 rounded-[10px] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Ajouter une action
            </button>
          </div>
        )}
      </div>

      <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
        Les actions sont executees dans l&apos;ordre defini. Vous pouvez ajouter des delais entre les actions.
      </p>

      {/* Modal */}
      <ActionConfigModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        action={editingAction}
        onSave={handleSaveAction}
        emailTemplates={emailTemplates}
        sequences={sequences}
        users={users}
      />
    </div>
  )
}
