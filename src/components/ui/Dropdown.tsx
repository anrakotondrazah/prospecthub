'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils/cn'

interface DropdownProps {
 trigger: ReactNode
 children: ReactNode
 align?: 'left' | 'right'
 className?: string
}

export function Dropdown({ trigger, children, align = 'left', className }: DropdownProps) {
 const [isOpen, setIsOpen] = useState(false)
 const dropdownRef = useRef<HTMLDivElement>(null)

 useEffect(() => {
  if (!isOpen) return

  const handleClickOutside = (e: MouseEvent) => {
   if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
    setIsOpen(false)
   }
  }

  const handleEscape = (e: KeyboardEvent) => {
   if (e.key === 'Escape') setIsOpen(false)
  }

  document.addEventListener('mousedown', handleClickOutside)
  document.addEventListener('keydown', handleEscape)

  return () => {
   document.removeEventListener('mousedown', handleClickOutside)
   document.removeEventListener('keydown', handleEscape)
  }
 }, [isOpen])

 return (
  <div ref={dropdownRef} className="relative inline-block">
   {/* Trigger */}
   <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
    {trigger}
   </div>

   {/* Dropdown Menu */}
   {isOpen && (
    <div
     className={cn(
      'absolute z-[var(--z-dropdown)] mt-2 min-w-[12rem] bg-white dark:bg-[#0D0F14]',
      'rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D]',
      'shadow-lg overflow-hidden',
      'animate-in fade-in-0 zoom-in-95 duration-100',
      align === 'right' ? 'right-0' : 'left-0',
      className
     )}
     role="menu"
     aria-orientation="vertical"
    >
     {children}
    </div>
   )}
  </div>
 )
}

interface DropdownItemProps {
 onClick?: () => void
 disabled?: boolean
 destructive?: boolean
 children: ReactNode
 className?: string
}

export function DropdownItem({ onClick, disabled, destructive, children, className }: DropdownItemProps) {
 const handleClick = () => {
  if (!disabled && onClick) {
   onClick()
  }
 }

 return (
  <button
   onClick={handleClick}
   disabled={disabled}
   className={cn(
    'w-full px-4 py-2.5 text-left text-sm transition-colors',
    'text-[#0D0F14] dark:text-[#E6EDF3]',
    'hover:bg-black/[0.04] dark:hover:bg-white/[0.04]',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    destructive && 'text-[#B42318] hover:bg-[#B42318]/5',
    className
   )}
   role="menuitem"
  >
   {children}
  </button>
 )
}

interface DropdownSeparatorProps {
 className?: string
}

export function DropdownSeparator({ className }: DropdownSeparatorProps) {
 return (
  <div
   className={cn('my-1 h-px bg-[#E2E4E6] dark:bg-[#30363D]', className)}
   role="separator"
  />
 )
}
