'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import {
 Store,
 Search,
 CheckCircle2,
 Clock,
 ExternalLink,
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
   <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
  status: 'available',
  popular: true,
 },
 {
  id: 'zapier',
  name: 'Zapier',
  description: 'Connectez ProspectHub a plus de 5000 applications',
  logo: (
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white">
    <Image src="/logos/zapier.svg" alt="Zapier" width={32} height={32} className="object-contain" />
   </div>
  ),
  category: 'automation',
  status: 'available',
  popular: true,
 },
 {
  id: 'make',
  name: 'Make (Integromat)',
  description: 'Automatisez vos workflows avec des scenarios visuels',
  logo: (
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white">
    <Image src="/logos/make.svg" alt="Make" width={32} height={32} className="object-contain" />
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
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white dark:bg-[#0D1117]">
    <Image src="/logos/n8n.svg" alt="n8n" width={32} height={32} className="object-contain dark:hidden" />
    <Image src="/logos/n8n-dark.svg" alt="n8n" width={32} height={32} className="object-contain hidden dark:block" />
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
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white">
    <Image src="/logos/hubspot.svg" alt="HubSpot" width={32} height={32} className="object-contain" />
   </div>
  ),
  category: 'crm',
  status: 'available',
  popular: true,
 },
 {
  id: 'salesforce',
  name: 'Salesforce',
  description: 'Integration bidirectionnelle avec Salesforce',
  logo: (
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white">
    <Image src="/logos/salesforce.svg" alt="Salesforce" width={32} height={32} className="object-contain" />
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
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white">
    <Image src="/logos/mailchimp.svg" alt="Mailchimp" width={32} height={32} className="object-contain" />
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
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white">
    <Image src="/logos/teams.svg" alt="Microsoft Teams" width={32} height={32} className="object-contain" />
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
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white dark:bg-[#0D1117]">
    <Image src="/logos/pipedrive.svg" alt="Pipedrive" width={32} height={32} className="object-contain dark:hidden" />
    <Image src="/logos/pipedrive-dark.svg" alt="Pipedrive" width={32} height={32} className="object-contain hidden dark:block" />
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
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white">
    <Image src="/logos/intercom.svg" alt="Intercom" width={32} height={32} className="object-contain" />
   </div>
  ),
  category: 'communication',
  status: 'coming_soon',
 },
 {
  id: 'opensign',
  name: 'OpenSign',
  description: 'Signature electronique open-source pour vos documents',
  logo: (
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white">
    <Image src="/logos/opensign.svg" alt="OpenSign" width={32} height={32} className="object-contain" />
   </div>
  ),
  category: 'automation',
  status: 'available',
  popular: true,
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
 const router = useRouter()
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
     <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full">
      <CheckCircle2 className="w-3 h-3" />
      Connecte
     </span>
    )
   case 'available':
    return (
     <span className="shrink-0 whitespace-nowrap px-2 py-1 text-xs font-medium bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#58A6FF]/10 dark:text-[#58A6FF] rounded-full">
      Disponible
     </span>
    )
   case 'coming_soon':
    return (
     <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-[#F5F6F8] text-[#9BA0A6] dark:bg-[#0D1117] dark:text-[#8B949E] rounded-full">
      <Clock className="w-3 h-3" />
      Bientot
     </span>
    )
  }
 }

 const getActionButton = (app: App) => {
  const handleClick = () => {
   if (app.status === 'available' || app.status === 'connected') {
    router.push(`/settings/integrations/${app.id}`)
   }
  }

  switch (app.status) {
   case 'connected':
    return (
     <button
      onClick={handleClick}
      className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] transition-colors"
     >
      Gerer
     </button>
    )
   case 'available':
    return (
     <button
      onClick={handleClick}
      className="px-4 py-2 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
     >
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
     <div className="relative flex-1 overflow-hidden">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6] dark:text-[#6E7681] pointer-events-none" />
      <input
       type="text"
       value={searchQuery}
       onChange={(e) => setSearchQuery(e.target.value)}
       className="w-full h-10 pl-10 pr-4 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent placeholder:text-[#9BA0A6] dark:placeholder:text-[#6E7681]"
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
          ? 'bg-[#7C3AED] text-white'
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
         className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5 hover:border-[#7C3AED] dark:hover:border-[#58A6FF] transition-colors cursor-pointer"
        >
         <div className="flex items-start gap-4">
          <div className="shrink-0">{app.logo}</div>
          <div className="flex-1 min-w-0">
           <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] truncate">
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
         className={`bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5 transition-colors ${
          app.status !== 'coming_soon'
           ? 'hover:border-[#7C3AED] dark:hover:border-[#58A6FF] cursor-pointer'
           : 'opacity-80'
         }`}
        >
         <div className="flex items-start gap-4">
          <div className="shrink-0">{app.logo}</div>
          <div className="flex-1 min-w-0">
           <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] truncate">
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
      <div className="text-center py-12 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px]">
       <Store className="w-12 h-12 mx-auto text-[#9BA0A6] dark:text-[#6E7681] mb-3" />
       <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
        Aucune application trouvee pour cette recherche.
       </p>
      </div>
     )}
    </div>

    {/* Request Integration */}
    <div className="bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] p-6">
     <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-[10px] bg-[#7C3AED]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
       <Store className="w-5 h-5 text-[#7C3AED] dark:text-[#58A6FF]" />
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
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7C3AED] dark:text-[#58A6FF] hover:underline"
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
