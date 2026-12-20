'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'

type CampaignStatus = 'all' | 'draft' | 'scheduled' | 'sending' | 'sent'
type CampaignType = 'email' | 'sms' | 'multi_channel'

interface DemoCampaign {
  id: number
  name: string
  subject: string
  type: CampaignType
  status: 'draft' | 'scheduled' | 'sending' | 'sent'
  list_name: string
  created_at: string
  stats: {
    sent: number
    opened: number
    clicked: number
  }
}

const DEMO_CAMPAIGNS: DemoCampaign[] = [
  {
    id: 1,
    name: 'Lancement Produit Q1',
    subject: 'Decouvrez notre nouvelle offre exclusive',
    type: 'email',
    status: 'sent',
    list_name: 'Clients Premium',
    created_at: '2026-12-15',
    stats: { sent: 1250, opened: 487, clicked: 156 },
  },
  {
    id: 2,
    name: 'Newsletter Decembre',
    subject: 'Les actualites du mois',
    type: 'email',
    status: 'sent',
    list_name: 'Tous les abonnes',
    created_at: '2026-12-01',
    stats: { sent: 3420, opened: 1368, clicked: 342 },
  },
  {
    id: 3,
    name: 'Promo Fin Annee',
    subject: '-30% sur tout le catalogue',
    type: 'multi_channel',
    status: 'scheduled',
    list_name: 'Prospects chauds',
    created_at: '2026-12-18',
    stats: { sent: 0, opened: 0, clicked: 0 },
  },
  {
    id: 4,
    name: 'Rappel Webinaire',
    subject: 'N\'oubliez pas notre webinaire demain',
    type: 'sms',
    status: 'draft',
    list_name: 'Inscrits webinaire',
    created_at: '2026-12-19',
    stats: { sent: 0, opened: 0, clicked: 0 },
  },
]

export default function DemoCampaignsPage() {
  const [filter, setFilter] = useState<CampaignStatus>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const stats = useMemo(() => ({
    total: DEMO_CAMPAIGNS.length,
    draft: DEMO_CAMPAIGNS.filter((c) => c.status === 'draft').length,
    scheduled: DEMO_CAMPAIGNS.filter((c) => c.status === 'scheduled').length,
    sent: DEMO_CAMPAIGNS.filter((c) => c.status === 'sent').length,
  }), [])

  const filteredCampaigns = useMemo(() => {
    let result = DEMO_CAMPAIGNS

    if (filter !== 'all') {
      result = result.filter((c) => c.status === filter)
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter((c) =>
        c.name.toLowerCase().includes(query) ||
        c.subject.toLowerCase().includes(query)
      )
    }

    return result
  }, [filter, searchQuery])

  const getTypeIcon = (type: CampaignType) => {
    switch (type) {
      case 'email':
        return 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
      case 'sms':
        return 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z'
      case 'multi_channel':
        return 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4'
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'draft':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] text-xs font-medium">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Brouillon
          </span>
        )
      case 'scheduled':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFF3E0] dark:bg-[#E65100]/10 text-[#E65100] text-xs font-medium">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            Programmee
          </span>
        )
      case 'sending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E3F2FD] dark:bg-[#1565C0]/10 text-[#1565C0] text-xs font-medium">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-spin" aria-hidden="true">
              <path d="M21 12a9 9 0 11-6.219-8.56" />
            </svg>
            En cours
          </span>
        )
      case 'sent':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] dark:bg-[#16A34A]/10 text-[#147A3A] dark:text-[#16A34A] text-xs font-medium">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            Envoyee
          </span>
        )
      default:
        return null
    }
  }

  const formatDate = (dateString: string) => {
    return dateString.split('-').reverse().join('/')
  }

  const getOpenRate = (campaign: DemoCampaign) => {
    if (campaign.stats.sent === 0) return 0
    return Math.round((campaign.stats.opened / campaign.stats.sent) * 100)
  }

  const getClickRate = (campaign: DemoCampaign) => {
    if (campaign.stats.opened === 0) return 0
    return Math.round((campaign.stats.clicked / campaign.stats.opened) * 100)
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
            Campagnes
          </h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Orchestrez vos campagnes marketing multi-canal (mode demo)
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nouvelle campagne
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Total</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#E3F2FD] dark:bg-[#1565C0]/10 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2" aria-hidden="true">
                <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{stats.total}</span>
        </div>

        <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Brouillons</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4E525A" strokeWidth="2" aria-hidden="true">
                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{stats.draft}</span>
        </div>

        <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Programmees</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#FFF3E0] dark:bg-[#E65100]/10 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E65100" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{stats.scheduled}</span>
        </div>

        <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Envoyees</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#DCFCE7] dark:bg-[#16A34A]/10 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" aria-hidden="true">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{stats.sent}</span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Rechercher une campagne..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
          />
        </div>

        <div className="flex items-center gap-2" role="tablist">
          {(['all', 'draft', 'scheduled', 'sent'] as const).map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-pressed={filter === tab}
              onClick={() => setFilter(tab)}
              data-demo-safe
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
            </button>
          ))}
        </div>
      </div>

      {/* Campaigns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filteredCampaigns.map((campaign) => (
          <div
            key={campaign.id}
            className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[14px] bg-[#E3F2FD] dark:bg-[#1565C0]/10 flex items-center justify-center text-[#1565C0]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d={getTypeIcon(campaign.type)} />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{campaign.name}</h3>
                  <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Liste: {campaign.list_name}</p>
                </div>
              </div>
              {getStatusBadge(campaign.status)}
            </div>

            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3 line-clamp-2">
              {campaign.subject}
            </p>

            {/* Stats with progress bars */}
            {campaign.status === 'sent' && (
              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#4E525A] dark:text-[#8B949E]">Taux d&apos;ouverture</span>
                  <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{getOpenRate(campaign)}%</span>
                </div>
                <div className="h-2 bg-[#F5F7F9] dark:bg-[#21262D] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#7C3AED] rounded-full transition-all"
                    style={{ width: `${getOpenRate(campaign)}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#4E525A] dark:text-[#8B949E]">Taux de clic</span>
                  <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{getClickRate(campaign)}%</span>
                </div>
                <div className="h-2 bg-[#F5F7F9] dark:bg-[#21262D] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#147A3A] rounded-full transition-all"
                    style={{ width: `${getClickRate(campaign)}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-[#E2E4E6] dark:border-[#30363D]">
              <span className="text-xs text-[#9BA0A6]">
                Creee le {formatDate(campaign.created_at)}
              </span>
              {campaign.stats.sent > 0 && (
                <div className="flex items-center gap-3 text-xs text-[#4E525A] dark:text-[#8B949E]">
                  <span>{campaign.stats.sent} envoyes</span>
                  <span>{campaign.stats.opened} ouverts</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredCampaigns.length === 0 && (
        <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-12 text-center">
          <p className="text-[#4E525A] dark:text-[#8B949E]">Aucune campagne trouvee</p>
        </div>
      )}

      {/* CTA */}
      <div className="mt-8 p-6 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">
          Creez votre compte gratuit pour lancer vos propres campagnes marketing.
        </p>
        <Link
          href="/auth/register"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
        >
          Creer un compte gratuit
        </Link>
      </div>
    </div>
  )
}
