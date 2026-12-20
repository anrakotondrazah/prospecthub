'use client'

import Link from 'next/link'
import { useDemo } from '@/components/demo/DemoProvider'

export default function DemoSettingsPage() {
  const { resetData } = useDemo()

  return (
    <div className="p-6 lg:p-8 max-w-3xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Parametres</h1>
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Configuration du compte demo</p>
      </div>

      {/* Demo Info */}
      <div className="bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] p-5 mb-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center flex-shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Mode Demo</h3>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3">
              Vous utilisez ProspectHub en mode demo. Les donnees sont stockees localement dans votre navigateur et ne sont pas synchronisees.
            </p>
            <Link
              href="/auth/register"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
            >
              Creer un compte gratuit
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Profile */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
            <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">Profil</h2>
          </div>
          <div className="p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#4E525A] dark:text-[#8B949E] mb-1">Nom</label>
              <input
                type="text"
                value="Utilisateur Demo"
                disabled
                className="w-full px-3 py-2 bg-[#F5F7F9] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#9BA0A6] cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#4E525A] dark:text-[#8B949E] mb-1">Email</label>
              <input
                type="email"
                value="demo@prospecthub.com"
                disabled
                className="w-full px-3 py-2 bg-[#F5F7F9] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#9BA0A6] cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        {/* Data */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
            <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">Donnees</h2>
          </div>
          <div className="p-5">
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
              Reinitialiser toutes les donnees demo a leur etat initial. Cette action est irreversible.
            </p>
            <button
              onClick={resetData}
              data-demo-safe
              className="px-4 py-2 text-sm font-medium text-[#B42318] border border-[#B42318]/30 rounded-[10px] hover:bg-[#FFEBEE] dark:hover:bg-[#B42318]/10 transition-colors"
            >
              Reinitialiser les donnees
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
            <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">Fonctionnalites non disponibles en demo</h2>
          </div>
          <div className="p-5">
            <ul className="space-y-2 text-sm text-[#4E525A] dark:text-[#8B949E]">
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#9BA0A6]" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                Integration email (Resend, SMTP)
              </li>
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#9BA0A6]" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                Synchronisation calendrier
              </li>
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#9BA0A6]" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                Generation de devis PDF
              </li>
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#9BA0A6]" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                Automations et sequences
              </li>
              <li className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#9BA0A6]" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                API et webhooks
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
