'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useTransition } from 'react'
import { Loader2 } from 'lucide-react'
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
 const [isPending, startTransition] = useTransition()

 const handleRangeChange = useCallback(
  (range: DateRangePreset) => {
   const params = new URLSearchParams(searchParams.toString())
   params.set('range', range)
   startTransition(() => {
    router.push(`?${params.toString()}`)
   })
  },
  [router, searchParams]
 )

 return (
  <div className="flex flex-wrap items-center gap-2">
   {isPending && (
    <Loader2 className="w-4 h-4 animate-spin text-[#7C3AED]" aria-label="Chargement..." />
   )}
   {PRESETS.map((preset) => {
    const isSelected = currentRange === preset.value

    return (
     <button
      key={preset.value}
      type="button"
      aria-pressed={isSelected}
      disabled={isPending}
      onClick={() => handleRangeChange(preset.value)}
      className={`
       px-3 py-1.5 rounded-[10px] text-sm font-medium transition-all
       ${isPending ? 'opacity-50 cursor-wait' : ''}
       ${isSelected
        ? 'bg-[#17191F] dark:bg-[#E6EDF3] text-white dark:text-[#0D0F14] shadow-sm'
        : 'bg-white/60 dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-white/80 dark:hover:bg-[#30363D] border border-[#E2E4E6] dark:border-[#30363D]'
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
