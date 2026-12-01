'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import {
  Store,
  Search,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageSquare,
  Zap,
  Users,
  Mail,
  BarChart3,
} from 'lucide-react'

type AppCategory = 'all' | 'communication' | 'automation' | 'crm' | 'marketing'

interface App {
  id: string
  name: string
  description: string
  logo: React.ReactNode
  category: Exclude<AppCategory, 'all'>
  status: 'available' | 'connected' | 'coming_soon'
  popular?: boolean
}

const APPS: App[] = [
  {
    id: 'slack',
    name: 'Slack',
    description: 'Recevez des notifications et collaborez avec votre equipe',
    logo: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
        <path
          d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z"
          fill="#E01E5A"
        />
        <path
          d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z"
          fill="#36C5F0"
        />
        <path
          d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z"
          fill="#2EB67D"
        />
        <path
          d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z"
          fill="#ECB22E"
        />
      </svg>
    ),
    category: 'communication',
    status: 'coming_soon',
    popular: true,
  },
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Connectez ProspectHub a plus de 5000 applications',
    logo: (
      <div className="w-8 h-8 bg-[#FF4A00] rounded-[10px] flex items-center justify-center">
        <Zap className="w-5 h-5 text-white" />
      </div>
    ),
    category: 'automation',
    status: 'coming_soon',
    popular: true,
  },
  {
    id: 'make',
    name: 'Make (Integromat)',
    description: 'Automatisez vos workflows avec des scenarios visuels',
    logo: (
      <div className="w-8 h-8 bg-[#6D00CC] rounded-[10px] flex items-center justify-center">
        <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      </div>
    ),
    category: 'automation',
    status: 'coming_soon',
  },
  {
    id: 'n8n',
    name: 'n8n',
    description: 'Automatisation open-source avec workflows flexibles',
    logo: (
      <div className="w-8 h-8 bg-[#EA4B71] rounded-[10px] flex items-center justify-center">
        <span className="text-white font-bold text-sm">n8n</span>
      </div>
    ),
    category: 'automation',
    status: 'coming_soon',
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'Synchronisez vos contacts et deals avec HubSpot CRM',
    logo: (
      <div className="w-8 h-8 bg-[#FF7A59] rounded-[10px] flex items-center justify-center">
        <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978 2.198 2.198 0 00-4.395 0c0 .899.54 1.67 1.313 2.01v2.813a5.917 5.917 0 00-2.68 1.456L6.195 4.408a2.634 2.634 0 00.088-.656 2.642 2.642 0 00-2.642-2.643A2.642 2.642 0 001 3.752a2.642 2.642 0 002.642 2.642c.368 0 .714-.08 1.03-.217l7.312 4.959a5.903 5.903 0 00-.653 2.712c0 .969.233 1.883.653 2.69l-2.093 1.42a2.165 2.165 0 00-1.413-.525 2.168 2.168 0 100 4.336 2.168 2.168 0 002.168-2.168c0-.239-.04-.469-.112-.685l2.012-1.365a5.907 5.907 0 003.49 1.138 5.927 5.927 0 005.927-5.927 5.927 5.927 0 00-3.8-5.532z" />
        </svg>
      </div>
    ),
    category: 'crm',
    status: 'coming_soon',
    popular: true,
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    description: 'Integration bidirectionnelle avec Salesforce',
    logo: (
      <div className="w-8 h-8 bg-[#00A1E0] rounded-[10px] flex items-center justify-center">
        <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M10.006 5.415a4.195 4.195 0 013.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.85 0 5.159 2.34 5.159 5.22s-2.31 5.22-5.16 5.22c-.345 0-.69-.045-1.02-.105-.6 1.83-2.34 3.165-4.38 3.165-1.11 0-2.13-.405-2.925-1.065-.69 1.665-2.34 2.85-4.26 2.85-2.565 0-4.635-2.1-4.635-4.68 0-.405.045-.795.15-1.17-1.635-.81-2.76-2.49-2.76-4.44 0-2.73 2.19-4.935 4.905-4.935 1.26 0 2.4.48 3.27 1.26a4.195 4.195 0 012.82-1.77z" />
        </svg>
      </div>
    ),
    category: 'crm',
    status: 'coming_soon',
  },
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    description: 'Synchronisez vos contacts avec vos listes email',
    logo: (
      <div className="w-8 h-8 bg-[#FFE01B] rounded-[10px] flex items-center justify-center">
        <Mail className="w-5 h-5 text-[#241C15]" />
      </div>
    ),
    category: 'marketing',
    status: 'coming_soon',
  },
  {
    id: 'teams',
    name: 'Microsoft Teams',
    description: 'Notifications et collaboration dans Teams',
    logo: (
      <div className="w-8 h-8 bg-[#464EB8] rounded-[10px] flex items-center justify-center">
        <MessageSquare className="w-5 h-5 text-white" />
      </div>
    ),
    category: 'communication',
    status: 'coming_soon',
  },
  {
    id: 'pipedrive',
    name: 'Pipedrive',
    description: 'Synchronisation avec Pipedrive CRM',
    logo: (
      <div className="w-8 h-8 bg-[#28292C] rounded-[10px] flex items-center justify-center">
        <BarChart3 className="w-5 h-5 text-[#17D167]" />
      </div>
    ),
    category: 'crm',
    status: 'coming_soon',
  },
  {
    id: 'intercom',
    name: 'Intercom',
    description: 'Synchronisez vos conversations et leads',
    logo: (
      <div className="w-8 h-8 bg-[#0057FF] rounded-[10px] flex items-center justify-center">
        <Users className="w-5 h-5 text-white" />
      </div>
    ),
    category: 'communication',
    status: 'coming_soon',
  },
]

