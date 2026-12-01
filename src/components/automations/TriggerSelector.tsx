'use client'

import { Check } from 'lucide-react'
import type { TriggerType } from '@/lib/automations/types'
import { TRIGGER_DEFINITIONS } from '@/lib/automations/triggers'

interface TriggerSelectorProps {
  value: TriggerType
  onChange: (trigger: TriggerType) => void
  disabled?: boolean
}

const triggerTypes: TriggerType[] = [
  'lead_created',
  'lead_updated',
  'deal_created',
  'deal_stage_changed',
  'deal_stale',
  'form_submitted',
  'task_completed',
]

export function TriggerSelector({ value, onChange, disabled }: TriggerSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
        Declencheur
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {triggerTypes.map((triggerType) => {
          const definition = TRIGGER_DEFINITIONS[triggerType]
          const isSelected = value === triggerType
          const Icon = definition.icon

          return (
            <label
              key={triggerType}
              className={`relative flex items-start gap-3 p-4 rounded-[14px] border cursor-pointer transition-all focus-within:ring-2 focus-within:ring-[#7C3AED] ${
                disabled ? 'opacity-50 cursor-not-allowed' : ''
              } ${
                isSelected
                  ? 'border-[#7C3AED] bg-[#7C3AED]/5'
                  : 'border-black/[0.08] dark:border-[#30363D] hover:border-black/[0.16] dark:hover:border-[#484F58]'
              }`}
            >
              <input
                type="radio"
                name="trigger_type"
                value={triggerType}
                checked={isSelected}
                onChange={() => !disabled && onChange(triggerType)}
                disabled={disabled}
                className="sr-only"
              />
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-[14px] flex items-center justify-center transition-colors ${
                  isSelected
                    ? 'bg-[#7C3AED]/10 text-[#7C3AED]'
                    : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#9BA0A6]'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-medium ${
                    isSelected ? 'text-[#7C3AED]' : 'text-[#0D0F14] dark:text-[#E6EDF3]'
                  }`}
                >
                  {definition.label}
                </p>
                <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-0.5 line-clamp-2">
                  {definition.description}
                </p>
              </div>
              {isSelected && (
                <div className="flex-shrink-0">
                  <Check className="w-5 h-5 text-[#7C3AED]" />
                </div>
              )}
            </label>
          )
        })}
      </div>
    </div>
  )
}
