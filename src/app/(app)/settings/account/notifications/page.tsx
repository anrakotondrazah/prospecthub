'use client'

import { useState, useEffect } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'

interface NotificationSettings {
  emailNewLead: boolean
  emailWeeklyReport: boolean
  emailTaskReminder: boolean
  browserNotifications: boolean
}

const defaultSettings: NotificationSettings = {
  emailNewLead: true,
  emailWeeklyReport: true,
  emailTaskReminder: true,
  browserNotifications: false,
}

interface NotificationItem {
  id: keyof NotificationSettings
  title: string
  description: string
  icon: React.ReactNode
}

const notificationItems: NotificationItem[] = [
  {
    id: 'emailNewLead',
    title: 'Nouveaux leads',
    description: 'Recevez un email pour chaque nouveau lead',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    id: 'emailWeeklyReport',
    title: 'Rapport hebdomadaire',
    description: 'Résumé de votre activité chaque lundi',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 3v18h18" />
        <path d="M18 17V9" />
        <path d="M13 17V5" />
        <path d="M8 17v-3" />
      </svg>
    ),
  },
  {
    id: 'emailTaskReminder',
    title: 'Rappels de tâches',
    description: 'Notifications pour les tâches à venir',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    id: 'browserNotifications',
    title: 'Notifications navigateur',
    description: 'Alertes en temps réel dans votre navigateur',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
  },
]

// Convert API snake_case to local camelCase
function fromApiFormat(apiData: {
  email_new_lead?: boolean
  email_weekly_report?: boolean
  email_task_reminder?: boolean
  browser?: boolean
}): NotificationSettings {
  return {
    emailNewLead: apiData.email_new_lead ?? defaultSettings.emailNewLead,
    emailWeeklyReport: apiData.email_weekly_report ?? defaultSettings.emailWeeklyReport,
    emailTaskReminder: apiData.email_task_reminder ?? defaultSettings.emailTaskReminder,
    browserNotifications: apiData.browser ?? defaultSettings.browserNotifications,
  }
}

// Convert local camelCase to API snake_case
function toApiFormat(settings: NotificationSettings): {
  email_new_lead: boolean
  email_weekly_report: boolean
  email_task_reminder: boolean
  browser: boolean
} {
  return {
    email_new_lead: settings.emailNewLead,
    email_weekly_report: settings.emailWeeklyReport,
    email_task_reminder: settings.emailTaskReminder,
    browser: settings.browserNotifications,
  }
}

export default function NotificationsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [settings, setSettings] = useState<NotificationSettings>(defaultSettings)

  // Load notification settings
  useEffect(() => {
    async function loadSettings() {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch('/api/settings/preferences')
        if (response.ok) {
          const data = await response.json()
          if (data.success && data.settings?.notifications) {
            setSettings(fromApiFormat(data.settings.notifications))
          }
        } else {
          setError('Erreur lors du chargement des notifications')
        }
      } catch (err) {
        console.error('Failed to load settings:', err)
        setError('Erreur de connexion')
      } finally {
        setIsLoading(false)
      }
    }
    loadSettings()
  }, [])

  const handleToggle = (key: keyof NotificationSettings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      const response = await fetch('/api/settings/preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          notifications: toApiFormat(settings),
        }),
      })

      const data = await response.json()
      if (data.success) {
        setSaveMessage({ type: 'success', text: 'Notifications enregistrées' })
      } else {
        setSaveMessage({ type: 'error', text: data.message || 'Erreur lors de la sauvegarde' })
      }
    } catch (err) {
      console.error('Save error:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de connexion' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div
          className="animate-spin w-8 h-8 border-2 border-[#0066FF] border-t-transparent rounded-full"
          role="status"
          aria-label="Chargement en cours"
        />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-[#B42318] dark:text-red-400 mb-3">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="h-9 px-4 text-sm font-medium text-[#0066FF] border border-[#0066FF] rounded-[10px] hover:bg-[#0066FF]/10 transition-colors"
        >
          Réessayer
        </button>
      </div>
    )
  }

  return (
    <div>
      <SettingsHeader
        title="Notifications"
        description="Choisissez comment et quand vous souhaitez être notifié"
        breadcrumbs={[{ label: 'Compte & Profil', href: '/settings/account/profile' }]}
      />

      <div className="space-y-6">
        {/* Header with Save button */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
              Configurez vos préférences de notification
            </p>
          </div>
          <div className="flex items-center gap-3">
            {saveMessage && (
              <span
                className={`text-sm ${
                  saveMessage.type === 'success' ? 'text-[#147A3A]' : 'text-[#B42318]'
                }`}
              >
                {saveMessage.text}
              </span>
            )}
            <SaveButton onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Enregistrement...' : 'Enregistrer'}
            </SaveButton>
          </div>
        </div>

        {/* Notification items */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden transition-colors duration-200">
          {notificationItems.map((item, index) => (
            <div
              key={item.id}
              className={`px-4 lg:px-6 py-4 ${
                index < notificationItems.length - 1 ? 'border-b border-[#E2E4E6] dark:border-[#30363D]' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center text-[#0066FF] dark:text-[#58A6FF]">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                      {item.description}
                    </p>
                  </div>
                </div>
                <AnimatedCheckbox
                  id={`notification-${item.id}`}
                  checked={settings[item.id]}
                  onChange={() => handleToggle(item.id)}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Info card for browser notifications */}
        <div className="bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-[10px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center text-[#0066FF] dark:text-[#58A6FF] shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
                A propos des notifications navigateur
              </p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Les notifications navigateur nécessitent l'autorisation de votre navigateur.
                Vous serez invité à accepter lors de la première activation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
