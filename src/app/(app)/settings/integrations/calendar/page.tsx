'use client'

import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { Clock } from 'lucide-react'

export default function CalendarIntegrationPage() {
  return (
    <div>
      <SettingsHeader
        title="Calendriers"
        description="Synchronisez vos calendriers pour gerer vos rendez-vous"
        breadcrumbs={[{ label: 'Integrations', href: '/settings/integrations' }]}
      />

      <div className="space-y-6">
        {/* Google Calendar */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-[14px] bg-white border border-[#E2E4E6] dark:border-[#30363D] flex items-center justify-center">
                <svg className="w-7 h-7" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
                  Google Calendar
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Synchronisez vos reunions et disponibilites
                </p>
                <span className="inline-flex items-center gap-1.5 mt-2 px-2 py-1 text-xs font-medium bg-[#F5F6F8] text-[#9BA0A6] dark:bg-[#0D1117] dark:text-[#8B949E] rounded-full">
                  <Clock className="w-3 h-3" />
                  Fonctionnalite non disponible
                </span>
              </div>
            </div>

            <button
              disabled
              className="px-4 py-2 text-sm font-medium text-[#9BA0A6] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] cursor-not-allowed"
            >
              Connecter
            </button>
          </div>
        </div>

        {/* Outlook Calendar */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-[14px] bg-[#0078D4] flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.5 2.5h-8c-.3 0-.5.2-.5.5v8c0 .3.2.5.5.5h8c.3 0 .5-.2.5-.5V3c0-.3-.2-.5-.5-.5zm-9.5 10h8c.3 0 .5.2.5.5v8c0 .3-.2.5-.5.5h-8c-.3 0-.5-.2-.5-.5v-8c0-.3.2-.5.5-.5zm-10-10h8c.3 0 .5.2.5.5v8c0 .3-.2.5-.5.5h-8c-.3 0-.5-.2-.5-.5V3c0-.3.2-.5.5-.5zm0 10h8c.3 0 .5.2.5.5v8c0 .3-.2.5-.5.5h-8c-.3 0-.5-.2-.5-.5v-8c0-.3.2-.5.5-.5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
                  Outlook / Microsoft 365
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Integrez votre calendrier Microsoft
                </p>
                <span className="inline-flex items-center gap-1.5 mt-2 px-2 py-1 text-xs font-medium bg-[#F5F6F8] text-[#9BA0A6] dark:bg-[#0D1117] dark:text-[#8B949E] rounded-full">
                  <Clock className="w-3 h-3" />
                  Bientot disponible
                </span>
              </div>
            </div>

            <button
              disabled
              className="px-4 py-2 text-sm font-medium text-[#9BA0A6] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] cursor-not-allowed"
            >
              Connecter
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
