'use client'

import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { CheckCircle, XCircle, Clock, Loader2 } from 'lucide-react'
import type { AutomationLogData, LogStatus } from '@/lib/automations/types'

interface AutomationLogsProps {
  logs: Partial<AutomationLogData>[]
}

const STATUS_CONFIG: Record<LogStatus, { icon: typeof CheckCircle; color: string; bg: string; label: string }> = {
  pending: {
    icon: Clock,
    color: 'text-[#9BA0A6]',
    bg: 'bg-[#F5F7F9] dark:bg-[#21262D]',
    label: 'En attente',
  },
  running: {
    icon: Loader2,
    color: 'text-[#7C3AED]',
    bg: 'bg-[#E3F2FD] dark:bg-[#7C3AED]/10',
    label: 'En cours',
  },
  completed: {
    icon: CheckCircle,
    color: 'text-[#16A34A]',
    bg: 'bg-[#DCFCE7] dark:bg-[#16A34A]/10',
    label: 'Complete',
  },
  failed: {
    icon: XCircle,
    color: 'text-[#B42318]',
    bg: 'bg-[#FDE8E5] dark:bg-[#B42318]/10',
    label: 'Echec',
  },
  skipped: {
    icon: Clock,
    color: 'text-[#E65100]',
    bg: 'bg-[#FFF3E0] dark:bg-[#E65100]/10',
    label: 'Ignore',
  },
}

export function AutomationLogs({ logs }: AutomationLogsProps) {
  if (logs.length === 0) {
    return (
      <div className="text-center py-6">
        <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
          <Clock className="w-6 h-6 text-[#9BA0A6]" />
        </div>
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          Aucune execution enregistree
        </p>
        <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mt-1">
          Les executions apparaitront ici
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {logs.map((log) => {
        const status = log.status || 'pending'
        const config = STATUS_CONFIG[status]
        const StatusIcon = config.icon

        return (
          <div
            key={log.id}
            className="flex items-start gap-3 p-3 rounded-[10px] bg-[#F5F7F9] dark:bg-[#0D1117] hover:bg-[#E5E7EB] dark:hover:bg-[#161B22] transition-colors"
          >
            {/* Status Icon */}
            <div className={`flex-shrink-0 w-8 h-8 rounded-[10px] ${config.bg} flex items-center justify-center`}>
              <StatusIcon className={`w-4 h-4 ${config.color} ${status === 'running' ? 'animate-spin' : ''}`} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs font-medium ${config.color}`}>
                  {config.label}
                </span>
                {log.started_at && (
                  <span className="text-[10px] text-[#9BA0A6] dark:text-[#8B949E]">
                    {format(new Date(log.started_at), 'd MMM HH:mm', { locale: fr })}
                  </span>
                )}
              </div>

              {/* Triggered by */}
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-1 truncate">
                {log.entity_type && log.entity_id ? (
                  <span>
                    {log.entity_type === 'lead' && 'Lead'}
                    {log.entity_type === 'deal' && 'Deal'}
                    {log.entity_type === 'form' && 'Formulaire'}
                    {log.entity_type === 'task' && 'Tache'}
                    {' #'}{log.entity_id}
                  </span>
                ) : (
                  <span>Declenchement automatique</span>
                )}
              </p>

              {/* Error message */}
              {log.error_message && (
                <p className="text-xs text-[#B42318] mt-1 line-clamp-2">
                  {log.error_message}
                </p>
              )}

              {/* Duration */}
              {log.completed_at && log.started_at && (
                <p className="text-[10px] text-[#9BA0A6] dark:text-[#8B949E] mt-1">
                  Duree: {Math.round((new Date(log.completed_at).getTime() - new Date(log.started_at).getTime()) / 1000)}s
                </p>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
