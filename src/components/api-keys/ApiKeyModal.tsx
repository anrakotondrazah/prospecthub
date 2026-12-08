'use client'

import { useRef, useEffect } from 'react'
import { AnimatedCheckbox } from '@/components/ui/buttons'
import { Copy, CheckCircle2, AlertTriangle } from 'lucide-react'

interface ApiKeyModalProps {
 generatedKey: string | null
 newKeyName: string
 setNewKeyName: (name: string) => void
 newKeyPermissions: string[]
 setNewKeyPermissions: React.Dispatch<React.SetStateAction<string[]>>
 errorMessage: string | null
 onClose: () => void
 onGenerate: () => void
}

export function ApiKeyModal({
 generatedKey,
 newKeyName,
 setNewKeyName,
 newKeyPermissions,
 setNewKeyPermissions,
 errorMessage,
 onClose,
 onGenerate,
}: ApiKeyModalProps) {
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
   aria-labelledby="api-key-modal-title"
  >
   <div
    ref={modalRef}
    className="bg-white dark:bg-[#161B22] rounded-[14px] w-full max-w-md p-6"
    onClick={(e) => e.stopPropagation()}
   >
    {generatedKey ? (
     <>
      <div className="flex items-center gap-3 mb-4">
       <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
        <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" aria-hidden="true" />
       </div>
       <h3 id="api-key-modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
        Cle API generee
       </h3>
      </div>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-[14px] p-3 mb-4" role="alert">
       <div className="flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-amber-700 dark:text-amber-300">
         Copiez cette cle maintenant. Elle ne sera plus affichee.
        </p>
       </div>
      </div>

      <div className="bg-[#F5F6F8] dark:bg-[#0D1117] rounded-[14px] p-3 mb-4">
       <code className="text-sm font-mono text-[#0D0F14] dark:text-[#E6EDF3] break-all">
        {generatedKey}
       </code>
      </div>

      <div className="flex gap-3">
       <button
        onClick={() => {
         navigator.clipboard.writeText(generatedKey)
        }}
        className="flex-1 inline-flex items-center justify-center gap-2 h-10 text-sm font-medium text-[#7C3AED] dark:text-[#58A6FF] border border-[#7C3AED] dark:border-[#58A6FF] rounded-[10px] hover:bg-[#7C3AED]/5 dark:hover:bg-[#58A6FF]/10 transition-colors"
       >
        <Copy className="w-4 h-4" aria-hidden="true" />
        Copier
       </button>
       <button
        onClick={onClose}
        className="flex-1 h-10 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
       >
        Terminer
       </button>
      </div>
     </>
    ) : (
     <>
      <h3 id="api-key-modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
       Generer une cle API
      </h3>

      {errorMessage && (
       <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-[14px] p-3 mb-4" role="alert">
        <div className="flex items-center gap-2">
         <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" aria-hidden="true" />
         <p className="text-sm text-red-700 dark:text-red-300">{errorMessage}</p>
        </div>
       </div>
      )}

      <div className="space-y-4">
       <div>
        <label htmlFor="api-key-name" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
         Nom de la cle
        </label>
        <input
         id="api-key-name"
         type="text"
         value={newKeyName}
         onChange={(e) => setNewKeyName(e.target.value)}
         className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
         placeholder="Ex: Production, Development"
        />
       </div>

       <fieldset>
        <legend className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
         Permissions
        </legend>
        <div className="space-y-2">
         <label className="flex items-center gap-3 cursor-pointer">
          <AnimatedCheckbox
           checked={newKeyPermissions.includes('read')}
           onChange={(checked) => {
            if (checked) {
             setNewKeyPermissions((prev) => [...prev, 'read'])
            } else {
             setNewKeyPermissions((prev) => prev.filter((p) => p !== 'read'))
            }
           }}
          />
          <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
           Lecture (read)
          </span>
         </label>
         <label className="flex items-center gap-3 cursor-pointer">
          <AnimatedCheckbox
           checked={newKeyPermissions.includes('write')}
           onChange={(checked) => {
            if (checked) {
             setNewKeyPermissions((prev) => [...prev, 'write'])
            } else {
             setNewKeyPermissions((prev) => prev.filter((p) => p !== 'write'))
            }
           }}
          />
          <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
           Ecriture (write)
          </span>
         </label>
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
        onClick={onGenerate}
        disabled={!newKeyName}
        className="flex-1 h-10 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
       >
        Generer
       </button>
      </div>
     </>
    )}
   </div>
  </div>
 )
}
