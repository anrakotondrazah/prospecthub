'use client'

import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import { Zap, CheckCircle, XCircle, Clock } from 'lucide-react'
import type { AutomationStats as AutomationStatsType } from '@/lib/automations/types'

interface AutomationStatsProps {
  stats: AutomationStatsType
  lastTriggeredAt: string | null
}

export function AutomationStats({ stats, lastTriggeredAt }: AutomationStatsProps) {
  const successRate =
    stats.triggered > 0 ? Math.round((stats.completed / stats.triggered) * 100) : 0

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
        Statistiques
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Triggered */}
        <div className="p-4 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[14px]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[14px] bg-[#7C3AED]/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                {stats.triggered}
              </p>
              <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Declenchees</p>
            </div>
          </div>
        </div>

        {/* Completed */}
        <div className="p-4 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[14px]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[14px] bg-[#147A3A]/10 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-[#147A3A]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                {stats.completed}
              </p>
              <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Terminees</p>
            </div>
          </div>
        </div>

        {/* Failed */}
        <div className="p-4 bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[14px]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[14px] bg-[#B42318]/10 flex items-center justify-center">
              <XCircle className="w-5 h-5 text-[#B42318]" />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                {stats.failed}
              </p>
              <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Echecs</p>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="flex flex-wrap items-center gap-6 text-sm text-[#4E525A] dark:text-[#8B949E]">
        {/* Success Rate */}
        <div className="flex items-center gap-2">
          <div
            className={`w-2.5 h-2.5 rounded-full ${
              successRate >= 80
                ? 'bg-[#147A3A]'
                : successRate >= 50
                  ? 'bg-[#E65100]'
                  : 'bg-[#B42318]'
            }`}
          />
          <span>
            Taux de succes: <strong className="text-[#0D0F14] dark:text-[#E6EDF3]">{successRate}%</strong>
          </span>
        </div>

        {/* Last Triggered */}
        {lastTriggeredAt && (
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>
              Dernier declenchement:{' '}
              <strong className="text-[#0D0F14] dark:text-[#E6EDF3]">
                {format(new Date(lastTriggeredAt), "d MMM yyyy 'a' HH:mm", { locale: fr })}
              </strong>
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
