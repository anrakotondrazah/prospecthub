'use client'

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/utils/cn'

type ToastType = 'success' | 'error' | 'warning' | 'info'

interface Toast {
 id: string
 message: string
 type: ToastType
 duration?: number
}

interface ToastContextValue {
 showToast: (message: string, type: ToastType, duration?: number) => void
 hideToast: (id: string) => void
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined)

export function useToast() {
 const context = useContext(ToastContext)
 if (!context) {
  throw new Error('useToast must be used within ToastProvider')
 }
 return context
}

interface ToastProviderProps {
 children: ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
 const [toasts, setToasts] = useState<Toast[]>([])

 const showToast = useCallback((message: string, type: ToastType, duration = 5000) => {
  const id = `toast-${Date.now()}-${Math.random()}`
  const toast: Toast = { id, message, type, duration }

  setToasts((prev) => [...prev, toast])

  if (duration > 0) {
   setTimeout(() => {
    hideToast(id)
   }, duration)
  }
 }, [])

 const hideToast = useCallback((id: string) => {
  setToasts((prev) => prev.filter((toast) => toast.id !== id))
 }, [])

 return (
  <ToastContext.Provider value={{ showToast, hideToast }}>
   {children}
   {typeof window !== 'undefined' &&
    createPortal(<ToastContainer toasts={toasts} onClose={hideToast} />, document.body)}
  </ToastContext.Provider>
 )
}

interface ToastContainerProps {
 toasts: Toast[]
 onClose: (id: string) => void
}

function ToastContainer({ toasts, onClose }: ToastContainerProps) {
 if (toasts.length === 0) return null

 return (
  <div
   className="fixed top-4 right-4 z-[var(--z-toast)] flex flex-col gap-2 max-w-md w-full pointer-events-none"
   role="region"
   aria-label="Notifications"
  >
   {toasts.map((toast) => (
    <ToastItem key={toast.id} toast={toast} onClose={() => onClose(toast.id)} />
   ))}
  </div>
 )
}

interface ToastItemProps {
 toast: Toast
 onClose: () => void
}

const toastStyles = {
 success: {
  bg: 'bg-[var(--color-success)]',
  icon: (
   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
   </svg>
  ),
 },
 error: {
  bg: 'bg-[var(--color-error)]',
  icon: (
   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
   </svg>
  ),
 },
 warning: {
  bg: 'bg-[#F59E0B]',
  icon: (
   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
   </svg>
  ),
 },
 info: {
  bg: 'bg-[var(--color-primary)]',
  icon: (
   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
   </svg>
  ),
 },
}

function ToastItem({ toast, onClose }: ToastItemProps) {
 const style = toastStyles[toast.type]

 return (
  <div
   className={cn(
    'flex items-start gap-3 p-4 rounded-[14px] shadow-lg text-white pointer-events-auto',
    'animate-in slide-in-from-right-full duration-300',
    style.bg
   )}
   role="status"
   aria-live="polite"
  >
   <div className="flex-shrink-0 mt-0.5">{style.icon}</div>
   <p className="flex-1 text-sm font-medium">{toast.message}</p>
   <button
    onClick={onClose}
    className="flex-shrink-0 p-1 hover:bg-white/10 rounded-[10px] transition-colors"
    aria-label="Fermer la notification"
   >
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
   </button>
  </div>
 )
}
