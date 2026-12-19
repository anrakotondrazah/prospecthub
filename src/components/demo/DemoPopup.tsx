'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useDemo } from './DemoProvider'

const ACTION_MESSAGES: Record<string, { title: string; description: string }> = {
  download: {
    title: 'Telechargement reserve aux membres',
    description: 'Pour telecharger des fichiers, creez votre compte gratuit ou connectez-vous.',
  },
  export: {
    title: 'Export reserve aux membres',
    description: 'Pour exporter vos donnees, creez votre compte gratuit ou connectez-vous.',
  },
  send: {
    title: 'Envoi reserve aux membres',
    description: 'Pour envoyer des emails, creez votre compte gratuit ou connectez-vous.',
  },
  create: {
    title: 'Creation limitee en mode demo',
    description: 'Pour sauvegarder vos creations, creez votre compte gratuit ou connectez-vous.',
  },
  delete: {
    title: 'Suppression limitee en mode demo',
    description: 'Pour modifier vos donnees de facon permanente, creez votre compte gratuit.',
  },
  import: {
    title: 'Import reserve aux membres',
    description: 'Pour importer vos fichiers, creez votre compte gratuit ou connectez-vous.',
  },
  settings: {
    title: 'Parametres reserves aux membres',
    description: 'Pour configurer votre compte, creez votre compte gratuit ou connectez-vous.',
  },
  default: {
    title: 'Fonctionnalite reservee aux membres',
    description: 'Pour acceder a cette fonctionnalite, creez votre compte gratuit ou connectez-vous.',
  },
}

export function DemoPopup() {
  const router = useRouter()
  const { pendingAction, clearPendingAction } = useDemo()
  const firstButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!pendingAction) return
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') clearPendingAction()
    }
    document.addEventListener('keydown', handleEscape)
    firstButtonRef.current?.focus()
    return () => document.removeEventListener('keydown', handleEscape)
  }, [pendingAction, clearPendingAction])

  if (!pendingAction) return null

  const message = ACTION_MESSAGES[pendingAction] || ACTION_MESSAGES.default

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={clearPendingAction}
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-popup-title"
    >
      <div
        className="bg-white dark:bg-[#161B22] rounded-[14px] p-6 max-w-md w-full mx-4 shadow-xl border border-[#E2E4E6] dark:border-[#30363D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-[#7C3AED]/10 flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <h3 id="demo-popup-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              {message.title}
            </h3>
          </div>
        </div>

        <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-6">
          {message.description}
        </p>

        <div className="flex gap-3">
          <button
            ref={firstButtonRef}
            onClick={() => {
              clearPendingAction()
              router.push('/auth/register')
            }}
            className="flex-1 px-4 py-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-[10px] font-medium transition-colors"
          >
            Creer un compte gratuit
          </button>
          <button
            onClick={() => {
              clearPendingAction()
              router.push('/auth/login')
            }}
            className="flex-1 px-4 py-2.5 border border-[#E2E4E6] dark:border-[#30363D] text-[#0D0F14] dark:text-[#E6EDF3] rounded-[10px] font-medium hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
          >
            Se connecter
          </button>
        </div>

        <button
          onClick={clearPendingAction}
          className="mt-4 w-full text-sm text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
        >
          Continuer la demo
        </button>
      </div>
    </div>
  )
}
