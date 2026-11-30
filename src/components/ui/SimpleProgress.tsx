'use client'

import { cn } from '@/lib/utils/cn'

interface SimpleProgressProps {
  value: number
  variant?: 'default' | 'success' | 'warning' | 'error'
  showPercent?: boolean
  className?: string
}

export function SimpleProgress({
  value,
  variant = 'default',
  showPercent = true,
  className
}: SimpleProgressProps) {
  const clampedValue = Math.min(100, Math.max(0, value))

  return (
    <div className={cn('progress-simple', className)}>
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
