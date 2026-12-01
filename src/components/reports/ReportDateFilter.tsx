'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback } from 'react'
import type { DateRangePreset } from './types'

interface ReportDateFilterProps {
  currentRange: DateRangePreset
}

const PRESETS: Array<{ value: DateRangePreset; label: string }> = [
  { value: '7d', label: '7 jours' },
  { value: '30d', label: '30 jours' },
  { value: '90d', label: '90 jours' },
  { value: '365d', label: '1 an' },
  { value: 'ytd', label: 'Cette année' },
]

export function ReportDateFilter({ currentRange }: ReportDateFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleRangeChange = useCallback(
    (range: DateRangePreset) => {
      const params = new URLSearchParams(searchParams.toString())
      params.set('range', range)
      router.push(`?${params.toString()}`)
    },
    [router, searchParams]
  )

  return (
    <div className="flex flex-wrap gap-2">
      {PRESETS.map((preset) => {
        const isSelected = currentRange === preset.value

        return (
          <button
            key={preset.value}
            type="button"
            aria-pressed={isSelected}
            onClick={() => handleRangeChange(preset.value)}
            className={`
              px-3 py-1.5 rounded-[10px] text-sm font-medium transition-all
              ${isSelected
                ? 'bg-[#17191F] text-white shadow-sm'
                : 'bg-white/60 text-[#4E525A] hover:bg-white/80 border border-[#E2E4E6]'
              }
            `}
          >
            {preset.label}
          </button>
        )
      })}
    </div>
  )
}
