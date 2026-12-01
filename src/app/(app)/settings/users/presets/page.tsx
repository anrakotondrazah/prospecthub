'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'
import {
  Settings,
  LayoutDashboard,
  Bell,
  Eye,
  CheckCircle2,
  Sparkles,
  Users,
  UserPlus,
} from 'lucide-react'

// Types
interface PresetConfig {
  defaultDashboard: string
  notifications: {
    email: boolean
    push: boolean
    weekly: boolean
  }
  defaultViews: {
    contacts: string
    deals: string
  }
}

interface Preset {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  config: PresetConfig
}

interface OnboardingStep {
  id: string
  label: string
  completed: boolean
}

// Mock presets
const mockPresets: Preset[] = [
  {
    id: 'sales',
    name: 'Sales',
    description: 'Configuration optimisee pour les commerciaux',
    icon: <Users className="w-5 h-5" />,
    config: {
      defaultDashboard: 'Pipeline',
      notifications: { email: true, push: true, weekly: true },
      defaultViews: { contacts: 'Mes prospects', deals: 'Mon pipeline' },
    },
  },
  {
    id: 'marketing',
    name: 'Marketing',
    description: 'Configuration pour les equipes marketing',
    icon: <Sparkles className="w-5 h-5" />,
    config: {
      defaultDashboard: 'Campagnes',
      notifications: { email: true, push: false, weekly: true },
      defaultViews: { contacts: 'Tous les contacts', deals: 'Vue entreprise' },
    },
  },
  {
    id: 'support',
    name: 'Support',
    description: 'Configuration pour le support client',
    icon: <Settings className="w-5 h-5" />,
    config: {
      defaultDashboard: 'Tickets',
      notifications: { email: true, push: true, weekly: false },
      defaultViews: { contacts: 'Clients actifs', deals: 'Renouvellements' },
    },
  },
]

// Mock onboarding steps
const mockOnboardingSteps: OnboardingStep[] = [
  { id: '1', label: 'Completer son profil', completed: true },
  { id: '2', label: 'Configurer les notifications', completed: true },
  { id: '3', label: 'Importer ses premiers contacts', completed: false },
  { id: '4', label: 'Creer son premier deal', completed: false },
  { id: '5', label: 'Envoyer un premier email', completed: false },
]

