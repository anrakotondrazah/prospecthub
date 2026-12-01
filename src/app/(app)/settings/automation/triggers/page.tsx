'use client'

// TODO: Scoper STORAGE_KEY par userId pour isolation multi-comptes

import { useState } from 'react'

const STORAGE_KEY = 'prospecthub_triggers_settings'

interface TriggerSettingsForm {
  minDelayBetweenActions: string
  respectBusinessHours: boolean
  defaultTimezone: string
}

const defaultSettings: TriggerSettingsForm = {
  minDelayBetweenActions: '5',
  respectBusinessHours: true,
  defaultTimezone: 'Europe/Paris',
}
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'
import {
  Zap,
  UserPlus,
  GitBranch,
  FileText,
  Calendar,
  Star,
  Tag,
  Clock,
  Building2,
  Timer,
  Globe,
} from 'lucide-react'

interface TriggerType {
  id: string
  name: string
  description: string
  icon: React.ElementType
  color: string
  activeCount: number
}

const triggerTypes: TriggerType[] = [
  {
    id: 'contact_created',
    name: 'Contact cree',
    description: 'Se declenche quand un nouveau contact est ajoute au CRM',
    icon: UserPlus,
    color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    activeCount: 5,
  },
  {
    id: 'deal_stage_change',
    name: 'Deal stage change',
    description: 'Se declenche quand un deal change de stage dans le pipeline',
    icon: GitBranch,
    color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    activeCount: 8,
  },
  {
    id: 'form_submitted',
    name: 'Formulaire soumis',
    description: 'Se declenche quand un visiteur soumet un formulaire',
    icon: FileText,
    color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400',
    activeCount: 3,
  },
  {
    id: 'date_anniversary',
    name: 'Date anniversaire',
    description: 'Se declenche a une date specifique (anniversaire, renouvellement)',
    icon: Calendar,
    color: 'bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400',
    activeCount: 2,
  },
  {
    id: 'score_reached',
    name: 'Score atteint',
    description: 'Se declenche quand un contact atteint un certain score',
    icon: Star,
    color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
    activeCount: 4,
  },
  {
    id: 'tag_added',
    name: 'Tag ajoute',
    description: 'Se declenche quand un tag specifique est ajoute a un contact',
    icon: Tag,
    color: 'bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400',
    activeCount: 6,
  },
]

interface ActiveTrigger {
  id: string
  type: string
  workflow: string
  conditions: string
  lastTriggered: string
}

const activeTriggers: ActiveTrigger[] = [
  {
    id: '1',
    type: 'contact_created',
    workflow: 'Bienvenue nouveaux leads',
    conditions: 'Source = "Website"',
    lastTriggered: '2026-11-29 15:42',
  },
  {
    id: '2',
    type: 'deal_stage_change',
    workflow: 'Notification manager',
    conditions: 'Montant > 10K EUR',
    lastTriggered: '2026-11-29 14:18',
  },
  {
    id: '3',
    type: 'score_reached',
    workflow: 'Lead chaud vers sales',
    conditions: 'Score >= 80',
    lastTriggered: '2026-11-29 11:05',
  },
  {
    id: '4',
    type: 'form_submitted',
    workflow: 'Demo request follow-up',
    conditions: 'Form = "demo-request"',
    lastTriggered: '2026-11-28 16:30',
  },
]

