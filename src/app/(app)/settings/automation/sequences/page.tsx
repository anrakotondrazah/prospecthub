'use client'

// TODO: Scoper STORAGE_KEY par userId pour isolation multi-comptes

import { useState } from 'react'

const STORAGE_KEY = 'prospecthub_sequences_settings'

interface SequenceSettingsForm {
  sendHoursStart: string
  sendHoursEnd: string
  sendDays: { lun: boolean; mar: boolean; mer: boolean; jeu: boolean; ven: boolean; sam: boolean; dim: boolean }
  timezone: string
  pauseWeekend: boolean
}

const defaultSettings: SequenceSettingsForm = {
  sendHoursStart: '09:00',
  sendHoursEnd: '18:00',
  sendDays: { lun: true, mar: true, mer: true, jeu: true, ven: true, sam: false, dim: false },
  timezone: 'Europe/Paris',
  pauseWeekend: true,
}
import Link from 'next/link'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import {
  Mail,
  Plus,
  Users,
  Send,
  Eye,
  MessageSquare,
  Clock,
  Calendar,
  Globe,
} from 'lucide-react'

interface SequenceStep {
  type: 'email' | 'wait' | 'task'
  label: string
  delay?: string
}

interface Sequence {
  id: string
  name: string
  steps: SequenceStep[]
  contactsInProgress: number
  completionRate: number
}

const mockSequences: Sequence[] = [
  {
    id: '1',
    name: 'Onboarding nouveaux clients',
    steps: [
      { type: 'email', label: 'Email bienvenue' },
      { type: 'wait', label: '2 jours', delay: '2d' },
      { type: 'email', label: 'Guide utilisation' },
      { type: 'wait', label: '5 jours', delay: '5d' },
      { type: 'email', label: 'Premier rendez-vous' },
    ],
    contactsInProgress: 45,
    completionRate: 78,
  },
  {
    id: '2',
    name: 'Relance prospects froids',
    steps: [
      { type: 'email', label: 'Rappel offre' },
      { type: 'wait', label: '3 jours', delay: '3d' },
      { type: 'email', label: 'Cas client' },
      { type: 'wait', label: '7 jours', delay: '7d' },
      { type: 'task', label: 'Appel commercial' },
    ],
    contactsInProgress: 128,
    completionRate: 42,
  },
  {
    id: '3',
    name: 'Suivi post-demo',
    steps: [
      { type: 'email', label: 'Merci + recap' },
      { type: 'wait', label: '1 jour', delay: '1d' },
      { type: 'email', label: 'Documentation' },
      { type: 'wait', label: '3 jours', delay: '3d' },
      { type: 'email', label: 'Proposition' },
    ],
    contactsInProgress: 23,
    completionRate: 85,
  },
]

// Stats globales
const globalStats = {
  emailsSent: 3456,
  openRate: 42.5,
  replyRate: 12.3,
}

