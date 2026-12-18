'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatedCheckbox } from '@/components/ui/buttons'
import { MarketingNavbar } from '@/components/layout/MarketingNavbar'
import { MarketingFooter } from '@/components/layout/MarketingFooter'

const DEMO_LEADS = [
 { id: 1, first_name: 'Marie', last_name: 'Dupont', email: 'marie.dupont@techcorp.fr', company: 'TechCorp SAS', status: 'qualified', score: 9, is_hot: true, source: 'LinkedIn' },
 { id: 2, first_name: 'Pierre', last_name: 'Martin', email: 'p.martin@conseilpro.com', company: 'ConseilPro', status: 'new', score: 7, is_hot: false, source: 'Site web' },
 { id: 3, first_name: 'Sophie', last_name: 'Bernard', email: 'sophie.b@agencedigitale.fr', company: 'AgenceDigitale', status: 'contacted', score: 8, is_hot: true, source: 'Referral' },
 { id: 4, first_name: 'Jean', last_name: 'Leroy', email: 'j.leroy@innovcorp.com', company: 'InnovCorp', status: 'new', score: 5, is_hot: false, source: 'Google Ads' },
 { id: 5, first_name: 'Claire', last_name: 'Moreau', email: 'claire.moreau@startuplab.io', company: 'StartupLab', status: 'qualified', score: 9, is_hot: true, source: 'Salon' },
 { id: 6, first_name: 'Thomas', last_name: 'Garcia', email: 't.garcia@buildtech.fr', company: 'BuildTech', status: 'nurturing', score: 6, is_hot: false, source: 'Site web' },
 { id: 7, first_name: 'Emma', last_name: 'Petit', email: 'emma.petit@dataflow.com', company: 'DataFlow', status: 'new', score: 4, is_hot: false, source: 'LinkedIn' },
 { id: 8, first_name: 'Lucas', last_name: 'Roux', email: 'l.roux@greenenergie.fr', company: 'GreenEnergie', status: 'contacted', score: 7, is_hot: false, source: 'Pappers' },
]

const DEMO_STATS = {
 total: 847,
 new: 124,
 qualified: 89,
 hot: 23,
}

const TABS = [
 { id: 'all', label: 'Tous', count: DEMO_LEADS.length },
 { id: 'new', label: 'Nouveaux', count: DEMO_LEADS.filter(l => l.status === 'new').length },
 { id: 'hot', label: 'Chauds', count: DEMO_LEADS.filter(l => l.is_hot).length },
 { id: 'qualified', label: 'Qualifiés', count: DEMO_LEADS.filter(l => l.status === 'qualified').length },
]

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
 new: { bg: 'bg-[#E3F2FD]', text: 'text-[#1565C0]' },
 contacted: { bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]' },
 qualified: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]' },
 nurturing: { bg: 'bg-[#E8EAF6]', text: 'text-[#3949AB]' },
}

const STATUS_LABELS: Record<string, string> = {
 new: 'Nouveau',
 contacted: 'Contacté',
 qualified: 'Qualifié',
 nurturing: 'En maturation',
}

