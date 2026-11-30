'use client'

import { cn } from '@/lib/utils/cn'

interface SimpleProgressProps {
  value: number
  variant?: 'default' | 'success' | 'warning' | 'error'
  showPercent?: boolean
  label?: string
  className?: string
}

export function SimpleProgress({
  value,
  variant = 'default',
  showPercent = true,
  label = 'Progress',
  className
}: SimpleProgressProps) {
  const clampedValue = Math.min(100, Math.max(0, value))

  return (
    <div
      className={cn('progress-simple', className)}
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div className="progress-simple-bar">
        <div
          className={cn('progress-simple-fill', variant !== 'default' && variant)}
          style={{ width: `${clampedValue}%` }}
        />
      </div>
      {showPercent && (
        <span className="progress-simple-percent">{Math.round(clampedValue)}%</span>
      )}
    </div>
  )
}
