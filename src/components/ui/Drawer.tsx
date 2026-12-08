'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/utils/cn'

interface DrawerProps {
 isOpen: boolean
 onClose: () => void
 position?: 'left' | 'right'
 title?: string
 children: ReactNode
}

export function Drawer({ isOpen, onClose, position = 'right', title, children }: DrawerProps) {
 const drawerRef = useRef<HTMLDivElement>(null)

 useEffect(() => {
  if (!isOpen) return

  const handleEscape = (e: KeyboardEvent) => {
   if (e.key === 'Escape') onClose()
  }

  const handleClickOutside = (e: MouseEvent) => {
   if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) {
    onClose()
   }
  }

  document.addEventListener('keydown', handleEscape)
  document.addEventListener('mousedown', handleClickOutside)
  document.body.style.overflow = 'hidden'

  return () => {
   document.removeEventListener('keydown', handleEscape)
   document.removeEventListener('mousedown', handleClickOutside)
   document.body.style.overflow = 'unset'
  }
 }, [isOpen, onClose])

 if (!isOpen) return null

 const slideDirection = position === 'left' ? 'slide-in-from-left' : 'slide-in-from-right'
 const positionClass = position === 'left' ? 'left-0' : 'right-0'

 return createPortal(
  <div
   className={cn(
    'fixed inset-0 z-50 bg-black/50 backdrop-blur-sm',
    'animate-in fade-in duration-200'
   )}
   role="dialog"
   aria-modal="true"
   aria-labelledby={title ? 'drawer-title' : undefined}
  >
   <div
    ref={drawerRef}
    className={cn(
     'fixed top-0 bottom-0 w-full max-w-md bg-white dark:bg-[#0D0F14] shadow-lg',
     'animate-in duration-300',
     positionClass,
     slideDirection
    )}
   >
    {/* Header */}
    <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
     {title && (
      <h2 id="drawer-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
       {title}
      </h2>
     )}
     <button
      onClick={onClose}
      className={cn(
       'p-2 text-[#4E525A] hover:bg-black/[0.04] dark:hover:bg-white/[0.04] rounded-[10px] transition-colors',
       !title && 'ml-auto'
      )}
      aria-label="Fermer le drawer"
     >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
     </button>
    </div>

    {/* Content */}
    <div className="px-6 py-4 h-[calc(100vh-73px)] overflow-y-auto">
     {children}
    </div>
   </div>
  </div>,
  document.body
 )
}
