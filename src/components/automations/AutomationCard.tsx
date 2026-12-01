'use client'

import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import {
  Play,
  Pause,
  Pencil,
  Trash2,
  Zap,
  CheckCircle,
  XCircle,
  Calendar,
} from 'lucide-react'
import type { AutomationData, TriggerType } from '@/lib/automations/types'
import { TRIGGER_DEFINITIONS } from '@/lib/automations/triggers'

interface AutomationCardProps {
  automation: AutomationData
  onEdit?: (automation: AutomationData) => void | Promise<void>
  onToggle?: (automation: AutomationData) => void | Promise<void>
  onDelete?: (automation: AutomationData) => void | Promise<void>
  onViewDetails?: (automation: AutomationData) => void | Promise<void>
}

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; darkBg: string }> = {
  draft: {
    label: 'Brouillon',
    bg: 'bg-[#F5F7F9]',
    text: 'text-[#6B7280]',
    darkBg: 'dark:bg-[#21262D]',
  },
  active: {
    label: 'Active',
    bg: 'bg-[#DCFCE7]',
    text: 'text-[#16A34A]',
    darkBg: 'dark:bg-[#16A34A]/10',
  },
  paused: {
    label: 'En pause',
    bg: 'bg-[#FFF3E0]',
    text: 'text-[#E65100]',
    darkBg: 'dark:bg-[#E65100]/10',
  },
  archived: {
    label: 'Archivee',
    bg: 'bg-[#F3F4F6]',
    text: 'text-[#9CA3AF]',
    darkBg: 'dark:bg-[#374151]/20',
  },
}

function getTriggerLabel(triggerType: TriggerType): string {
  return TRIGGER_DEFINITIONS[triggerType]?.label || triggerType
}

export function AutomationCard({
  automation,
  onEdit,
  onToggle,
  onDelete,
  onViewDetails,
}: AutomationCardProps) {
  const statusConfig = STATUS_CONFIG[automation.status] || STATUS_CONFIG.draft
  const TriggerIcon = TRIGGER_DEFINITIONS[automation.trigger_type]?.icon

  return (
    <div className="group p-4 bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] hover:bg-white dark:hover:bg-[#161B22] hover:shadow-md hover:border-black/[0.12] dark:hover:border-[#30363D] transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          {/* Icon */}
          <div className="flex-shrink-0 w-10 h-10 rounded-[14px] bg-[#7C3AED]/10 flex items-center justify-center">
            <Zap className="w-5 h-5 text-[#7C3AED]" />
          </div>

          {/* Title & Description */}
          <div className="min-w-0">
            <h4 className="font-medium text-sm text-[#0D0F14] dark:text-[#E6EDF3] line-clamp-1">
              {automation.name}
            </h4>
            {automation.description && (
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E] line-clamp-1 mt-0.5">
                {automation.description}
              </p>
            )}
          </div>
        </div>

        {/* Status Badge */}
        <span className={`flex-shrink-0 px-2 py-1 rounded-full text-[10px] font-semibold uppercase ${statusConfig.bg} ${statusConfig.darkBg} ${statusConfig.text}`}>
          {statusConfig.label}
        </span>
      </div>

      {/* Trigger Badge */}
      <div className="mt-3 flex items-center gap-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5F7F9] dark:bg-[#21262D]">
          {TriggerIcon && <TriggerIcon className="w-3.5 h-3.5 text-[#4E525A] dark:text-[#8B949E]" />}
          <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
            {getTriggerLabel(automation.trigger_type)}
          </span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="text-center p-2 rounded-[14px] bg-[#F5F7F9] dark:bg-[#0D1117]">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <Zap className="w-3.5 h-3.5 text-[#7C3AED]" />
          </div>
          <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {automation.stats.triggered}
          </p>
          <p className="text-[10px] text-[#9BA0A6] dark:text-[#8B949E] uppercase">Declenchees</p>
        </div>
        <div className="text-center p-2 rounded-[14px] bg-[#F5F7F9] dark:bg-[#0D1117]">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <CheckCircle className="w-3.5 h-3.5 text-[#147A3A]" />
          </div>
          <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {automation.stats.completed}
          </p>
          <p className="text-[10px] text-[#9BA0A6] dark:text-[#8B949E] uppercase">Terminees</p>
        </div>
        <div className="text-center p-2 rounded-[14px] bg-[#F5F7F9] dark:bg-[#0D1117]">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <XCircle className="w-3.5 h-3.5 text-[#B42318]" />
          </div>
          <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {automation.stats.failed}
          </p>
          <p className="text-[10px] text-[#9BA0A6] dark:text-[#8B949E] uppercase">Echecs</p>
        </div>
      </div>

      {/* Meta Info */}
      <div className="mt-4 flex items-center gap-4 text-xs text-[#4E525A] dark:text-[#8B949E]">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>{format(new Date(automation.created_at), 'd MMM yyyy', { locale: fr })}</span>
        </div>
        {automation.last_triggered_at && (
          <div className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" />
            <span>
              Dernier: {format(new Date(automation.last_triggered_at), 'd MMM HH:mm', { locale: fr })}
            </span>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="mt-4 pt-3 border-t border-black/[0.04] dark:border-[#30363D] flex items-center justify-between">
        <button
          onClick={() => onViewDetails?.(automation)}
          className="text-xs font-medium text-[#7C3AED] hover:text-[#6D28D9] transition-colors"
          aria-label="Voir les details de l'automatisation"
        >
          Voir les details
        </button>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
          {automation.status !== 'archived' && (
            <>
              <button
                onClick={() => onToggle?.(automation)}
                className="p-1.5 rounded-[10px] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors"
                aria-label={automation.status === 'active' ? 'Mettre en pause' : 'Activer'}
              >
                {automation.status === 'active' ? (
                  <Pause className="w-3.5 h-3.5 text-[#E65100]" />
                ) : (
                  <Play className="w-3.5 h-3.5 text-[#16A34A]" />
                )}
              </button>
              {onEdit && (
                <button
                  onClick={() => onEdit(automation)}
                  className="p-1.5 rounded-[10px] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors"
                  aria-label="Modifier l'automatisation"
                >
                  <Pencil className="w-3.5 h-3.5 text-[#4E525A] dark:text-[#8B949E]" />
                </button>
              )}
            </>
          )}
          <button
            onClick={() => onDelete?.(automation)}
            className="p-1.5 rounded-[10px] hover:bg-[#FDE8E5] transition-colors"
            aria-label="Supprimer l'automatisation"
          >
            <Trash2 className="w-3.5 h-3.5 text-[#B42318]" />
          </button>
        </div>
      </div>
    </div>
  )
}