export default function TriggersSettingsPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Settings state with lazy initialization from localStorage
  const [settings, setSettings] = useState<TriggerSettingsForm>(() => {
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
  const { minDelayBetweenActions, respectBusinessHours, defaultTimezone } = settings

  const updateSetting = <K extends keyof TriggerSettingsForm>(key: K, value: TriggerSettingsForm[K]) => {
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

  const getTriggerIcon = (typeId: string) => {
    const type = triggerTypes.find((t) => t.id === typeId)
    if (!type) return null
    const Icon = type.icon
    return (
      <div className={`w-8 h-8 rounded-[10px] flex items-center justify-center ${type.color}`}>
        <Icon className="w-4 h-4" />
      </div>
    )
  }

  const getTriggerName = (typeId: string) => {
    return triggerTypes.find((t) => t.id === typeId)?.name || typeId
  }

  return (
    <div>
      <SettingsHeader
        title="Declencheurs"
        description="Configurez les evenements qui activent vos workflows"
        breadcrumbs={[{ label: 'Automation', href: '/settings/automation' }]}
      />

      <div className="space-y-6">
        {/* Trigger Types */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA]" />
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Types de declencheurs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {triggerTypes.map((trigger) => {
              const Icon = trigger.icon
              return (
                <div
                  key={trigger.id}
                  className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 hover:border-[#7C3AED]/50 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-[14px] flex items-center justify-center ${trigger.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                          {trigger.name}
                        </h3>
                        <span className="text-xs font-medium text-[#7C3AED] dark:text-[#A78BFA] bg-[#7C3AED]/10 dark:bg-[#A78BFA]/20 px-2 py-0.5 rounded-full">
                          {trigger.activeCount} actifs
                        </span>
                      </div>
                      <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-1">
                        {trigger.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Active Triggers */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Timer className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA]" />
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Declencheurs actifs
              </h2>
              <span className="text-xs font-medium text-[#4E525A] dark:text-[#8B949E] bg-[#F5F6F8] dark:bg-[#0D1117] px-2 py-1 rounded-full">
                {activeTriggers.length} total
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Workflow
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Conditions
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Dernier declenchement
                  </th>
                </tr>
              </thead>
              <tbody>
                {activeTriggers.map((trigger) => (
                  <tr
                    key={trigger.id}
                    className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {getTriggerIcon(trigger.type)}
                        <span className="text-[#0D0F14] dark:text-[#E6EDF3]">
                          {getTriggerName(trigger.type)}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                        {trigger.workflow}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <code className="text-xs bg-[#F5F6F8] dark:bg-[#0D1117] px-2 py-1 rounded text-[#4E525A] dark:text-[#8B949E]">
                        {trigger.conditions}
                      </code>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1.5 text-[#4E525A] dark:text-[#8B949E]">
                        <Clock className="w-3.5 h-3.5" />
                        {trigger.lastTriggered}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Timing Configuration */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Building2 className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA]" />
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Configuration des delais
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

          <div className="space-y-6">
            {/* Min Delay */}
            <div>
              <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Delai minimum entre actions
              </label>
              <select
                value={minDelayBetweenActions}
                onChange={(e) => updateSetting('minDelayBetweenActions', e.target.value)}
                className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
              >
                <option value="0">Aucun delai</option>
                <option value="1">1 minute</option>
                <option value="5">5 minutes</option>
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 heure</option>
              </select>
              <p className="mt-1 text-xs text-[#4E525A] dark:text-[#8B949E]">
                Temps minimum entre deux actions pour le meme contact
              </p>
            </div>

            {/* Business Hours */}
            <div className="flex items-center gap-3">
              <AnimatedCheckbox
                id="respectBusinessHours"
                checked={respectBusinessHours}
                onChange={(checked) => updateSetting('respectBusinessHours', checked)}
                aria-label="Respecter les heures de bureau"
              />
              <div>
                <label htmlFor="respectBusinessHours" className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] cursor-pointer">
                  Respecter les heures de bureau
                </label>
                <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                  Les actions seront reportees si declenchees en dehors des heures de bureau
                  (9h-18h)
                </p>
              </div>
            </div>

            {/* Default Timezone */}
            <div>
              <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
                  Fuseau horaire par defaut
                </div>
              </label>
              <select
                value={defaultTimezone}
                onChange={(e) => updateSetting('defaultTimezone', e.target.value)}
                className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
              >
                <option value="Europe/Paris">Europe/Paris (UTC+1)</option>
                <option value="Europe/London">Europe/London (UTC+0)</option>
                <option value="America/New_York">America/New_York (UTC-5)</option>
                <option value="America/Los_Angeles">America/Los_Angeles (UTC-8)</option>
                <option value="Asia/Tokyo">Asia/Tokyo (UTC+9)</option>
              </select>
              <p className="mt-1 text-xs text-[#4E525A] dark:text-[#8B949E]">
                Utilise pour les declencheurs bases sur la date/heure
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