export default function PresetsPage() {
  const [presets, setPresets] = useState<Preset[]>(mockPresets)
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null)
  const [onboardingSteps, setOnboardingSteps] = useState<OnboardingStep[]>(mockOnboardingSteps)
  const [autoApply, setAutoApply] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const selectedPreset = presets.find((p) => p.id === selectedPresetId)

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    setSaveMessage({ type: 'success', text: 'Parametres enregistres' })
    setIsSaving(false)
    setTimeout(() => setSaveMessage(null), 3000)
  }

  const toggleOnboardingStep = (stepId: string) => {
    setOnboardingSteps((prev) =>
      prev.map((step) =>
        step.id === stepId ? { ...step, completed: !step.completed } : step
      )
    )
  }

  const completedSteps = onboardingSteps.filter((s) => s.completed).length

  return (
    <>
      <SettingsHeader
        title="Configurations par defaut"
        description="Definissez les presets et l'onboarding pour les nouveaux membres"
        breadcrumbs={[{ label: 'Utilisateurs', href: '/settings/users/members' }]}
      />

      {/* Enterprise Badge */}
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
          <Sparkles className="w-3.5 h-3.5" />
          Enterprise
        </span>
      </div>

      <div className="space-y-6">
        {/* Presets Section */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Presets par type d'utilisateur
              </h2>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mt-1">
                Configurations predefinies pour chaque role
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

          {/* Preset Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {presets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => setSelectedPresetId(preset.id === selectedPresetId ? null : preset.id)}
                className={`text-left rounded-[14px] border p-4 transition-all ${
                  selectedPresetId === preset.id
                    ? 'border-[#0066FF] dark:border-[#58A6FF] bg-[#0066FF]/5 dark:bg-[#58A6FF]/5'
                    : 'border-[#E2E4E6] dark:border-[#30363D] hover:border-[#0066FF]/50 dark:hover:border-[#58A6FF]/50'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center text-[#0066FF] dark:text-[#58A6FF]">
                    {preset.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                      {preset.name}
                    </h3>
                    <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                      {preset.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Selected Preset Details */}
          {selectedPreset && (
            <div className="border-t border-[#E2E4E6] dark:border-[#30363D] pt-6 space-y-4">
              <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Configuration {selectedPreset.name}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Dashboard par defaut */}
                <div className="rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <LayoutDashboard className="w-4 h-4 text-[#9BA0A6]" />
                    <span className="text-xs font-medium text-[#9BA0A6] dark:text-[#6E7681] uppercase tracking-wide">
                      Dashboard par defaut
                    </span>
                  </div>
                  <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                    {selectedPreset.config.defaultDashboard}
                  </p>
                </div>

                {/* Notifications */}
                <div className="rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Bell className="w-4 h-4 text-[#9BA0A6]" />
                    <span className="text-xs font-medium text-[#9BA0A6] dark:text-[#6E7681] uppercase tracking-wide">
                      Notifications
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedPreset.config.notifications.email && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                        Email
                      </span>
                    )}
                    {selectedPreset.config.notifications.push && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                        Push
                      </span>
                    )}
                    {selectedPreset.config.notifications.weekly && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                        Resume hebdo
                      </span>
                    )}
                  </div>
                </div>

                {/* Vues par defaut */}
                <div className="rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="w-4 h-4 text-[#9BA0A6]" />
                    <span className="text-xs font-medium text-[#9BA0A6] dark:text-[#6E7681] uppercase tracking-wide">
                      Vues par defaut
                    </span>
                  </div>
                  <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                    Contacts: {selectedPreset.config.defaultViews.contacts}
                  </p>
                  <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                    Deals: {selectedPreset.config.defaultViews.deals}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Onboarding Section */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
                <UserPlus className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Onboarding nouveaux membres
                </h2>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Checklist affichee aux nouveaux utilisateurs
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-[#0066FF]/10 text-[#0066FF] dark:bg-[#58A6FF]/10 dark:text-[#58A6FF]">
                {completedSteps}/{onboardingSteps.length} etapes
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-2 rounded-full bg-[#E2E4E6] dark:bg-[#30363D] mb-6 overflow-hidden">
            <div
              className="h-full bg-[#0066FF] dark:bg-[#58A6FF] rounded-full transition-all duration-300"
              style={{ width: `${(completedSteps / onboardingSteps.length) * 100}%` }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-3">
            {onboardingSteps.map((step) => (
              <div
                key={step.id}
                className={`flex items-center gap-3 p-3 rounded-[14px] border transition-colors ${
                  step.completed
                    ? 'border-green-200 dark:border-green-900/50 bg-green-50 dark:bg-green-900/10'
                    : 'border-[#E2E4E6] dark:border-[#30363D]'
                }`}
              >
                <AnimatedCheckbox
                  id={`step-${step.id}`}
                  checked={step.completed}
                  onChange={() => toggleOnboardingStep(step.id)}
                />
                <span
                  className={`text-sm ${
                    step.completed
                      ? 'text-[#147A3A] dark:text-green-400 line-through'
                      : 'text-[#0D0F14] dark:text-[#E6EDF3]'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Auto-apply Toggle */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Appliquer automatiquement aux nouveaux membres
              </h3>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mt-1">
                Les presets seront appliques automatiquement selon le role du nouveau membre
              </p>
            </div>
            <button
              onClick={() => setAutoApply(!autoApply)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                autoApply ? 'bg-[#0066FF] dark:bg-[#58A6FF]' : 'bg-[#E2E4E6] dark:bg-[#30363D]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  autoApply ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
