'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import {
 Mail,
 Calendar,
 Key,
 Store,
 Webhook,
 ArrowRight,
 CheckCircle2,
 Clock,
} from 'lucide-react'

type IntegrationStatus = 'connected' | 'disconnected' | 'coming_soon'
type IntegrationCategory = 'email' | 'calendar' | 'crm' | 'communication' | 'automation'

interface Integration {
 id: string
 name: string
 description: string
 icon: React.ReactNode
 status: IntegrationStatus
 category: IntegrationCategory
 href?: string
}

const INTEGRATIONS: Integration[] = [
 {
  id: 'resend',
  name: 'Resend',
  description: 'Envoyez des emails transactionnels',
  icon: (
   <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6z" stroke="currentColor" strokeWidth="2"/>
    <path d="M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
   </svg>
  ),
  status: 'disconnected',
  category: 'email',
  href: '/settings/integrations/email',
 },
 {
  id: 'smtp',
  name: 'Serveur SMTP',
  description: 'Configurez votre propre serveur email',
  icon: <Mail className="w-6 h-6" />,
  status: 'coming_soon',
  category: 'email',
  href: '/settings/integrations/email',
 },
 {
  id: 'google_calendar',
  name: 'Google Calendar',
  description: 'Synchronisez vos réunions et disponibilités',
  icon: (
   <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" fill="#4285F4"/>
    <rect x="3" y="4" width="18" height="4" fill="#1967D2"/>
    <path d="M7 2v4M17 2v4" stroke="#1967D2" strokeWidth="2" strokeLinecap="round"/>
    <rect x="6" y="11" width="3" height="3" rx="0.5" fill="white"/>
    <rect x="10.5" y="11" width="3" height="3" rx="0.5" fill="white"/>
    <rect x="15" y="11" width="3" height="3" rx="0.5" fill="white"/>
    <rect x="6" y="15.5" width="3" height="3" rx="0.5" fill="white"/>
    <rect x="10.5" y="15.5" width="3" height="3" rx="0.5" fill="white"/>
   </svg>
  ),
  status: 'disconnected',
  category: 'calendar',
  href: '/settings/integrations/calendar',
 },
 {
  id: 'outlook_calendar',
  name: 'Outlook Calendar',
  description: 'Intégrez votre calendrier Microsoft',
  icon: (
   <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M22 6v12a2 2 0 0 1-2 2H9V4h11a2 2 0 0 1 2 2z" fill="#0078D4"/>
    <path d="M9 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5V4z" fill="#0364B8"/>
    <ellipse cx="6" cy="12" rx="3" ry="4" fill="white"/>
   </svg>
  ),
  status: 'coming_soon',
  category: 'calendar',
  href: '/settings/integrations/calendar',
 },
 {
  id: 'slack',
  name: 'Slack',
  description: 'Recevez des notifications dans vos canaux',
  icon: (
   <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z" fill="#E01E5A"/>
    <path d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z" fill="#36C5F0"/>
    <path d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z" fill="#2EB67D"/>
    <path d="M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" fill="#ECB22E"/>
   </svg>
  ),
  status: 'coming_soon',
  category: 'communication',
 },
 {
  id: 'webhooks',
  name: 'Webhooks',
  description: 'Envoyez des données vers vos applications',
  icon: <Webhook className="w-6 h-6" />,
  status: 'disconnected',
  category: 'automation',
  href: '/settings/integrations/api-keys',
 },
 {
  id: 'zapier',
  name: 'Zapier',
  description: 'Connectez 5000+ applications',
  icon: (
   <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2L2 7l10 5 10-5-10-5z" fill="#FF4A00"/>
    <path d="M2 17l10 5 10-5" stroke="#FF4A00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2 12l10 5 10-5" stroke="#FF4A00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
   </svg>
  ),
  status: 'coming_soon',
  category: 'automation',
  href: '/settings/integrations/marketplace',
 },
]

const CATEGORY_LABELS: Record<IntegrationCategory, string> = {
 email: 'Email',
 calendar: 'Calendrier',
 crm: 'CRM',
 communication: 'Communication',
 automation: 'Automatisation',
}

const QUICK_LINKS = [
 {
  title: 'Configuration Email',
  description: 'SMTP, Resend, DNS',
  icon: <Mail className="w-5 h-5" />,
  href: '/settings/integrations/email',
 },
 {
  title: 'Calendriers',
  description: 'Google, Outlook',
  icon: <Calendar className="w-5 h-5" />,
  href: '/settings/integrations/calendar',
 },
 {
  title: 'API & Webhooks',
  description: 'Clés, endpoints',
  icon: <Key className="w-5 h-5" />,
  href: '/settings/integrations/api-keys',
 },
 {
  title: 'Marketplace',
  description: 'Apps tierces',
  icon: <Store className="w-5 h-5" />,
  href: '/settings/integrations/marketplace',
 },
]

