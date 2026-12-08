'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils/cn'

interface SelectOption {
 value: string
 label: string
}

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> {
 options: SelectOption[]
 value?: string
 onChange: (value: string) => void
 placeholder?: string
 error?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
 ({ options, value, onChange, placeholder, disabled, error, className, ...props }, ref) => {
  return (
   <div className="relative w-full">
    <select
     ref={ref}
     value={value}
     onChange={(e) => onChange(e.target.value)}
     disabled={disabled}
     className={cn(
      'w-full h-[42px] px-4 pr-10 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D]',
      'bg-white dark:bg-[#0D0F14] text-[#0D0F14] dark:text-[#E6EDF3]',
      'text-sm font-medium appearance-none cursor-pointer',
      'transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:ring-offset-2',
      'hover:border-[#7C3AED]/30',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      error && 'border-[#B42318] focus:ring-[#B42318]',
      className
     )}
     {...props}
    >
     {placeholder && (
      <option value="" disabled>
       {placeholder}
      </option>
     )}
     {options.map((option) => (
      <option key={option.value} value={option.value}>
       {option.label}
      </option>
     ))}
    </select>

    {/* Chevron Icon */}
    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#4E525A]">
     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
     </svg>
    </div>

    {/* Error Message */}
    {error && (
     <p className="mt-1.5 text-sm text-[#B42318]">{error}</p>
    )}
   </div>
  )
 }
)

Select.displayName = 'Select'
