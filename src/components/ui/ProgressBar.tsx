'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils/cn'

const progressBarVariants = cva(
  'relative w-full overflow-hidden rounded-full bg-[#E2E4E6] dark:bg-[#30363D]',
  {
    variants: {
      size: {
        sm: 'h-1',
        md: 'h-2',
        lg: 'h-3',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

const progressFillVariants = cva(
  'h-full rounded-full transition-all duration-300 ease-out',
  {
    variants: {
      variant: {
        default: 'bg-[#0066FF]',
        success: 'bg-[#147A3A]',
        error: 'bg-[#B42318]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface ProgressBarProps
  extends VariantProps<typeof progressBarVariants>,
    VariantProps<typeof progressFillVariants> {
  value: number
  label?: string
  showPercentage?: boolean
  animated?: boolean
  className?: string
}

export function ProgressBar({
  value,
  label,
  showPercentage = false,
  variant,
  size,
  animated = false,
  className,
}: ProgressBarProps) {
  const clampedValue = Math.min(100, Math.max(0, value))

  return (
    <div className={cn('w-full', className)}>
      {(label || showPercentage) && (
        <div className="flex items-center justify-between mb-2">
          {label && (
            <span className="text-sm font-medium text-[#4E525A] dark:text-[#8B949E]">
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
              {Math.round(clampedValue)}%
            </span>
          )}
        </div>
      )}
      <div
        className={cn(progressBarVariants({ size }))}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progress'}
      >
        <div
          className={cn(
            progressFillVariants({ variant }),
            animated && clampedValue < 100 && 'animate-progress-shimmer'
          )}
          style={{ width: `${clampedValue}%` }}
        >
          {animated && clampedValue < 100 && (
            <div className="absolute inset-0 overflow-hidden rounded-full">
              <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
