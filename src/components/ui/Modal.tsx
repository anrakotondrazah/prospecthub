'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/utils/cn'

interface ModalProps {
 isOpen: boolean
 onClose: () => void
 title?: string
 children: ReactNode
 size?: 'sm' | 'md' | 'lg' | 'xl'
}

const sizeClasses = {
 sm: 'max-w-md',
 md: 'max-w-lg',
 lg: 'max-w-2xl',
 xl: 'max-w-4xl',
}

export function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
 const modalRef = useRef<HTMLDivElement>(null)

 useEffect(() => {
  if (!isOpen) return

  const handleEscape = (e: KeyboardEvent) => {
   if (e.key === 'Escape') onClose()
  }

  const handleClickOutside = (e: MouseEvent) => {
   if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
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

 return createPortal(
  <div
   className={cn(
    'fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm',
    'animate-in fade-in duration-200'
   )}
   role="dialog"
   aria-modal="true"
   aria-labelledby={title ? 'modal-title' : undefined}
  >
   <div
    ref={modalRef}
    className={cn(
     'relative w-full bg-white dark:bg-[#0D0F14] rounded-[14px] shadow-lg',
     'animate-in zoom-in-95 duration-200',
     sizeClasses[size]
    )}
   >
    {/* Header */}
    {title && (
     <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
      <h2 id="modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
       {title}
      </h2>
      <button
       onClick={onClose}
       className="p-2 text-[#4E525A] hover:bg-black/[0.04] dark:hover:bg-white/[0.04] rounded-[10px] transition-colors"
       aria-label="Fermer le modal"
      >
       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
       </svg>
      </button>
     </div>
    )}

    {/* Content */}
    <div className="px-6 py-4 max-h-[calc(100vh-200px)] overflow-y-auto">
     {children}
    </div>
   </div>
  </div>,
  document.body
 )
}
