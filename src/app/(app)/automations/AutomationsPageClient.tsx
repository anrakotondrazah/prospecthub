'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { FillButton } from '@/components/ui/buttons'
import { CreateAutomationModal } from '@/components/automations/CreateAutomationModal'
import { AutomationCard } from '@/components/automations/AutomationCard'
import type { AutomationData } from '@/lib/automations/types'

interface AutomationsPageClientProps {
  initialAutomations: AutomationData[]
  organizationId: number
  userId: string
  error?: string
}

interface AutomationStats {
  total: number
  active: number
  paused: number
  totalTriggered: number
}

const TRIGGER_TYPE_LABELS: Record<string, string> = {
  lead_created: 'Nouveau lead',
  lead_updated: 'Lead modifie',
  deal_created: 'Nouveau deal',
  deal_stage_changed: 'Changement etape',
  deal_stale: 'Deal inactif',
  form_submitted: 'Formulaire soumis',
  task_completed: 'Tache terminee',
}

export function AutomationsPageClient({
  initialAutomations,
  organizationId,
  userId,
  error,
}: AutomationsPageClientProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [automations, setAutomations] = useState<AutomationData[]>(initialAutomations)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'paused' | 'draft'>('all')
  const [triggerFilter, setTriggerFilter] = useState<string>('all')

  // Open modal if ?create=true is in URL
  useEffect(() => {
    if (searchParams.get('create') === 'true') {
      setIsModalOpen(true)
      // Clean URL without reload
      router.replace('/automations', { scroll: false })
    }
  }, [searchParams, router])

  // Calculate stats
  const stats: AutomationStats = {
    total: automations.length,
    active: automations.filter((a) => a.status === 'active').length,
    paused: automations.filter((a) => a.status === 'paused').length,
    totalTriggered: automations.reduce((sum, a) => sum + (a.stats?.triggered || 0), 0),
  }

  // Get unique trigger types for filter
  const triggerTypes = Array.from(new Set(automations.map((a) => a.trigger_type)))

  // Apply filters
  const filteredAutomations = automations.filter((a) => {
    if (statusFilter !== 'all' && a.status !== statusFilter) return false
    if (triggerFilter !== 'all' && a.trigger_type !== triggerFilter) return false
    return true
  })

  const handleAutomationCreated = useCallback((newAutomation: AutomationData) => {
    setAutomations((prev) => [newAutomation, ...prev])
    setIsModalOpen(false)
  }, [])

  const handleToggleStatus = useCallback(async (automation: AutomationData) => {
    const newStatus = automation.status === 'active' ? 'paused' : 'active'

    try {
      const res = await fetch(`/api/automations/${automation.id}/toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      if (!res.ok) throw new Error('Erreur lors de la mise a jour')

      setAutomations((prev) =>
        prev.map((a) =>
          a.id === automation.id ? { ...a, status: newStatus } : a
        )
      )
    } catch (err) {
      console.error('Toggle error:', err)
      alert('Erreur lors de la mise a jour du statut')
    }
  }, [])

  const handleDelete = useCallback(async (automation: AutomationData) => {
    if (!confirm(`Supprimer l'automation "${automation.name}" ? Cette action est irreversible.`)) {
      return
    }

    try {
      const res = await fetch(`/api/automations/${automation.id}`, {
        method: 'DELETE',
      })

      if (!res.ok) throw new Error('Erreur lors de la suppression')

      setAutomations((prev) => prev.filter((a) => a.id !== automation.id))
    } catch (err) {
      console.error('Delete error:', err)
      alert('Erreur lors de la suppression')
    }
  }, [])

  const handleViewDetails = useCallback((automation: AutomationData) => {
    router.push(`/automations/${automation.uuid}`)
  }, [router])

  if (error) {
    return (
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
              Automations
            </h1>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
              Automatisez vos processus de prospection
            </p>
          </div>
        </div>
        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-12">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#FDE8E5] dark:bg-[#B42318]/10 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B42318" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <p className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Erreur de chargement</p>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
            Automations
          </h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Automatisez vos processus de prospection
          </p>
        </div>
        <FillButton onClick={() => setIsModalOpen(true)}>
          <span className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Creer une automation
          </span>
        </FillButton>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Total</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2">
                <path d="M12 20V10" />
                <path d="M18 20V4" />
                <path d="M6 20v-4" />
              </svg>
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.total}
          </span>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Actives</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#DCFCE7] dark:bg-[#16A34A]/10 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.active}
          </span>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">En pause</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#FFF3E0] dark:bg-[#E65100]/10 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E65100" strokeWidth="2">
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.paused}
          </span>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Declenchees</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#E3F2FD] dark:bg-[#1565C0]/10 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.totalTriggered}
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
        {/* Status Filter */}
        <div className="flex items-center gap-2">
          {(['all', 'active', 'paused', 'draft'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-4 py-2 rounded-[10px] text-sm font-medium transition-all ${
                statusFilter === tab
                  ? 'bg-[#0D0F14] dark:bg-[#E6EDF3] text-white dark:text-[#0D0F14]'
                  : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E5E7EB] dark:hover:bg-[#30363D]'
              }`}
            >
              {tab === 'all' && 'Toutes'}
              {tab === 'active' && 'Actives'}
              {tab === 'paused' && 'En pause'}
              {tab === 'draft' && 'Brouillons'}
              {tab !== 'all' && (
                <span className="ml-1.5 text-xs opacity-60">
                  ({automations.filter((a) => a.status === tab).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Trigger Type Filter - visible si plusieurs triggers OU si filtre actif */}
        {(triggerTypes.length > 1 || triggerFilter !== 'all') && (
          <select
            value={triggerFilter}
            onChange={(e) => setTriggerFilter(e.target.value)}
            className="px-4 py-2 rounded-[10px] text-sm font-medium bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] border-0 focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
          >
            <option value="all">Tous les declencheurs</option>
            {triggerTypes.map((type) => (
              <option key={type} value={type}>
                {TRIGGER_TYPE_LABELS[type] || type}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Automations List */}
      {filteredAutomations.length === 0 ? (
        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-12">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#9BA0A6] dark:text-[#8B949E]">
                <path d="M12 20V10" />
                <path d="M18 20V4" />
                <path d="M6 20v-4" />
                <circle cx="12" cy="6" r="2" />
                <circle cx="6" cy="12" r="2" />
                <circle cx="18" cy="8" r="2" />
              </svg>
            </div>
            <p className="text-[#0D0F14] dark:text-[#E6EDF3] font-medium mb-2">
              {statusFilter === 'all' && triggerFilter === 'all'
                ? 'Aucune automation creee'
                : 'Aucune automation correspondante'
              }
            </p>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
              {statusFilter === 'all' && triggerFilter === 'all'
                ? 'Creez votre premiere automation pour automatiser vos taches'
                : 'Modifiez les filtres ou creez une nouvelle automation'
              }
            </p>
            {statusFilter === 'all' && triggerFilter === 'all' && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#0066FF] hover:bg-[#0066FF]/10 rounded-[10px] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Creer une automation
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredAutomations.map((automation) => (
            <AutomationCard
              key={automation.id}
              automation={automation}
              onToggle={handleToggleStatus}
              onDelete={handleDelete}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>
      )}

      {/* Create Automation Modal */}
      <CreateAutomationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreated={handleAutomationCreated}
        organizationId={organizationId}
      />
    </div>
  )
}