export default function DemoPage() {
 const [activeTab, setActiveTab] = useState('all')
 const [selectedLeads, setSelectedLeads] = useState<number[]>([])
 const [searchQuery, setSearchQuery] = useState('')

 const filteredLeads = DEMO_LEADS.filter((lead) => {
  const matchesTab = activeTab === 'new'
   ? lead.status === 'new'
   : activeTab === 'hot'
    ? lead.is_hot
    : activeTab === 'qualified'
     ? lead.status === 'qualified'
     : true
  const searchText = `${lead.first_name} ${lead.last_name} ${lead.email} ${lead.company}`.toLocaleLowerCase()
  return matchesTab && searchText.includes(searchQuery.trim().toLocaleLowerCase())
 })
 const visibleLeadIds = filteredLeads.map((lead) => lead.id)
 const allVisibleLeadsSelected = visibleLeadIds.length > 0 && visibleLeadIds.every((id) => selectedLeads.includes(id))

 const handleSelectAll = (checked: boolean) => {
  setSelectedLeads((current) => checked
   ? Array.from(new Set([...current, ...visibleLeadIds]))
   : current.filter((id) => !visibleLeadIds.includes(id)))
 }

 return (
  <div className="min-h-screen flex flex-col bg-background">
   <MarketingNavbar />

   <main className="flex-1">
    {/* Demo Banner */}
    <div className="bg-[#7C3AED] text-white py-3 px-4 text-center text-sm">
     <span className="font-semibold">Mode Démo</span>
     <span className="mx-2">-</span>
     <span>Données fictives pour démonstration.</span>
     <Link href="/auth/register" className="ml-3 underline font-medium hover:no-underline">
      Créer un compte gratuit
     </Link>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
     {/* Stats */}
     <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {[
       { label: 'Total leads', value: DEMO_STATS.total },
       { label: 'Nouveaux', value: DEMO_STATS.new },
       { label: 'Qualifiés', value: DEMO_STATS.qualified },
       { label: 'Chauds', value: DEMO_STATS.hot },
      ].map((stat, i) => (
       <div key={i} className="bg-card rounded-[14px] border border-border p-5">
        <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
        <span className="text-3xl font-semibold text-foreground">
         {stat.value}
        </span>
       </div>
      ))}
     </div>

     {/* Leads Header */}
     <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
       <h1 className="text-2xl font-semibold text-foreground mb-1">Leads</h1>
       <p className="text-sm text-muted-foreground">Gérez et suivez vos prospects</p>
      </div>
      <button
       className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#17191F] dark:bg-white dark:text-[#17191F] rounded-[10px] opacity-60 cursor-not-allowed"
       disabled
       title="Créez un compte pour ajouter des leads"
      >
       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <line x1="12" y1="5" x2="12" y2="19" />
        <line x1="5" y1="12" x2="19" y2="12" />
       </svg>
       Nouveau lead
      </button>
     </div>

     {/* Leads Table */}
     <div className="bg-card rounded-[14px] border border-border overflow-hidden">
      {/* Tabs */}
      <div className="flex items-center gap-1 px-4 pt-4 border-b border-border overflow-x-auto">
       {TABS.map((tab) => (
        <button
         type="button"
         key={tab.id}
         onClick={() => setActiveTab(tab.id)}
         aria-pressed={activeTab === tab.id}
         className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
          activeTab === tab.id
           ? 'text-foreground border-[#7C3AED]'
           : 'text-muted-foreground border-transparent hover:text-foreground'
         }`}
        >
         {tab.label}
         <span className={`px-1.5 py-0.5 text-xs rounded ${
          activeTab === tab.id ? 'bg-[#7C3AED] text-white' : 'bg-muted text-muted-foreground'
         }`}>
          {tab.count}
         </span>
        </button>
       ))}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
       <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
         <circle cx="11" cy="11" r="8" />
         <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
         type="search"
         aria-label="Rechercher un prospect"
         placeholder="Rechercher..."
         value={searchQuery}
         onChange={(event) => setSearchQuery(event.target.value)}
         className="w-64 h-9 pl-9 pr-3 text-sm bg-background border border-border rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-foreground placeholder:text-muted-foreground"
        />
       </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
       <table className="w-full">
        <thead>
         <tr className="border-b border-border">
          <th scope="col" className="w-12 px-4 py-3">
           <AnimatedCheckbox
            id="demo-select-visible-leads"
            aria-label="Sélectionner tous les prospects affichés"
            checked={allVisibleLeadsSelected}
            onChange={handleSelectAll}
           />
          </th>
          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Contact</th>
          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Entreprise</th>
          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase hidden md:table-cell">Email</th>
          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Statut</th>
          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase hidden lg:table-cell">Score</th>
          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase hidden lg:table-cell">Source</th>
          <th scope="col" className="w-12 px-4 py-3"><span className="sr-only">Actions</span></th>
         </tr>
        </thead>
        <tbody>
         {filteredLeads.map((lead) => {
          const statusStyle = STATUS_COLORS[lead.status] || STATUS_COLORS.new
          const initials = `${lead.first_name[0]}${lead.last_name[0]}`
          const scoreColor = lead.score >= 8 ? 'bg-[#E8F5E9] text-[#147A3A]' : lead.score >= 5 ? 'bg-[#FFF3E0] text-[#E65100]' : 'bg-[#FFEBEE] text-[#C62828]'

          return (
           <tr key={lead.id} className="border-b border-border hover:bg-muted/50 transition-colors">
            <td className="px-4 py-3">
             <AnimatedCheckbox
              id={`demo-lead-${lead.id}`}
              aria-label={`Sélectionner ${lead.first_name} ${lead.last_name}`}
              checked={selectedLeads.includes(lead.id)}
              onChange={() => setSelectedLeads(prev =>
               prev.includes(lead.id) ? prev.filter(id => id !== lead.id) : [...prev, lead.id]
              )}
             />
            </td>
            <td className="px-4 py-3">
             <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-medium">
               {initials}
              </div>
              <div>
               <span className="font-medium text-foreground">
                {lead.first_name} {lead.last_name}
               </span>
               {lead.is_hot && (
                <span className="ml-2 text-xs text-[#C62828]">Chaud</span>
               )}
              </div>
             </div>
            </td>
            <td className="px-4 py-3 text-muted-foreground">{lead.company}</td>
            <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{lead.email}</td>
            <td className="px-4 py-3">
             <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${statusStyle.bg} ${statusStyle.text}`}>
              {STATUS_LABELS[lead.status] || 'Nouveau'}
             </span>
            </td>
            <td className="px-4 py-3 hidden lg:table-cell">
             <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${scoreColor}`}>
              {lead.score}/10
             </span>
            </td>
            <td className="px-4 py-3 text-muted-foreground hidden lg:table-cell">{lead.source}</td>
            <td className="px-4 py-3">
             <button
              type="button"
              aria-label={`Actions du prospect ${lead.first_name} ${lead.last_name}`}
              disabled
              className="p-1 rounded hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
             >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted-foreground" aria-hidden="true">
               <circle cx="12" cy="12" r="1" />
               <circle cx="12" cy="5" r="1" />
               <circle cx="12" cy="19" r="1" />
              </svg>
             </button>
            </td>
           </tr>
          )
         })}
        </tbody>
       </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-border">
       <p className="text-sm text-muted-foreground">{filteredLeads.length} leads</p>
       <div className="flex items-center gap-2">
        <button type="button" disabled className="px-3 py-1.5 text-sm text-muted-foreground border border-border rounded-[10px] cursor-not-allowed">
         Précédent
        </button>
        <button type="button" disabled className="px-3 py-1.5 text-sm text-muted-foreground border border-border rounded-[10px] cursor-not-allowed">
         Suivant
        </button>
       </div>
      </div>
     </div>

     {/* CTA */}
     <div className="mt-8 p-6 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
      <h2 className="text-xl font-semibold text-foreground mb-2">Prêt à passer en production ?</h2>
      <p className="text-muted-foreground mb-4">Créez votre compte gratuit pour sauvegarder vos données et accéder à toutes les fonctionnalités.</p>
      <Link
       href="/auth/register"
       className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
      >
       Créer un compte gratuit
       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
       </svg>
      </Link>
     </div>
    </div>
   </main>

   <MarketingFooter />
  </div>
 )
}
