'use client'

// TODO: Scoper STORAGE_KEY par userId pour isolation multi-comptes

import { useState } from 'react'

const STORAGE_KEY = 'prospecthub_calendar_settings'

interface CalendarSettingsForm {
  googleConnected: boolean
  defaultCalendar: string
  syncOptions: {
    createEventsFromDeals: boolean
    bidirectionalSync: boolean
  }
}

const defaultSettings: CalendarSettingsForm = {
  googleConnected: false,
  defaultCalendar: '1',
  syncOptions: {
    createEventsFromDeals: true,
    bidirectionalSync: false,
  },
}
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  RefreshCw,
  Settings2,
  Unlink,
} from 'lucide-react'

interface CalendarEvent {
  id: string
  title: string
  date: string
  time: string
  type: 'deal' | 'task' | 'meeting'
}

interface ConnectedCalendar {
  id: string
  name: string
  email: string
  primary: boolean
}

const mockCalendars: ConnectedCalendar[] = [
  { id: '1', name: 'Calendrier principal', email: 'user@company.com', primary: true },
  { id: '2', name: 'Travail', email: 'user@company.com', primary: false },
]

const mockEvents: CalendarEvent[] = [
  { id: '1', title: 'Appel decouverte - Client A', date: '2026-11-30', time: '10:00', type: 'deal' },
  { id: '2', title: 'Demo produit', date: '2026-11-30', time: '14:30', type: 'meeting' },
  { id: '3', title: 'Relance prospect B', date: '2026-12-01', time: '09:00', type: 'task' },
  { id: '4', title: 'Reunion hebdo equipe', date: '2026-12-02', time: '11:00', type: 'meeting' },
]