export default function IntegrationsPage() {
 const [selectedCategory, setSelectedCategory] = useState<IntegrationCategory | null>(null)

 const categories = Array.from(new Set(INTEGRATIONS.map((i) => i.category)))
 const filteredIntegrations = selectedCategory
  ? INTEGRATIONS.filter((i) => i.category === selectedCategory)
  : INTEGRATIONS

 const getStatusBadge = (status: IntegrationStatus) => {
  switch (status) {
   case 'connected':
    return (
     <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full">
      <CheckCircle2 className="w-3 h-3" />
      Connecté
     </span>
    )
   case 'disconnected':
    return (
     <span className="px-2 py-1 text-xs font-medium bg-[#F5F7F9] dark:bg-[#21262D] text-[#6B7280] dark:text-[#8B949E] rounded-full">
      Non connecte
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

 return (
  <div>
   <SettingsHeader
    title="Integrations"
    description="Connectéz ProspectHub a vos outils favoris"
    helpLink={{
     label: 'Documentation API',
     href: 'https://docs.prospecthub.com/integrations',
    }}
   />

   {/* Quick Links */}
   <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
    {QUICK_LINKS.map((link) => (
     <Link
      key={link.href}
      href={link.href}
      className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 hover:border-[#7C3AED] dark:hover:border-[#58A6FF] transition-colors group"
     >
      <div className="w-10 h-10 rounded-[14px] bg-[#F5F7F9] dark:bg-[#0D1117] flex items-center justify-center text-[#4E525A] dark:text-[#8B949E] mb-3 group-hover:bg-[#7C3AED]/10 group-hover:text-[#7C3AED] dark:group-hover:bg-[#58A6FF]/10 dark:group-hover:text-[#58A6FF] transition-colors">
       {link.icon}
      </div>
      <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-0.5">
       {link.title}
      </h3>
      <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">{link.description}</p>
     </Link>
    ))}
   </div>

   {/* Category Filter */}
   <div className="flex flex-wrap gap-2 mb-6">
    <button
     onClick={() => setSelectedCategory(null)}
     className={`px-4 py-2 text-sm font-medium rounded-[10px] transition-all ${
      selectedCategory === null
       ? 'bg-[#7C3AED] text-white'
       : 'bg-[#F5F7F9] dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E8EAED] dark:hover:bg-[#161B22]'
     }`}
    >
     Toutes
    </button>
    {categories.map((cat) => (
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

   {/* Integrations Grid */}
   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {filteredIntegrations.map((integration) => {
     const isClickable = integration.status !== 'coming_soon' && integration.href
     const cardClassName = `bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5 transition-all ${
      isClickable
       ? 'hover:border-[#7C3AED] dark:hover:border-[#58A6FF] hover:shadow-md cursor-pointer'
       : 'opacity-70'
     }`

     const cardContent = (
      <>
       <div className="flex items-start gap-4">
        <div
         className={`w-12 h-12 rounded-[14px] flex items-center justify-center ${
          integration.status === 'connected'
           ? 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400'
           : 'bg-[#F5F7F9] dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E]'
         }`}
        >
         {integration.icon}
        </div>
        <div className="flex-1 min-w-0">
         <div className="flex items-center justify-between gap-2 mb-1">
          <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
           {integration.name}
          </h3>
          {getStatusBadge(integration.status)}
         </div>
         <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
          {integration.description}
         </p>
        </div>
       </div>
       {isClickable && (
        <div className="mt-4 flex items-center justify-end gap-2 text-sm font-medium text-[#7C3AED] dark:text-[#58A6FF]">
         <span>Configurer</span>
         <ArrowRight className="w-4 h-4" />
        </div>
       )}
      </>
     )

     return isClickable && integration.href ? (
      <Link key={integration.id} href={integration.href} className={cardClassName}>
       {cardContent}
      </Link>
     ) : (
      <div key={integration.id} className={cardClassName}>
       {cardContent}
      </div>
     )
    })}
   </div>

   {/* API Section */}
   <div className="mt-8">
    <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
     API et Developpement
    </h2>
    <Link
     href="/settings/integrations/api-keys"
     className="block bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 hover:border-[#7C3AED] dark:hover:border-[#58A6FF] transition-colors group"
    >
     <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-[14px] bg-[#0D1117] dark:bg-[#F5F7F9] flex items-center justify-center">
       <Key className="w-6 h-6 text-white dark:text-[#0D1117]" />
      </div>
      <div className="flex-1">
       <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
        Cles API & Webhooks
       </h3>
       <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-3">
        Généréz des cles API et configurez des webhooks pour integrer ProspectHub
       </p>
       <span className="inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED] dark:text-[#58A6FF] group-hover:gap-3 transition-all">
        Gerer les cles
        <ArrowRight className="w-4 h-4" />
       </span>
      </div>
     </div>
    </Link>
   </div>
  </div>
 )
}
