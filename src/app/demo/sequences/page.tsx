'use client'

import { useState } from 'react'
import Link from 'next/link'

type DemoSequence = {
  id: number
  name: string
  description: string
  status: 'active' | 'paused' | 'draft'
  trigger_type: 'manual' | 'lead_created' | 'deal_stage_changed'
  steps_count: number
  enrollments_count: number
  stats: { sent: number; opened: number; replied: number }
}

const DEMO_SEQUENCES: DemoSequence[] = [
  {
    id: 1,
    name: 'Onboarding nouveaux leads',
    description: 'Sequence de bienvenue pour les nouveaux prospects',
    status: 'active',
    trigger_type: 'lead_created',
    steps_count: 5,
    enrollments_count: 127,
    stats: { sent: 635, opened: 412, replied: 89 },
  },
  {
    id: 2,
    name: 'Relance devis non signes',
    description: 'Relance automatique des devis en attente',
    status: 'active',
    trigger_type: 'deal_stage_changed',
    steps_count: 3,
    enrollments_count: 45,
    stats: { sent: 135, opened: 98, replied: 23 },
  },
  {
    id: 3,
    name: 'Nurturing leads froids',
    description: 'Rechauffement des leads inactifs',
    status: 'paused',
    trigger_type: 'manual',
    steps_count: 7,
    enrollments_count: 234,
    stats: { sent: 1638, opened: 892, replied: 156 },
  },
  {
    id: 4,
    name: 'Follow-up demo',
    description: 'Suivi apres demonstration produit',
    status: 'draft',
    trigger_type: 'manual',
    steps_count: 4,
    enrollments_count: 0,
    stats: { sent: 0, opened: 0, replied: 0 },
  },
]

const STATUS_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  active: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]', label: 'Active' },
  paused: { bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]', label: 'En pause' },
  draft: { bg: 'bg-[#F5F7F9] dark:bg-[#21262D]', text: 'text-[#4E525A] dark:text-[#8B949E]', label: 'Brouillon' },
}

const TRIGGER_LABELS: Record<string, string> = {
  manual: 'Manuel',
  lead_created: 'Nouveau lead',
  deal_stage_changed: 'Changement etape deal',
}

export default function DemoSequencesPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'paused'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const tabs = [
    { id: 'all' as const, label: 'Toutes', count: DEMO_SEQUENCES.length },
    { id: 'active' as const, label: 'Actives', count: DEMO_SEQUENCES.filter(s => s.status === 'active').length },
    { id: 'paused' as const, label: 'En pause', count: DEMO_SEQUENCES.filter(s => s.status === 'paused').length },
  ]

  const filteredSequences = DEMO_SEQUENCES.filter((seq) => {
    const matchesTab = activeTab === 'all' || seq.status === activeTab
    const matchesSearch = seq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          seq.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTab && matchesSearch
  })

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Sequences</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Automatisez vos emails de prospection (mode demo)</p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nouvelle sequence
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Total sequences</p>
          <span className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{DEMO_SEQUENCES.length}</span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Contacts inscrits</p>
          <span className="text-2xl font-semibold text-[#7C3AED]">
            {DEMO_SEQUENCES.reduce((sum, s) => sum + s.enrollments_count, 0)}
          </span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Emails envoyes</p>
          <span className="text-2xl font-semibold text-[#1565C0]">
            {DEMO_SEQUENCES.reduce((sum, s) => sum + s.stats.sent, 0).toLocaleString('fr-FR')}
          </span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Taux reponse moyen</p>
          <span className="text-2xl font-semibold text-[#147A3A]">
            {Math.round(
              (DEMO_SEQUENCES.reduce((sum, s) => sum + s.stats.replied, 0) /
                Math.max(1, DEMO_SEQUENCES.reduce((sum, s) => sum + s.stats.sent, 0))) * 100
            )}%
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
        {/* Tabs */}
        <div className="flex items-center gap-1 px-4 pt-4 border-b border-[#E2E4E6] dark:border-[#30363D] overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              data-demo-safe
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'text-[#0D0F14] dark:text-[#E6EDF3] border-[#7C3AED]'
                  : 'text-[#4E525A] dark:text-[#8B949E] border-transparent hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
              }`}
            >
              {tab.label}
              <span className={`px-1.5 py-0.5 text-xs rounded ${
                activeTab === tab.id ? 'bg-[#7C3AED] text-white' : 'bg-[#F5F7F9] dark:bg-[#21262D]'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="px-4 py-3 border-b border-[#E2E4E6] dark:border-[#30363D]">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4E525A]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="search"
              placeholder="Rechercher une sequence..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-demo-safe
              className="w-64 h-9 pl-9 pr-3 text-sm bg-[#F5F7F9] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-[#0D0F14] dark:text-[#E6EDF3]"
            />
          </div>
        </div>

        {/* List */}
        <div className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
          {filteredSequences.map((seq) => {
            const statusStyle = STATUS_STYLES[seq.status]
            const openRate = seq.stats.sent > 0 ? Math.round((seq.stats.opened / seq.stats.sent) * 100) : 0
            const replyRate = seq.stats.sent > 0 ? Math.round((seq.stats.replied / seq.stats.sent) * 100) : 0

            return (
              <div key={seq.id} className="p-4 hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center flex-shrink-0">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" aria-hidden="true">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{seq.name}</h3>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded ${statusStyle.bg} ${statusStyle.text}`}>
                        {statusStyle.label}
                      </span>
                    </div>
                    <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-2">{seq.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#4E525A] dark:text-[#8B949E]">
                      <span className="flex items-center gap-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        {seq.steps_count} etapes
                      </span>
                      <span className="flex items-center gap-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                        </svg>
                        {seq.enrollments_count} contacts
                      </span>
                      <span className="text-[#7C3AED]">{TRIGGER_LABELS[seq.trigger_type]}</span>
                    </div>
                  </div>
                  <div className="hidden md:flex flex-col items-end gap-2 flex-shrink-0">
                    {seq.stats.sent > 0 && (
                      <>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">Ouverture</span>
                          <div className="w-24 h-2 bg-[#E2E4E6] dark:bg-[#30363D] rounded-full overflow-hidden">
                            <div className="h-full bg-[#1565C0] rounded-full" style={{ width: `${openRate}%` }} />
                          </div>
                          <span className="text-xs font-medium text-[#0D0F14] dark:text-[#E6EDF3] w-8">{openRate}%</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">Reponse</span>
                          <div className="w-24 h-2 bg-[#E2E4E6] dark:bg-[#30363D] rounded-full overflow-hidden">
                            <div className="h-full bg-[#147A3A] rounded-full" style={{ width: `${replyRate}%` }} />
                          </div>
                          <span className="text-xs font-medium text-[#0D0F14] dark:text-[#E6EDF3] w-8">{replyRate}%</span>
                        </div>
                      </>
                    )}
                  </div>
                  <button
                    className="p-2 text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] hover:bg-[#E2E4E6] dark:hover:bg-[#30363D] rounded-[10px] transition-colors"
                    aria-label="Actions sequence"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="1" />
                      <circle cx="12" cy="5" r="1" />
                      <circle cx="12" cy="19" r="1" />
                    </svg>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-6 p-4 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px]">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          En mode demo, la creation de sequences n&apos;est pas disponible.
          <Link href="/auth/register" className="text-[#7C3AED] hover:underline ml-1">
            Creez un compte
          </Link> pour automatiser vos emails.
        </p>
      </div>
    </div>
  )
}