export default function SequencesSettingsPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Settings state with lazy initialization from localStorage
  const [settings, setSettings] = useState<SequenceSettingsForm>(() => {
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
  const { sendHoursStart, sendHoursEnd, sendDays, timezone, pauseWeekend } = settings

  const updateSetting = <K extends keyof SequenceSettingsForm>(key: K, value: SequenceSettingsForm[K]) => {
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

  const toggleDay = (day: keyof typeof sendDays) => {
    updateSetting('sendDays', { ...sendDays, [day]: !sendDays[day] })
  }

  const getStepIcon = (type: SequenceStep['type']) => {
    switch (type) {
      case 'email':
        return <Mail className="w-3 h-3" />
      case 'wait':
        return <Clock className="w-3 h-3" />
      case 'task':
        return <MessageSquare className="w-3 h-3" />
    }
  }

  return (
    <div>
      <SettingsHeader
        title="Sequences email"
        description="Automatisez vos campagnes email avec des sequences personnalisees"
        breadcrumbs={[{ label: 'Automation', href: '/settings/automation' }]}
      />

      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-[14px] bg-[#0066FF]/10 flex items-center justify-center">
                <Send className="w-5 h-5 text-[#0066FF]" />
              </div>
              <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Emails envoyes</span>
            </div>
            <p className="text-3xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
              {globalStats.emailsSent.toLocaleString()}
            </p>
          </div>

          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-[14px] bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Eye className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Taux d&apos;ouverture</span>
            </div>
            <p className="text-3xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
              {globalStats.openRate}%
            </p>
          </div>

          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-[14px] bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
              <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Taux de reponse</span>
            </div>
            <p className="text-3xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
              {globalStats.replyRate}%
            </p>
          </div>
        </div>

        {/* Sequences List */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Mes sequences
            </h2>
            <Link
              href="/sequences/new"
              className="inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-white bg-[#0066FF] rounded-[14px] hover:bg-[#0052CC] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Creer sequence
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {mockSequences.map((sequence) => (
              <div
                key={sequence.id}
                className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5 hover:border-[#0066FF]/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {sequence.name}
                    </h3>
                    <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-1">
                      {sequence.steps.length} etapes
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-[#4E525A] dark:text-[#8B949E]">
                    <Users className="w-3.5 h-3.5" />
                    {sequence.contactsInProgress}
                  </div>
                </div>

                {/* Mini Timeline */}
                <div className="border-l-2 border-[#0066FF] pl-4 space-y-2 mb-4">
                  {sequence.steps.slice(0, 4).map((step, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs">
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center ${
                          step.type === 'email'
                            ? 'bg-[#0066FF]/10 text-[#0066FF]'
                            : step.type === 'wait'
                              ? 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400'
                              : 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'
                        }`}
                      >
                        {getStepIcon(step.type)}
                      </div>
                      <span className="text-[#4E525A] dark:text-[#8B949E] truncate">
                        {step.label}
                      </span>
                    </div>
                  ))}
                  {sequence.steps.length > 4 && (
                    <div className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                      +{sequence.steps.length - 4} etapes...
                    </div>
                  )}
                </div>

                {/* Completion Rate */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#4E525A] dark:text-[#8B949E]">Completion</span>
                    <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {sequence.completionRate}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-[#F5F6F8] dark:bg-[#0D1117] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0066FF] rounded-full transition-all"
                      style={{ width: `${sequence.completionRate}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Send Settings */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Parametres d&apos;envoi
            </h2>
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

          <div className="space-y-6">
            {/* Send Hours */}
            <div>
              <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
                  Heures d&apos;envoi
                </div>
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="time"
                  value={sendHoursStart}
                  onChange={(e) => updateSetting('sendHoursStart', e.target.value)}
                  className="h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                />
                <span className="text-[#4E525A] dark:text-[#8B949E]">a</span>
                <input
                  type="time"
                  value={sendHoursEnd}
                  onChange={(e) => updateSetting('sendHoursEnd', e.target.value)}
                  className="h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                />
              </div>
              <p className="mt-1 text-xs text-[#4E525A] dark:text-[#8B949E]">
                Les emails seront envoyes uniquement pendant cette plage horaire
              </p>
            </div>

            {/* Send Days */}
            <div>
              <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
                  Jours d&apos;envoi
                </div>
              </label>
              <div className="flex items-center gap-2 flex-wrap">
                {Object.entries(sendDays).map(([day, enabled]) => (
                  <button
                    key={day}
                    onClick={() => toggleDay(day as keyof typeof sendDays)}
                    className={`w-10 h-10 rounded-[10px] text-sm font-medium transition-colors ${
                      enabled
                        ? 'bg-[#0066FF] text-white'
                        : 'bg-[#F5F6F8] dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E2E4E6] dark:hover:bg-[#30363D]'
                    }`}
                  >
                    {day.charAt(0).toUpperCase() + day.slice(1, 3)}
                  </button>
                ))}
              </div>
            </div>

            {/* Timezone */}
            <div>
              <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
                  Fuseau horaire de reference
                </div>
              </label>
              <select
                value={timezone}
                onChange={(e) => updateSetting('timezone', e.target.value)}
                className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              >
                <option value="Europe/Paris">Europe/Paris (UTC+1)</option>
                <option value="Europe/London">Europe/London (UTC+0)</option>
                <option value="America/New_York">America/New_York (UTC-5)</option>
                <option value="America/Los_Angeles">America/Los_Angeles (UTC-8)</option>
                <option value="Asia/Tokyo">Asia/Tokyo (UTC+9)</option>
              </select>
            </div>

            {/* Pause Weekend */}
            <div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pauseWeekend}
                  onChange={(e) => updateSetting('pauseWeekend', e.target.checked)}
                  className="w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#0066FF] focus:ring-[#0066FF]"
                />
                <div>
                  <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    Pause automatique le weekend
                  </span>
                  <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                    Les sequences seront mises en pause du samedi au dimanche
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
