'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useDemo } from '@/components/demo/DemoProvider'

type WorkflowStep = {
  id: number
  type: 'trigger' | 'condition' | 'action' | 'delay'
  label: string
}

type Workflow = {
  id: number
  name: string
  description: string
  trigger: string
  steps: WorkflowStep[]
  status: 'active' | 'paused' | 'draft'
  runs: number
  lastRun: string | null
}

const DEMO_WORKFLOWS: Workflow[] = [
  {
    id: 1,
    name: 'Onboarding nouveaux leads',
    description: 'Envoie une sequence de bienvenue aux nouveaux leads',
    trigger: 'Nouveau lead cree',
    steps: [
      { id: 1, type: 'trigger', label: 'Lead cree' },
      { id: 2, type: 'delay', label: 'Attendre 1h' },
      { id: 3, type: 'action', label: 'Email bienvenue' },
      { id: 4, type: 'condition', label: 'Email ouvert?' },
      { id: 5, type: 'action', label: 'Notifier commercial' },
    ],
    status: 'active',
    runs: 156,
    lastRun: '2026-12-20T10:30:00',
  },
  {
    id: 2,
    name: 'Relance devis non signes',
    description: 'Relance automatique des devis en attente depuis 7 jours',
    trigger: 'Devis cree',
    steps: [
      { id: 1, type: 'trigger', label: 'Devis envoye' },
      { id: 2, type: 'delay', label: 'Attendre 7j' },
      { id: 3, type: 'condition', label: 'Devis signe?' },
      { id: 4, type: 'action', label: 'Email relance' },
    ],
    status: 'active',
    runs: 42,
    lastRun: '2026-12-19T14:15:00',
  },
  {
    id: 3,
    name: 'Qualification lead chaud',
    description: 'Alerte equipe quand un lead atteint un score eleve',
    trigger: 'Score lead modifie',
    steps: [
      { id: 1, type: 'trigger', label: 'Score change' },
      { id: 2, type: 'condition', label: 'Score >= 8?' },
      { id: 3, type: 'action', label: 'Marquer chaud' },
      { id: 4, type: 'action', label: 'Slack notification' },
    ],
    status: 'paused',
    runs: 89,
    lastRun: '2026-12-18T09:00:00',
  },
]

const STATUS_STYLES = {
  active: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]', label: 'Actif' },
  paused: { bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]', label: 'En pause' },
  draft: { bg: 'bg-[#F5F7F9] dark:bg-[#21262D]', text: 'text-[#4E525A] dark:text-[#8B949E]', label: 'Brouillon' },
}

const STEP_STYLES = {
  trigger: { bg: 'bg-[#7C3AED]', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  condition: { bg: 'bg-[#1565C0]', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z' },
  action: { bg: 'bg-[#147A3A]', icon: 'M5 13l4 4L19 7' },
  delay: { bg: 'bg-[#E65100]', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
}

function WorkflowPreview({ steps }: { steps: WorkflowStep[] }) {
  return (
    <div className="flex items-center gap-1 overflow-x-auto py-2">
      {steps.map((step, i) => {
        const style = STEP_STYLES[step.type]
        return (
          <div key={step.id} className="flex items-center">
            <div
              className={`w-8 h-8 ${style.bg} rounded-[10px] flex items-center justify-center flex-shrink-0`}
              title={step.label}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={style.icon} />
              </svg>
            </div>
            {i < steps.length - 1 && (
              <div className="w-4 h-0.5 bg-[#E2E4E6] dark:bg-[#30363D]" />
            )}
          </div>
        )
      })}
    </div>
  )
}

export default function DemoWorkflowsPage() {
  const { triggerAction } = useDemo()
  const [filter, setFilter] = useState<'all' | 'active' | 'paused'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredWorkflows = DEMO_WORKFLOWS.filter((wf) => {
    const matchesFilter = filter === 'all' || wf.status === filter
    const matchesSearch = wf.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wf.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const stats = {
    total: DEMO_WORKFLOWS.length,
    active: DEMO_WORKFLOWS.filter(w => w.status === 'active').length,
    paused: DEMO_WORKFLOWS.filter(w => w.status === 'paused').length,
    totalRuns: DEMO_WORKFLOWS.reduce((sum, w) => sum + w.runs, 0),
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Workflows</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Automatisez vos processus metier (mode demo)</p>
        </div>
        <button
          onClick={() => triggerAction('create_workflow')}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nouveau workflow
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Total</p>
          <span className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{stats.total}</span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Actifs</p>
          <span className="text-2xl font-semibold text-[#147A3A]">{stats.active}</span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">En pause</p>
          <span className="text-2xl font-semibold text-[#E65100]">{stats.paused}</span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Executions</p>
          <span className="text-2xl font-semibold text-[#7C3AED]">{stats.totalRuns}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex gap-2">
          {(['all', 'active', 'paused'] as const).map((f) => (
            <button
              key={f}
              data-demo-safe
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm font-medium rounded-[10px] transition-colors ${
                filter === f
                  ? 'bg-[#7C3AED] text-white'
                  : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E2E4E6] dark:hover:bg-[#30363D]'
              }`}
            >
              {f === 'all' ? 'Tous' : f === 'active' ? 'Actifs' : 'En pause'}
            </button>
          ))}
        </div>
        <div className="relative flex-1 max-w-xs">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="search"
            placeholder="Rechercher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 text-sm bg-white dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-[#0D0F14] dark:text-[#E6EDF3]"
          />
        </div>
      </div>

      {/* Workflows Grid */}
      <div className="grid gap-4">
        {filteredWorkflows.map((workflow) => {
          const statusStyle = STATUS_STYLES[workflow.status]
          return (
            <button
              key={workflow.id}
              className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5 hover:border-[#7C3AED] transition-colors cursor-pointer text-left w-full"
              onClick={() => triggerAction('edit_workflow')}
              aria-label={`Voir workflow ${workflow.name}`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{workflow.name}</h3>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded ${statusStyle.bg} ${statusStyle.text}`}>
                      {statusStyle.label}
                    </span>
                  </div>
                  <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3">{workflow.description}</p>
                  <div className="flex items-center gap-4 text-xs text-[#4E525A] dark:text-[#8B949E]">
                    <span className="flex items-center gap-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {workflow.trigger}
                    </span>
                    <span>{workflow.steps.length} etapes</span>
                    <span>{workflow.runs} executions</span>
                    {workflow.lastRun && (
                      <span>Derniere: {new Date(workflow.lastRun).toLocaleDateString('fr-FR')}</span>
                    )}
                  </div>
                </div>

                {/* Preview */}
                <div className="lg:w-64">
                  <WorkflowPreview steps={workflow.steps} />
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {filteredWorkflows.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#4E525A] dark:text-[#8B949E]">Aucun workflow trouve</p>
        </div>
      )}

      {/* CTA */}
      <div className="mt-8 p-6 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">
          Creez des workflows personnalises pour automatiser vos processus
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
