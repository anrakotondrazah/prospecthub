'use client'

import {
  Pencil,
  Trash2,
  ChevronUp,
  ChevronDown,
  GripVertical,
} from 'lucide-react'
import type { ActionData } from '@/lib/automations/types'
import { ACTION_DEFINITIONS } from '@/lib/automations/actions'

interface ActionCardProps {
  action: ActionData
  index: number
  onEdit: () => void
  onToggle: () => void
  onRemove: () => void
  onMoveUp?: () => void
  onMoveDown?: () => void
}

function getActionSummary(action: ActionData): string {
  const config = action.action_config

  switch (action.action_type) {
    case 'send_email':
      return config.template_id
        ? `Template #${config.template_id}`
        : 'Email a configurer'
    case 'create_task':
      return config.task_title || 'Tache a configurer'
    case 'update_lead':
    case 'update_deal':
      return config.field_updates
        ? `${Object.keys(config.field_updates).length} champ(s)`
        : 'Mise a jour a configurer'
    case 'add_to_sequence':
      return config.sequence_id
        ? `Sequence #${config.sequence_id}`
        : 'Sequence a configurer'
    case 'send_notification':
      return config.notification_title || 'Notification a configurer'
    case 'wait':
      const parts: string[] = []
      if (config.wait_days) parts.push(`${config.wait_days}j`)
      if (config.wait_hours) parts.push(`${config.wait_hours}h`)
      if (config.wait_minutes) parts.push(`${config.wait_minutes}m`)
      return parts.length > 0 ? `Attendre ${parts.join(' ')}` : 'Delai a configurer'
    default:
      return 'Configuration requise'
  }
}

export function ActionCard({
  action,
  index,
  onEdit,
  onToggle,
  onRemove,
  onMoveUp,
  onMoveDown,
}: ActionCardProps) {
  const definition = ACTION_DEFINITIONS[action.action_type]
  const Icon = definition.icon
  const summary = getActionSummary(action)

  return (
    <div
      className={`group flex items-center gap-3 p-3 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[14px] transition-all ${
        action.is_enabled
          ? 'opacity-100'
          : 'opacity-50'
      }`}
    >
      {/* Drag Handle */}
      <div className="flex-shrink-0 cursor-grab text-[#9BA0A6] dark:text-[#8B949E]">
        <GripVertical className="w-4 h-4" />
      </div>

      {/* Index */}
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#7C3AED]/10 flex items-center justify-center">
        <span className="text-xs font-semibold text-[#7C3AED]">{index + 1}</span>
      </div>

      {/* Icon */}
      <div className="flex-shrink-0 w-9 h-9 rounded-[14px] bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
        <Icon className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate">
          {definition.label}
        </p>
        <p className="text-xs text-[#4E525A] dark:text-[#8B949E] truncate">
          {summary}
        </p>
      </div>

      {/* Delay Badge */}
      {action.delay_minutes > 0 && (
        <div className="flex-shrink-0 px-2 py-1 rounded-full bg-[#F5F7F9] dark:bg-[#21262D]">
          <span className="text-[10px] font-medium text-[#4E525A] dark:text-[#8B949E]">
            +{action.delay_minutes >= 60
              ? `${Math.floor(action.delay_minutes / 60)}h`
              : `${action.delay_minutes}m`}
          </span>
        </div>
      )}

      {/* Toggle Switch */}
      <button
        onClick={onToggle}
        className={`flex-shrink-0 w-9 h-5 rounded-full transition-colors ${
          action.is_enabled
            ? 'bg-[#7C3AED]'
            : 'bg-[#E2E4E6] dark:bg-[#30363D]'
        }`}
        aria-label={action.is_enabled ? 'Desactiver' : 'Activer'}
        role="switch"
        aria-checked={action.is_enabled}
      >
        <div
          className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${
            action.is_enabled ? 'translate-x-4.5' : 'translate-x-0.5'
          }`}
          style={{
            transform: action.is_enabled ? 'translateX(18px)' : 'translateX(2px)',
          }}
        />
      </button>

      {/* Actions */}
      <div className="flex-shrink-0 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
        {onMoveUp && (
          <button
            onClick={onMoveUp}
            className="p-1.5 rounded-[10px] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors"
            aria-label="Deplacer vers le haut"
          >
            <ChevronUp className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
          </button>
        )}
        {onMoveDown && (
          <button
            onClick={onMoveDown}
            className="p-1.5 rounded-[10px] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors"
            aria-label="Deplacer vers le bas"
          >
            <ChevronDown className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
          </button>
        )}
        <button
          onClick={onEdit}
          className="p-1.5 rounded-[10px] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors"
          aria-label="Modifier l'action"
        >
          <Pencil className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
        </button>
        <button
          onClick={onRemove}
          className="p-1.5 rounded-[10px] hover:bg-[#FDE8E5] transition-colors"
          aria-label="Supprimer l'action"
        >
          <Trash2 className="w-4 h-4 text-[#B42318]" />
        </button>
      </div>
    </div>
  )
}
