'use client'

import { cn } from '@/lib/utils/cn'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  animated?: boolean
  color?: 'primary' | 'white' | 'black'
  className?: string
}

const sizeClasses = {
  sm: 'w-6 h-6',
  md: 'w-9 h-9',
  lg: 'w-12 h-12',
}

const colorClasses = {
  primary: 'text-[#7C3AED] dark:text-[#A78BFA]',
  white: 'text-white',
  black: 'text-[#17191F] dark:text-[#E6EDF3]',
}

export function Logo({ size = 'md', animated = false, color = 'primary', className }: LogoProps) {
  return (
    <div className={cn(sizeClasses[size], colorClasses[color], 'relative', className)}>
      <svg
        viewBox="0 0 256 256"
        fill="none"
        className="w-full h-full"
        aria-label="urcrm logo"
      >
        {/* Grand cercle (our/plateforme) */}
        <circle
          cx="104"
          cy="128"
          r="88"
          fill="none"
          stroke="currentColor"
          strokeWidth="28"
        />
        {/* Petit cercle (your/toi) - avec animation optionnelle */}
        <circle
          cx="192"
          cy="128"
          r="52"
          fill="none"
          stroke="currentColor"
          strokeWidth="24"
          className={cn(
            'origin-center',
            animated && 'animate-urcrm-ellipse'
          )}
          style={animated ? { transformOrigin: '192px 128px' } : undefined}
        />
      </svg>
    </div>
  )
}

export function LogoWithText({
  size = 'md',
  animated = false,
  className,
}: Omit<LogoProps, 'color'> & { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="w-9 h-9 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] flex items-center justify-center flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow duration-200">
        <Logo size="sm" color="white" animated={animated} />
      </div>
      <span className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] tracking-tight">
        urcrm
      </span>
    </div>
  )
}