const CATEGORY_LABELS: Record<AppCategory, string> = {
  all: 'Toutes',
  communication: 'Communication',
  automation: 'Automatisation',
  crm: 'CRM',
  marketing: 'Marketing',
}

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState<AppCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredApps = APPS.filter((app) => {
    const matchesCategory = selectedCategory === 'all' || app.category === selectedCategory
    const matchesSearch =
      app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const popularApps = APPS.filter((app) => app.popular)

  const getStatusBadge = (status: App['status']) => {
    switch (status) {
      case 'connected':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full">
            <CheckCircle2 className="w-3 h-3" />
            Connecte
          </span>
        )
      case 'available':
        return (
          <span className="px-2 py-1 text-xs font-medium bg-[#0066FF]/10 text-[#0066FF] dark:bg-[#58A6FF]/10 dark:text-[#58A6FF] rounded-full">
            Disponible
          </span>
        )
      case 'coming_soon':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-[#F5F6F8] text-[#9BA0A6] dark:bg-[#0D1117] dark:text-[#8B949E] rounded-full">
            <Clock className="w-3 h-3" />
            Bientot
          </span>
        )
    }
  }

  const getActionButton = (app: App) => {
    switch (app.status) {
      case 'connected':
        return (
          <button className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] transition-colors">
            Gerer
          </button>
        )
      case 'available':
        return (
          <button className="px-4 py-2 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors">
            Connecter
          </button>
        )
      case 'coming_soon':
        return (
          <button
            disabled
            className="px-4 py-2 text-sm font-medium text-[#9BA0A6] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] cursor-not-allowed"
          >
            Bientot
          </button>
        )
    }
  }

  return (
    <div>
      <SettingsHeader
        title="Marketplace"
        description="Explorez et connectez des applications tierces"
        breadcrumbs={[{ label: 'Integrations', href: '/settings/integrations' }]}
      />

      <div className="space-y-6">
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6] dark:text-[#6E7681]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent placeholder:text-[#9BA0A6] dark:placeholder:text-[#6E7681]"
              placeholder="Rechercher une application..."
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {(Object.keys(CATEGORY_LABELS) as AppCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-sm font-medium rounded-[10px] transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0066FF] text-white'
                    : 'bg-[#F5F7F9] dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E8EAED] dark:hover:bg-[#161B22]'
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Popular Apps */}
        {selectedCategory === 'all' && !searchQuery && (
          <div>
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
              Applications populaires
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {popularApps.map((app) => (
                <div
                  key={app.id}
                  className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5 hover:border-[#0066FF] dark:hover:border-[#58A6FF] transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0">{app.logo}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                          {app.name}
                        </h3>
                        {getStatusBadge(app.status)}
                      </div>
                      <p className="text-xs text-[#4E525A] dark:text-[#8B949E] line-clamp-2">
                        {app.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">{getActionButton(app)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Apps Grid */}
        <div>
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            {selectedCategory === 'all' ? 'Toutes les applications' : CATEGORY_LABELS[selectedCategory]}
            <span className="ml-2 text-sm font-normal text-[#4E525A] dark:text-[#8B949E]">
              ({filteredApps.length})
            </span>
          </h2>

          {filteredApps.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredApps.map((app) => (
                <div
                  key={app.id}
                  className={`bg-white dark:bg-[#161B22] rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] p-5 transition-colors ${
                    app.status !== 'coming_soon'
                      ? 'hover:border-[#0066FF] dark:hover:border-[#58A6FF] cursor-pointer'
                      : 'opacity-80'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="shrink-0">{app.logo}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                          {app.name}
                        </h3>
                        {getStatusBadge(app.status)}
                      </div>
                      <p className="text-xs text-[#4E525A] dark:text-[#8B949E] line-clamp-2">
                        {app.description}
                      </p>
                      <span className="inline-block mt-2 px-2 py-0.5 text-xs bg-[#F5F7F9] dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E] rounded">
                        {CATEGORY_LABELS[app.category]}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4">{getActionButton(app)}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[10px]">
              <Store className="w-12 h-12 mx-auto text-[#9BA0A6] dark:text-[#6E7681] mb-3" />
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Aucune application trouvee pour cette recherche.
              </p>
            </div>
          )}
        </div>

        {/* Request Integration */}
        <div className="bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[10px] p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-[10px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
              <Store className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
                Vous ne trouvez pas votre application ?
              </h3>
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-3">
                Faites-nous savoir quelle integration vous aimeriez voir dans ProspectHub.
              </p>
              <a
                href="mailto:integrations@prospecthub.com?subject=Demande d'integration"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066FF] dark:text-[#58A6FF] hover:underline"
              >
                Demander une integration
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
