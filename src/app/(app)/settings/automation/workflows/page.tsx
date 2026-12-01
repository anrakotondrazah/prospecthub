'use client'

// TODO: Scoper STORAGE_KEY par userId pour isolation multi-comptes

import { useState } from 'react'

const STORAGE_KEY = 'prospecthub_workflows_settings'

interface WorkflowSettingsForm {
  execLimitPerHour: number
  errorNotifications: boolean
  notificationEmail: string
  logsRetention: string
}

const defaultSettings: WorkflowSettingsForm = {
  execLimitPerHour: 100,
  errorNotifications: true,
  notificationEmail: 'admin@prospecthub.com',
  logsRetention: '30',
}
import Link from 'next/link'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import {
  Workflow,
  Play,
  Pause,
  Plus,
  CheckCircle2,
  AlertCircle,
  Clock,
  TrendingUp,
  Bell,
  Trash2,
} from 'lucide-react'

interface WorkflowItem {
  id: string
  name: string
  trigger: string
  actions: number
  status: 'active' | 'paused'
  lastRun: string
}

const mockWorkflows: WorkflowItem[] = [
  {
    id: '1',
    name: 'Bienvenue nouveaux leads',
    trigger: 'Contact cree',
    actions: 3,
    status: 'active',
    lastRun: '2026-11-29 14:32',
  },
  {
    id: '2',
    name: 'Relance deal inactif',
    trigger: 'Deal stagne 7j',
    actions: 2,
    status: 'active',
    lastRun: '2026-11-29 10:15',
  },
  {
    id: '3',
    name: 'Notification manager',
    trigger: 'Deal > 10K EUR',
    actions: 1,
    status: 'paused',
    lastRun: '2026-11-25 09:00',
  },
]

export default function WorkflowsSettingsPage() {
  const [workflows, setWorkflows] = useState(mockWorkflows)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Global settings state with lazy initialization from localStorage
  const [settings, setSettings] = useState<WorkflowSettingsForm>(() => {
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
  const { execLimitPerHour, errorNotifications, notificationEmail, logsRetention } = settings

  const updateSetting = <K extends keyof WorkflowSettingsForm>(key: K, value: WorkflowSettingsForm[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  // Stats
  const activeWorkflows = workflows.filter((w) => w.status === 'active').length
  const totalExecutions = 1247
  const successRate = 98.5

  const toggleWorkflowStatus = (id: string) => {
    setWorkflows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, status: w.status === 'active' ? 'paused' : 'active' } : w
      )
    )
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

  return (
    <div>
      <SettingsHeader
        title="Workflows"
        description="Configurez et gerez vos workflows automatises"
        breadcrumbs={[{ label: 'Automation', href: '/settings/automation' }]}
      />

      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-[14px] bg-[#0066FF]/10 flex items-center justify-center">
                <Workflow className="w-5 h-5 text-[#0066FF]" />
              </div>
              <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Workflows actifs</span>
            </div>
            <p className="text-3xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
              {activeWorkflows}
            </p>
          </div>

          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-[14px] bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Play className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Executions ce mois</span>
            </div>
            <p className="text-3xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
              {totalExecutions.toLocaleString()}
            </p>
          </div>

          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-[14px] bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Taux de succes</span>
            </div>
            <p className="text-3xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">{successRate}%</p>
          </div>
        </div>

        {/* Workflows List */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Mes workflows
            </h2>
            <Link
              href="/workflows/new"
              className="inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-white bg-[#0066FF] rounded-[14px] hover:bg-[#0052CC] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Creer workflow
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Nom
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Declencheur
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Actions
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Statut
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Derniere execution
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {workflows.map((workflow) => (
                  <tr
                    key={workflow.id}
                    className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0"
                  >
                    <td className="py-3 px-4">
                      <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                        {workflow.name}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-[#4E525A] dark:text-[#8B949E]">{workflow.trigger}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-medium bg-[#F5F6F8] dark:bg-[#0D1117] rounded-full text-[#0D0F14] dark:text-[#E6EDF3]">
                        {workflow.actions}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {workflow.status === 'active' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                          <CheckCircle2 className="w-3 h-3" />
                          Actif
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                          <Pause className="w-3 h-3" />
                          En pause
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1.5 text-[#4E525A] dark:text-[#8B949E]">
                        <Clock className="w-3.5 h-3.5" />
                        {workflow.lastRun}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => toggleWorkflowStatus(workflow.id)}
                          className={`p-2 rounded-[10px] transition-colors ${
                            workflow.status === 'active'
                              ? 'text-amber-600 hover:bg-amber-100 dark:hover:bg-amber-900/20'
                              : 'text-green-600 hover:bg-green-100 dark:hover:bg-green-900/20'
                          }`}
                          title={workflow.status === 'active' ? 'Mettre en pause' : 'Activer'}
                        >
                          {workflow.status === 'active' ? (
                            <Pause className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          className="p-2 rounded-[10px] text-red-600 hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Global Settings */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Parametres globaux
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
            {/* Execution Limit */}
            <div>
              <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Limite d&apos;executions par heure
              </label>
              <input
                type="number"
                value={execLimitPerHour}
                onChange={(e) => updateSetting('execLimitPerHour', Number(e.target.value))}
                min={1}
                max={10000}
                className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              />
              <p className="mt-1 text-xs text-[#4E525A] dark:text-[#8B949E]">
                Limite le nombre d&apos;executions pour eviter les surcharges
              </p>
            </div>

            {/* Error Notifications */}
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={errorNotifications}
                    onChange={(e) => updateSetting('errorNotifications', e.target.checked)}
                    className="w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#0066FF] focus:ring-[#0066FF]"
                  />
                  <div>
                    <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      Notifications d&apos;erreurs
                    </span>
                    <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                      Recevoir un email en cas d&apos;echec d&apos;un workflow
                    </p>
                  </div>
                </label>
              </div>
              {errorNotifications && (
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
                  <input
                    type="email"
                    value={notificationEmail}
                    onChange={(e) => updateSetting('notificationEmail', e.target.value)}
                    className="w-64 h-9 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                    placeholder="admin@example.com"
                  />
                </div>
              )}
            </div>

            {/* Logs Retention */}
            <div>
              <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Retention des logs
              </label>
              <select
                value={logsRetention}
                onChange={(e) => updateSetting('logsRetention', e.target.value)}
                className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              >
                <option value="7">7 jours</option>
                <option value="30">30 jours</option>
                <option value="90">90 jours</option>
              </select>
              <p className="mt-1 text-xs text-[#4E525A] dark:text-[#8B949E]">
                Duree de conservation des logs d&apos;execution
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
