'use client'

import { useState, useMemo, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { FillButton } from '@/components/ui/buttons'
import { Search, Calendar, Mail, MessageSquare, Layers, Clock, CheckCircle2, FileEdit, X, Loader2, Pause, XCircle } from 'lucide-react'
import type { CampaignRow } from './page'

interface CampaignsPageClientProps {
  initialCampaigns: CampaignRow[]
  organizationId: number
  userId: string
  tableExists: boolean
}

type CampaignStatus = 'all' | 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused' | 'cancelled'
type CampaignType = 'email' | 'sms' | 'multi_channel'

interface CampaignStats {
  total: number
  draft: number
  scheduled: number
  sent: number
}

export function CampaignsPageClient({
  initialCampaigns,
  organizationId,
  userId,
  tableExists,
}: CampaignsPageClientProps) {
  const router = useRouter()
  const [campaigns] = useState<CampaignRow[]>(initialCampaigns)
  const [filter, setFilter] = useState<CampaignStatus>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [createError, setCreateError] = useState<string | null>(null)
  const [newCampaignName, setNewCampaignName] = useState('')
  const [newCampaignType, setNewCampaignType] = useState<CampaignType>('email')

  // Calculate stats
  const stats: CampaignStats = useMemo(() => ({
    total: campaigns.length,
    draft: campaigns.filter((c) => c.status === 'draft').length,
    scheduled: campaigns.filter((c) => c.status === 'scheduled').length,
    sent: campaigns.filter((c) => c.status === 'sent').length,
  }), [campaigns])

  // Filter campaigns
  const filteredCampaigns = useMemo(() => {
    let result = campaigns

    // Filter by status
    if (filter !== 'all') {
      result = result.filter((c) => c.status === filter)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter((c) =>
        c.name.toLowerCase().includes(query) ||
        c.subject?.toLowerCase().includes(query)
      )
    }

    return result
  }, [campaigns, filter, searchQuery])

  const handleCreateCampaign = useCallback(async () => {
    if (isCreating) return
    if (!newCampaignName.trim()) {
      setCreateError('Le nom de la campagne est requis')
      return
    }

    setIsCreating(true)
    setCreateError(null)

    try {
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newCampaignName.trim(),
          type: newCampaignType,
        }),
      })

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.message || 'Erreur lors de la creation')
      }

      const result = await res.json()
      setIsModalOpen(false)
      setNewCampaignName('')
      setNewCampaignType('email')

      // Navigate to the new campaign
      if (result.campaign?.uuid) {
        router.push(`/campaigns/${result.campaign.uuid}`)
      } else {
        router.refresh()
      }
    } catch (err) {
      setCreateError(err instanceof Error ? err.message : 'Erreur lors de la creation')
    } finally {
      setIsCreating(false)
    }
  }, [isCreating, newCampaignName, newCampaignType, router])

  const getTypeIcon = (type: CampaignType) => {
    switch (type) {
      case 'email':
        return <Mail className="w-4 h-4" />
      case 'sms':
        return <MessageSquare className="w-4 h-4" />
      case 'multi_channel':
        return <Layers className="w-4 h-4" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'draft':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] text-xs font-medium">
            <FileEdit className="w-3 h-3" />
            Brouillon
          </span>
        )
      case 'scheduled':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF3E0] dark:bg-[#E65100]/10 text-[#E65100] text-xs font-medium">
            <Clock className="w-3 h-3" />
            Programmee
          </span>
        )
      case 'sending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E3F2FD] dark:bg-[#1565C0]/10 text-[#1565C0] text-xs font-medium">
            <Loader2 className="w-3 h-3 animate-spin" />
            En cours
          </span>
        )
      case 'sent':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] dark:bg-[#16A34A]/10 text-[#147A3A] dark:text-[#16A34A] text-xs font-medium">
            <CheckCircle2 className="w-3 h-3" />
            Envoyee
          </span>
        )
      case 'paused':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF8E1] dark:bg-[#F9A825]/10 text-[#F9A825] text-xs font-medium">
            <Pause className="w-3 h-3" />
            En pause
          </span>
        )
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FDE8E5] dark:bg-[#B42318]/10 text-[#B42318] text-xs font-medium">
            <XCircle className="w-3 h-3" />
            Annulee
          </span>
        )
      default:
        return null
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  // Show message if table doesn't exist yet
  if (!tableExists) {
    return (
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
              Campagnes
            </h1>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
              Orchestrez vos campagnes marketing multi-canal
            </p>
          </div>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-12">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#FFF3E0] dark:bg-[#E65100]/10 flex items-center justify-center">
              <Calendar className="w-8 h-8 text-[#E65100]" />
            </div>
            <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
              Module en cours de configuration
            </h2>
            <p className="text-[#4E525A] dark:text-[#8B949E] max-w-md mx-auto">
              La table des campagnes n&apos;est pas encore creee. Executez les migrations de base de donnees pour activer ce module.
            </p>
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
            Campagnes
          </h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Orchestrez vos campagnes marketing multi-canal
          </p>
        </div>
        <FillButton onClick={() => setIsModalOpen(true)}>
          <span className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Nouvelle campagne
          </span>
        </FillButton>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Total</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#E3F2FD] dark:bg-[#1565C0]/10 flex items-center justify-center">
              <Layers className="w-4 h-4 text-[#1565C0]" />
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.total}
          </span>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Brouillons</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
              <FileEdit className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.draft}
          </span>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Programmees</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#FFF3E0] dark:bg-[#E65100]/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-[#E65100]" />
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.scheduled}
          </span>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Envoyees</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#DCFCE7] dark:bg-[#16A34A]/10 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.sent}
          </span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6]" />
          <input
            type="text"
            placeholder="Rechercher une campagne..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2">
          {(['all', 'draft', 'scheduled', 'sent'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-[10px] text-sm font-medium transition-all ${
                filter === tab
                  ? 'bg-[#0D0F14] dark:bg-[#E6EDF3] text-white dark:text-[#0D0F14]'
                  : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E5E7EB] dark:hover:bg-[#30363D]'
              }`}
            >
              {tab === 'all' && 'Toutes'}
              {tab === 'draft' && 'Brouillons'}
              {tab === 'scheduled' && 'Programmees'}
              {tab === 'sent' && 'Envoyees'}
              {tab !== 'all' && (
                <span className="ml-1.5 text-xs opacity-60">
                  ({campaigns.filter((c) => c.status === tab).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Campaigns Grid/List */}
      {filteredCampaigns.length === 0 ? (
        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-12">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
              <Mail className="w-8 h-8 text-[#9BA0A6] dark:text-[#8B949E]" />
            </div>
            <p className="text-[#0D0F14] dark:text-[#E6EDF3] font-medium mb-2">
              {filter === 'all' && !searchQuery ? 'Aucune campagne creee' : 'Aucune campagne trouvee'}
            </p>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
              {filter === 'all' && !searchQuery
                ? 'Creez votre premiere campagne marketing pour atteindre vos prospects'
                : 'Modifiez votre recherche ou vos filtres'
              }
            </p>
            {filter === 'all' && !searchQuery && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#7C3AED] hover:bg-[#7C3AED]/10 rounded-[10px] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Creer une campagne
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredCampaigns.map((campaign) => (
            <div
              key={campaign.id}
              onClick={() => router.push(`/campaigns/${campaign.uuid}`)}
              className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[14px] bg-[#E3F2FD] dark:bg-[#1565C0]/10 flex items-center justify-center text-[#1565C0]">
                    {getTypeIcon(campaign.type)}
                  </div>
                  <div>
                    <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {campaign.name}
                    </h3>
                    {campaign.lists?.name && (
                      <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                        Liste: {campaign.lists.name}
                      </p>
                    )}
                  </div>
                </div>
                {getStatusBadge(campaign.status)}
              </div>

              {campaign.subject && (
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3 line-clamp-2">
                  {campaign.subject}
                </p>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-[#E2E4E6] dark:border-[#30363D]">
                <span className="text-xs text-[#9BA0A6]">
                  Creee le {formatDate(campaign.created_at)}
                </span>
                {campaign.stats && (
                  <div className="flex items-center gap-3 text-xs text-[#4E525A] dark:text-[#8B949E]">
                    <span>{campaign.stats.sent} envoyes</span>
                    <span>{campaign.stats.opened} ouverts</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Campaign Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-white dark:bg-[#161B22] rounded-[14px] shadow-xl p-6 mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Nouvelle campagne
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] flex items-center justify-center transition-colors"
                aria-label="Fermer"
              >
                <X className="w-5 h-5 text-[#4E525A]" />
              </button>
            </div>

            {createError && (
              <div className="mb-4 p-3 rounded-[14px] bg-[#FDE8E5] dark:bg-[#B42318]/10 text-[#B42318] text-sm">
                {createError}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="campaign-name"
                  className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-1.5"
                >
                  Nom de la campagne
                </label>
                <input
                  id="campaign-name"
                  type="text"
                  value={newCampaignName}
                  onChange={(e) => setNewCampaignName(e.target.value)}
                  placeholder="Ex: Lancement produit Q1"
                  className="w-full px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-1.5">
                  Type de campagne
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { value: 'email', label: 'Email', icon: Mail },
                    { value: 'sms', label: 'SMS', icon: MessageSquare },
                    { value: 'multi_channel', label: 'Multi', icon: Layers },
                  ] as const).map(({ value, label, icon: Icon }) => (
                    <button
                      key={value}
                      onClick={() => setNewCampaignType(value)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-[14px] border transition-all ${
                        newCampaignType === value
                          ? 'border-[#7C3AED] bg-[#7C3AED]/5 text-[#7C3AED]'
                          : 'border-[#E2E4E6] dark:border-[#30363D] text-[#4E525A] dark:text-[#8B949E] hover:border-[#7C3AED]/50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs font-medium">{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] text-[#4E525A] dark:text-[#8B949E] font-medium hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleCreateCampaign}
                disabled={!newCampaignName.trim()}
                className="flex-1 px-4 py-2.5 rounded-[10px] bg-[#7C3AED] text-white font-medium hover:bg-[#6D28D9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Creer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
