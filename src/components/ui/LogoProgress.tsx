'use client'

import { cn } from '@/lib/utils/cn'

interface LogoProgressProps {
  value: number
  label?: string
  className?: string
}

const BIG_CIRCUMFERENCE = 553
const SMALL_CIRCUMFERENCE = 327

export function LogoProgress({ value, label = 'Progress', className }: LogoProgressProps) {
  const clampedValue = Math.min(100, Math.max(0, value))
  const bigOffset = BIG_CIRCUMFERENCE - (clampedValue / 100) * BIG_CIRCUMFERENCE

  return (
    <div
      className={cn('logo-progress fusion-pulse', className)}
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <svg viewBox="0 0 256 256">
        {/* Grand cercle */}
        <g className="big-circle-group">
          <circle className="lp-track" cx="104" cy="128" r="88" strokeWidth="14"/>
          <circle
            className="lp-fill-big"
            cx="104"
            cy="128"
            r="88"
            strokeWidth="14"
            strokeDasharray={BIG_CIRCUMFERENCE}
            strokeDashoffset={bigOffset}
            transform="rotate(-90 104 128)"
          />
        </g>

        {/* Petit cercle - groupe anime ensemble */}
        <g className="small-circle-group">
          <circle className="lp-track" cx="192" cy="128" r="52" strokeWidth="12"/>
          <circle
            className="lp-fill-small"
            cx="192"
            cy="128"
            r="52"
            strokeWidth="12"
            strokeDasharray={SMALL_CIRCUMFERENCE}
            transform="rotate(-90 192 128)"
          />
        </g>
      </svg>
      <div className="percent">{Math.round(clampedValue)}%</div>
    </div>
  )
}