export default function CalendarIntegrationPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Settings state with lazy initialization from localStorage
  const [settings, setSettings] = useState<CalendarSettingsForm>(() => {
    if (typeof window === 'undefined') return defaultSettings
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        if (data && typeof data === 'object') {
          return { ...defaultSettings, ...data }
        }
      }
    } catch (err) {
      console.error('Failed to load settings:', err)
    }
    return defaultSettings
  })

  // Destructure for easier access
  const { googleConnected, defaultCalendar, syncOptions } = settings

  const updateSetting = <K extends keyof CalendarSettingsForm>(key: K, value: CalendarSettingsForm[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
      setSaveMessage({ type: 'success', text: 'Preferences enregistrees (non appliquees au moteur)' })
    } catch (err) {
      console.error('Failed to save settings:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de sauvegarde' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  const handleGoogleConnect = () => {
    // Simulate OAuth flow
    updateSetting('googleConnected', true)
  }

  const handleGoogleDisconnect = () => {
    updateSetting('googleConnected', false)
  }

  const getEventTypeColor = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'deal':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
      case 'task':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
      case 'meeting':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
    }
  }

  const getEventTypeLabel = (type: CalendarEvent['type']) => {
    switch (type) {
      case 'deal':
        return 'Deal'
      case 'task':
        return 'Tache'
      case 'meeting':
        return 'Reunion'
    }
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })
  }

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
              <div className="w-12 h-12 rounded-xl bg-white border border-[#E2E4E6] dark:border-[#30363D] flex items-center justify-center">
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
                {googleConnected ? (
                  <span className="inline-flex items-center gap-1.5 mt-2 px-2 py-1 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-md">
                    <CheckCircle2 className="w-3 h-3" />
                    Connecte
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 mt-2 px-2 py-1 text-xs font-medium bg-[#F5F6F8] text-[#4E525A] dark:bg-[#0D1117] dark:text-[#8B949E] rounded-md">
                    Non configure
                  </span>
                )}
              </div>
            </div>

            {googleConnected ? (
              <button
                onClick={handleGoogleDisconnect}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/50 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <Unlink className="w-4 h-4" />
                Deconnecter
              </button>
            ) : (
              <button
                onClick={handleGoogleConnect}
                className="px-4 py-2 text-sm font-medium text-white bg-[#0066FF] rounded-xl hover:bg-[#0052CC] transition-colors"
              >
                Connecter
              </button>
            )}
          </div>

          {/* Connected Calendars */}
          {googleConnected && (
            <div className="mt-6 pt-6 border-t border-[#E2E4E6] dark:border-[#30363D]">
              <h4 className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-3">
                Calendriers synchronises
              </h4>
              <div className="space-y-2">
                {mockCalendars.map((cal) => (
                  <div
                    key={cal.id}
                    className="flex items-center justify-between p-3 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
                      <div>
                        <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                          {cal.name}
                        </p>
                        <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">{cal.email}</p>
                      </div>
                    </div>
                    {cal.primary && (
                      <span className="px-2 py-1 text-xs font-medium bg-[#0066FF]/10 text-[#0066FF] dark:bg-[#58A6FF]/10 dark:text-[#58A6FF] rounded">
                        Principal
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Outlook Calendar */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#0078D4] flex items-center justify-center">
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
                <span className="inline-flex items-center gap-1.5 mt-2 px-2 py-1 text-xs font-medium bg-[#F5F6F8] text-[#9BA0A6] dark:bg-[#0D1117] dark:text-[#8B949E] rounded-md">
                  <Clock className="w-3 h-3" />
                  Bientot disponible
                </span>
              </div>
            </div>

            <button
              disabled
              className="px-4 py-2 text-sm font-medium text-[#9BA0A6] border border-[#E2E4E6] dark:border-[#30363D] rounded-xl cursor-not-allowed"
            >
              Connecter
            </button>
          </div>
        </div>

        {/* Sync Options */}
        {googleConnected && (
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Settings2 className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Options de synchronisation
                </h2>
              </div>
              <div className="flex items-center gap-3">
                {saveMessage && (
                  <span className={`text-sm ${saveMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                    {saveMessage.text}
                  </span>
                )}
                <SaveButton onClick={handleSave} disabled={isSaving}>
                  {isSaving ? 'Enregistrement...' : 'Enregistrer'}
                </SaveButton>
              </div>
            </div>

            <div className="space-y-4">
              {/* Create events from deals */}
              <label className="flex items-start gap-3 p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-xl cursor-pointer hover:bg-[#EBEEF0] dark:hover:bg-[#161B22] transition-colors">
                <input
                  type="checkbox"
                  checked={syncOptions.createEventsFromDeals}
                  onChange={(e) =>
                    updateSetting('syncOptions', { ...syncOptions, createEventsFromDeals: e.target.checked })
                  }
                  className="mt-0.5 w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#0066FF] focus:ring-[#0066FF]"
                />
                <div>
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    Creer des evenements depuis les deals
                  </p>
                  <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-1">
                    Les rendez-vous ajoutes aux deals seront automatiquement crees dans votre
                    calendrier
                  </p>
                </div>
              </label>

              {/* Bidirectional sync */}
              <label className="flex items-start gap-3 p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-xl cursor-pointer hover:bg-[#EBEEF0] dark:hover:bg-[#161B22] transition-colors">
                <input
                  type="checkbox"
                  checked={syncOptions.bidirectionalSync}
                  onChange={(e) =>
                    updateSetting('syncOptions', { ...syncOptions, bidirectionalSync: e.target.checked })
                  }
                  className="mt-0.5 w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#0066FF] focus:ring-[#0066FF]"
                />
                <div>
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    Synchronisation bidirectionnelle
                  </p>
                  <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-1">
                    Les modifications dans votre calendrier seront refletees dans ProspectHub
                  </p>
                </div>
              </label>

              {/* Default calendar */}
              <div className="p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-xl">
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Calendrier par defaut
                </label>
                <select
                  value={defaultCalendar}
                  onChange={(e) => updateSetting('defaultCalendar', e.target.value)}
                  className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#161B22] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                >
                  {mockCalendars.map((cal) => (
                    <option key={cal.id} value={cal.id}>
                      {cal.name}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-2">
                  Les nouveaux evenements seront crees dans ce calendrier
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming Events Preview */}
        {googleConnected && (
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Evenements a venir
              </h2>
              <button className="inline-flex items-center gap-2 px-3 py-1.5 text-sm text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors">
                <RefreshCw className="w-4 h-4" />
                Actualiser
              </button>
            </div>

            <div className="space-y-3">
              {mockEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center gap-4 p-3 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-lg"
                >
                  <div className="text-center min-w-[60px]">
                    <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                      {formatDate(event.date)}
                    </p>
                    <p className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                      {event.time}
                    </p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate">
                      {event.title}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-medium rounded ${getEventTypeColor(event.type)}`}
                  >
                    {getEventTypeLabel(event.type)}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-[#0066FF] dark:text-[#58A6FF] hover:underline"
            >
              Voir tous les evenements
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
