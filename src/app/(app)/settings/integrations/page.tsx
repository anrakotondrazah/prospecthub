'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import {
 Key,
 Store,
 ArrowRight,
 CheckCircle2,
 Clock,
 Mail,
 Calendar,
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
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white dark:bg-[#0D1117]">
    <Image src="/logos/sendgrid.svg" alt="Resend" width={32} height={32} className="object-contain" />
   </div>
  ),
  status: 'disconnected',
  category: 'email',
  href: '/settings/integrations/email',
 },
 {
  id: 'smtp',
  name: 'Serveur SMTP',
  description: 'Configurez votre propre serveur email',
  icon: (
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white dark:bg-[#0D1117]">
    <Image src="/logos/gmail-symbol.svg" alt="SMTP" width={32} height={32} className="object-contain" />
   </div>
  ),
  status: 'coming_soon',
  category: 'email',
  href: '/settings/integrations/email',
 },
 {
  id: 'google_calendar',
  name: 'Google Calendar',
  description: 'Synchronisez vos reunions et disponibilites',
  icon: (
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white dark:bg-[#0D1117]">
    <Image src="/logos/calendly.svg" alt="Google Calendar" width={32} height={32} className="object-contain" />
   </div>
  ),
  status: 'disconnected',
  category: 'calendar',
  href: '/settings/integrations/calendar',
 },
 {
  id: 'outlook_calendar',
  name: 'Outlook Calendar',
  description: 'Integrez votre calendrier Microsoft',
  icon: (
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white dark:bg-[#0D1117]">
    <Image src="/logos/outlook.svg" alt="Outlook" width={32} height={32} className="object-contain" />
   </div>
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
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white dark:bg-[#0D1117]">
    <Image src="/logos/slack-symbol.svg" alt="Slack" width={32} height={32} className="object-contain" />
   </div>
  ),
  status: 'coming_soon',
  category: 'communication',
 },
 {
  id: 'webhooks',
  name: 'Webhooks',
  description: 'Envoyez des donnees vers vos applications',
  icon: (
   <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" />
    <path d="m6 17 3.13-5.78c.53-.97.43-2.21-.26-3.1a4 4 0 0 1 6.42-4.73" />
    <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8H12" />
   </svg>
  ),
  status: 'disconnected',
  category: 'automation',
  href: '/settings/integrations/api-keys',
 },
 {
  id: 'zapier',
  name: 'Zapier',
  description: 'Connectez 5000+ applications',
  icon: (
   <div className="w-8 h-8 rounded-[10px] flex items-center justify-center overflow-hidden bg-white dark:bg-[#0D1117]">
    <Image src="/logos/zapier-symbol.svg" alt="Zapier" width={32} height={32} className="object-contain" />
   </div>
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
  description: 'Cles, endpoints',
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
      Connecte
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
    description="Connectez ProspectHub a vos outils favoris"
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
        Generez des cles API et configurez des webhooks pour integrer ProspectHub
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
