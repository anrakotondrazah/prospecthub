'use client'

import { useRef, useEffect } from 'react'
import { AnimatedCheckbox } from '@/components/ui/buttons'

interface WebhookModalProps {
 newWebhookUrl: string
 setNewWebhookUrl: (url: string) => void
 newWebhookEvents: string[]
 toggleWebhookEvent: (event: string) => void
 availableEvents: { value: string; label: string }[]
 onClose: () => void
 onAdd: () => void
}

export function WebhookModal({
 newWebhookUrl,
 setNewWebhookUrl,
 newWebhookEvents,
 toggleWebhookEvent,
 availableEvents,
 onClose,
 onAdd,
}: WebhookModalProps) {
 const modalRef = useRef<HTMLDivElement>(null)

 useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
   if (e.key === 'Escape') {
    onClose()
    return
   }
   if (e.key === 'Tab' && modalRef.current) {
    const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
     'button, input, [tabindex]:not([tabindex="-1"])'
    )
    const firstElement = focusableElements[0]
    const lastElement = focusableElements[focusableElements.length - 1]

    if (e.shiftKey && document.activeElement === firstElement) {
     e.preventDefault()
     lastElement?.focus()
    } else if (!e.shiftKey && document.activeElement === lastElement) {
     e.preventDefault()
     firstElement?.focus()
    }
   }
  }

  const firstFocusable = modalRef.current?.querySelector<HTMLElement>('button, input')
  firstFocusable?.focus()

  document.addEventListener('keydown', handleKeyDown)
  return () => document.removeEventListener('keydown', handleKeyDown)
 }, [onClose])

 return (
  <div
   className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
   role="dialog"
   aria-modal="true"
   aria-labelledby="webhook-modal-title"
  >
   <div
    ref={modalRef}
    className="bg-white dark:bg-[#161B22] rounded-[14px] w-full max-w-md p-6 max-h-[90vh] overflow-y-auto"
    onClick={(e) => e.stopPropagation()}
   >
    <h3 id="webhook-modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
     Ajouter un webhook
    </h3>

    <div className="space-y-4">
     <div>
      <label htmlFor="webhook-url" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
       URL du webhook
      </label>
      <input
       id="webhook-url"
       type="url"
       value={newWebhookUrl}
       onChange={(e) => setNewWebhookUrl(e.target.value)}
       className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
       placeholder="https://your-app.com/webhooks"
      />
     </div>

     <fieldset>
      <legend className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
       Events a ecouter
      </legend>
      <div className="max-h-48 overflow-y-auto border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-3 space-y-2">
       {availableEvents.map((event) => (
        <label key={event.value} className="flex items-center gap-3 cursor-pointer">
         <AnimatedCheckbox
          checked={newWebhookEvents.includes(event.value)}
          onChange={() => toggleWebhookEvent(event.value)}
         />
         <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
          {event.label}
         </span>
         <code className="ml-auto text-xs text-[#4E525A] dark:text-[#8B949E]">
          {event.value}
         </code>
        </label>
       ))}
      </div>
     </fieldset>
    </div>

    <div className="flex gap-3 mt-6">
     <button
      onClick={onClose}
      className="flex-1 h-10 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] transition-colors"
     >
      Annuler
     </button>
     <button
      onClick={onAdd}
      disabled={!newWebhookUrl || newWebhookEvents.length === 0}
      className="flex-1 h-10 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
     >
      Ajouter
     </button>
    </div>
   </div>
  </div>
 )
}
