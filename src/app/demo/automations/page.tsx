'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useDemo } from '@/components/demo/DemoProvider'

type DemoAutomation = {
  id: number
  name: string
  description: string
  status: 'active' | 'paused' | 'draft'
  trigger_type: string
  trigger_label: string
  conditions_count: number
  actions_count: number
  stats: { triggered: number; completed: number; failed: number }
  last_triggered_at: string | null
}

const DEMO_AUTOMATIONS: DemoAutomation[] = [
  {
    id: 1,
    name: 'Bienvenue nouveaux leads',
    description: 'Envoie un email de bienvenue automatique',
    status: 'active',
    trigger_type: 'lead_created',
    trigger_label: 'Nouveau lead',
    conditions_count: 1,
    actions_count: 2,
    stats: { triggered: 156, completed: 152, failed: 4 },
    last_triggered_at: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 2,
    name: 'Relance deals inactifs',
    description: 'Notifie le commercial si un deal est inactif depuis 7 jours',
    status: 'active',
    trigger_type: 'deal_stale',
    trigger_label: 'Deal inactif',
    conditions_count: 2,
    actions_count: 1,
    stats: { triggered: 43, completed: 43, failed: 0 },
    last_triggered_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 3,
    name: 'Qualification automatique',
    description: 'Passe le lead en "qualifie" si score > 8',
    status: 'paused',
    trigger_type: 'lead_updated',
    trigger_label: 'Lead modifie',
    conditions_count: 1,
    actions_count: 1,
    stats: { triggered: 89, completed: 87, failed: 2 },
    last_triggered_at: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: 4,
    name: 'Notification formulaire',
    description: 'Alerte Slack quand un formulaire est soumis',
    status: 'draft',
    trigger_type: 'form_submitted',
    trigger_label: 'Formulaire soumis',
    conditions_count: 0,
    actions_count: 1,
    stats: { triggered: 0, completed: 0, failed: 0 },
    last_triggered_at: null,
  },
]

const STATUS_STYLES = {
  active: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]', label: 'Actif', dot: 'bg-[#147A3A]' },
  paused: { bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]', label: 'En pause', dot: 'bg-[#E65100]' },
  draft: { bg: 'bg-[#F5F7F9] dark:bg-[#21262D]', text: 'text-[#4E525A] dark:text-[#8B949E]', label: 'Brouillon', dot: 'bg-[#9BA0A6]' },
}

export default function DemoAutomationsPage() {
  const { triggerAction } = useDemo()
  const [automations, setAutomations] = useState(DEMO_AUTOMATIONS)
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'paused' | 'draft'>('all')

  const stats = {
    total: automations.length,
    active: automations.filter((a) => a.status === 'active').length,
    paused: automations.filter((a) => a.status === 'paused').length,
    totalTriggered: automations.reduce((sum, a) => sum + a.stats.triggered, 0),
  }

  const filteredAutomations = automations.filter((a) =>
    statusFilter === 'all' ? true : a.status === statusFilter
  )

  const handleToggle = (id: number) => {
    setAutomations((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: a.status === 'active' ? 'paused' : 'active' as const }
          : a
      )
    )
  }

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return 'Jamais'
    const date = new Date(dateStr)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffHours = Math.floor(diffMs / 3600000)
    if (diffHours < 1) return 'Il y a moins d\'une heure'
    if (diffHours < 24) return `Il y a ${diffHours}h`
    const diffDays = Math.floor(diffHours / 24)
    return `Il y a ${diffDays}j`
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
            Automations
          </h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Automatisez vos processus de prospection (mode demo)
          </p>
        </div>
        <button
          onClick={() => triggerAction('create_automation')}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nouvelle automation
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Total</p>
          <span className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{stats.total}</span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Actives</p>
          <span className="text-2xl font-semibold text-[#147A3A]">{stats.active}</span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">En pause</p>
          <span className="text-2xl font-semibold text-[#E65100]">{stats.paused}</span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Declenchees</p>
          <span className="text-2xl font-semibold text-[#7C3AED]">{stats.totalTriggered}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        {(['all', 'active', 'paused', 'draft'] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setStatusFilter(filter)}
            data-demo-safe
            className={`px-3 py-1.5 text-sm font-medium rounded-[10px] transition-colors ${
              statusFilter === filter
                ? 'bg-[#7C3AED] text-white'
                : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E2E4E6] dark:hover:bg-[#30363D]'
            }`}
          >
            {filter === 'all' ? 'Toutes' : filter === 'active' ? 'Actives' : filter === 'paused' ? 'En pause' : 'Brouillons'}
          </button>
        ))}
      </div>

      {/* Automations List */}
      <div className="space-y-4">
        {filteredAutomations.map((automation) => {
          const style = STATUS_STYLES[automation.status]
          const successRate = automation.stats.triggered > 0
            ? Math.round((automation.stats.completed / automation.stats.triggered) * 100)
            : 0

          return (
            <div
              key={automation.id}
              className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                      {automation.name}
                    </h3>
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium rounded-full ${style.bg} ${style.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                      {style.label}
                    </span>
                  </div>
                  <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3">
                    {automation.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#4E525A] dark:text-[#8B949E]">
                    <span className="flex items-center gap-1">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {automation.trigger_label}
                    </span>
                    <span>{automation.conditions_count} condition{automation.conditions_count > 1 ? 's' : ''}</span>
                    <span>{automation.actions_count} action{automation.actions_count > 1 ? 's' : ''}</span>
                    <span>Dernier: {formatDate(automation.last_triggered_at)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {/* Stats */}
                  {automation.stats.triggered > 0 && (
                    <div className="text-right hidden sm:block">
                      <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                        {successRate}%
                      </p>
                      <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                        {automation.stats.completed}/{automation.stats.triggered}
                      </p>
                    </div>
                  )}

                  {/* Toggle */}
                  {automation.status !== 'draft' && (
                    <button
                      onClick={() => handleToggle(automation.id)}
                      data-demo-safe
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        automation.status === 'active' ? 'bg-[#7C3AED]' : 'bg-[#E2E4E6] dark:bg-[#30363D]'
                      }`}
                      role="switch"
                      aria-checked={automation.status === 'active'}
                      aria-label={`Activer ou desactiver ${automation.name}`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                          automation.status === 'active' ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  )}

                  {/* Actions */}
                  <button
                    onClick={() => triggerAction('edit_automation')}
                    className="p-2 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors text-[#4E525A] dark:text-[#8B949E]"
                    aria-label="Modifier l'automation"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filteredAutomations.length === 0 && (
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-12 text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#7C3AED]/10 flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <p className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Aucune automation</p>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Aucune automation ne correspond a ce filtre.
          </p>
        </div>
      )}

      {/* CTA */}
      <div className="mt-8 p-6 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">
          Creez votre compte gratuit pour configurer vos automations personnalisees.
        </p>
        <Link
          href="/auth/register"
          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          Creer un compte gratuit
        </Link>
      </div>
    </div>
  )
}
