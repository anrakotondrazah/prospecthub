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
        className="w-full h-full overflow-visible"
        aria-label="urcrm logo"
      >
        {/* Grand cercle (our/plateforme) */}
        <circle
          cx="104"
          cy="128"
          r="88"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
        />
        {/* Petit cercle (your/toi) - animation ellipse orbitale */}
        <circle
          cx="192"
          cy="128"
          r="52"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          className={animated ? 'animate-urcrm-ellipse' : ''}
        />
      </svg>
    </div>
  )
}

interface LogoTextProps {
  className?: string
  forceDark?: boolean
}

export function LogoText({ className, forceDark = false }: LogoTextProps) {
  return (
    <span className={cn('text-lg font-semibold tracking-tight', className)}>
      <span className="text-[#7C3AED]">ur</span>
      <span className={forceDark ? 'text-[#0D0F14]' : 'text-foreground dark:text-white'}>crm</span>
    </span>
  )
}

const logoContainerSizes = {
  sm: 'w-8 h-8',
  md: 'w-9 h-9',
  lg: 'w-10 h-10',
}

const logoIconSizes: Record<'sm' | 'md' | 'lg', 'sm' | 'md' | 'lg'> = {
  sm: 'sm',
  md: 'sm',
  lg: 'md',
}

export function LogoWithText({
  size = 'md',
  animated = false,
  className,
  showTagline = false,
}: Omit<LogoProps, 'color'> & { className?: string; showTagline?: boolean }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className={cn(logoContainerSizes[size], 'bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#7C3AED]/20 group-hover:shadow-xl group-hover:shadow-[#7C3AED]/30 transition-all duration-300')}>
        <Logo size={logoIconSizes[size]} color="white" animated={animated} />
      </div>
      <div className="flex flex-col">
        <LogoText />
        {showTagline && (
          <span className="text-[10px] text-[#6B7280] dark:text-[#8B949E] tracking-wide">
            Our CRM is Your CRM.
          </span>
        )}
      </div>
    </div>
  )
}
