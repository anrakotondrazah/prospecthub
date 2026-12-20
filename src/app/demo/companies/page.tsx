'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatedCheckbox } from '@/components/ui/buttons'

type CompanyStatus = 'client' | 'prospect' | 'partner'

interface DemoCompany {
  id: number
  name: string
  sector: string
  revenue: number
  employees: number
  status: CompanyStatus
  website: string
}

const DEMO_COMPANIES: DemoCompany[] = [
  { id: 1, name: 'TechCorp SAS', sector: 'Technologie', revenue: 2500000, employees: 45, status: 'client', website: 'techcorp.fr' },
  { id: 2, name: 'ConseilPro', sector: 'Conseil', revenue: 850000, employees: 12, status: 'prospect', website: 'conseilpro.com' },
  { id: 3, name: 'AgenceDigitale', sector: 'Marketing', revenue: 1200000, employees: 25, status: 'client', website: 'agencedigitale.fr' },
  { id: 4, name: 'InnovCorp', sector: 'R&D', revenue: 3200000, employees: 78, status: 'prospect', website: 'innovcorp.com' },
  { id: 5, name: 'StartupLab', sector: 'Incubateur', revenue: 500000, employees: 8, status: 'partner', website: 'startuplab.io' },
  { id: 6, name: 'BuildTech', sector: 'Construction', revenue: 4500000, employees: 120, status: 'client', website: 'buildtech.fr' },
]

const STATUS_STYLES: Record<CompanyStatus, { bg: string; text: string; label: string }> = {
  client: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]', label: 'Client' },
  prospect: { bg: 'bg-[#E3F2FD]', text: 'text-[#1565C0]', label: 'Prospect' },
  partner: { bg: 'bg-[#F3E5F5]', text: 'text-[#7B1FA2]', label: 'Partenaire' },
}

const TABS = [
  { id: 'all', label: 'Toutes' },
  { id: 'client', label: 'Clients' },
  { id: 'prospect', label: 'Prospects' },
  { id: 'partner', label: 'Partenaires' },
]

export default function DemoCompaniesPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCompanies = DEMO_COMPANIES.filter((company) => {
    const matchesTab = activeTab === 'all' || company.status === activeTab
    const searchLower = searchQuery.toLowerCase()
    const matchesSearch = company.name.toLowerCase().includes(searchLower) ||
      company.sector.toLowerCase().includes(searchLower)
    return matchesTab && matchesSearch
  })

  const allSelected = filteredCompanies.length > 0 && filteredCompanies.every(c => selectedIds.has(c.id))

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(filteredCompanies.map(c => c.id)))
    }
  }

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const formatRevenue = (value: number) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value)
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Entreprises</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Base de donnees de vos entreprises (mode demo)</p>
        </div>
        <div className="flex gap-2">
          <button
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#161B22] transition-colors text-[#0D0F14] dark:text-[#E6EDF3]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Exporter
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Nouvelle entreprise
          </button>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
        {/* Tabs */}
        <div className="flex items-center gap-1 px-4 pt-4 border-b border-[#E2E4E6] dark:border-[#30363D] overflow-x-auto">
          {TABS.map((tab) => {
            const count = tab.id === 'all'
              ? DEMO_COMPANIES.length
              : DEMO_COMPANIES.filter(c => c.status === tab.id).length
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={activeTab === tab.id}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-[#0D0F14] dark:text-[#E6EDF3] border-[#7C3AED]'
                    : 'text-[#4E525A] dark:text-[#8B949E] border-transparent hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
                }`}
              >
                {tab.label}
                <span className={`px-1.5 py-0.5 text-xs rounded ${
                  activeTab === tab.id ? 'bg-[#7C3AED] text-white' : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E]'
                }`}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Search */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#E2E4E6] dark:border-[#30363D]">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="search"
              aria-label="Rechercher une entreprise"
              placeholder="Rechercher..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 h-9 pl-9 pr-3 text-sm bg-[#F5F7F9] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-[#0D0F14] dark:text-[#E6EDF3]"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                <th scope="col" className="w-12 px-4 py-3">
                  <AnimatedCheckbox
                    id="demo-select-all-companies"
                    aria-label="Selectionner toutes les entreprises"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Nom</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Secteur</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase hidden md:table-cell">CA</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase hidden lg:table-cell">Effectif</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Statut</th>
              </tr>
            </thead>
            <tbody>
              {filteredCompanies.map((company) => {
                const statusStyle = STATUS_STYLES[company.status]
                return (
                  <tr key={company.id} className="border-b border-[#E2E4E6] dark:border-[#30363D] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors">
                    <td className="px-4 py-3">
                      <AnimatedCheckbox
                        id={`demo-company-${company.id}`}
                        aria-label={`Selectionner ${company.name}`}
                        checked={selectedIds.has(company.id)}
                        onChange={() => toggleSelect(company.id)}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" aria-hidden="true">
                            <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                        </div>
                        <div>
                          <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{company.name}</span>
                          <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">{company.website}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#4E525A] dark:text-[#8B949E]">{company.sector}</td>
                    <td className="px-4 py-3 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] hidden md:table-cell">
                      {formatRevenue(company.revenue)}
                    </td>
                    <td className="px-4 py-3 text-sm text-[#4E525A] dark:text-[#8B949E] hidden lg:table-cell">
                      {company.employees} personnes
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${statusStyle.bg} ${statusStyle.text}`}>
                        {statusStyle.label}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-[#E2E4E6] dark:border-[#30363D]">
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">{filteredCompanies.length} entreprises</p>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-6 p-4 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px]">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          En mode demo, les modifications ne sont pas sauvegardees.
          <Link href="/auth/register" className="text-[#7C3AED] hover:underline ml-1">
            Creez un compte
          </Link> pour gerer vos entreprises.
        </p>
      </div>
    </div>
  )
}
