'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FillButton, AnimatedCheckbox } from '@/components/ui/buttons'
import { useDemo } from '@/components/demo/DemoProvider'

interface DemoCompany {
  id: number
  siret: string
  company_name: string
  naf_code: string
  naf_label: string
  address_city: string
  address_postal_code: string
  phone: string
  email: string
  employees_range: string
  is_rge: boolean
  quality_score: number
  unlocked: boolean
}

const DEMO_COMPANIES: DemoCompany[] = [
  { id: 1, siret: '44306184100047', company_name: 'EcoRenov Solutions', naf_code: '43.22A', naf_label: 'Travaux de plomberie', address_city: 'Lyon', address_postal_code: '69003', phone: '04 72 XX XX XX', email: 'contact@ecorenov.fr', employees_range: '10-49', is_rge: true, quality_score: 92, unlocked: false },
  { id: 2, siret: '50312847600023', company_name: 'ThermoConfort SARL', naf_code: '43.22A', naf_label: 'Installation chauffage', address_city: 'Marseille', address_postal_code: '13008', phone: '04 91 XX XX XX', email: 'info@thermoconfort.fr', employees_range: '20-49', is_rge: true, quality_score: 87, unlocked: false },
  { id: 3, siret: '81294756300012', company_name: 'Digital Services Pro', naf_code: '62.01Z', naf_label: 'Programmation informatique', address_city: 'Paris', address_postal_code: '75008', phone: '01 42 XX XX XX', email: 'hello@dsp.fr', employees_range: '5-9', is_rge: false, quality_score: 78, unlocked: false },
  { id: 4, siret: '33298174500089', company_name: 'IsoTech France', naf_code: '43.29A', naf_label: 'Travaux d\'isolation', address_city: 'Bordeaux', address_postal_code: '33000', phone: '05 56 XX XX XX', email: 'contact@isotech.fr', employees_range: '50-99', is_rge: true, quality_score: 65, unlocked: false },
  { id: 5, siret: '91847362500034', company_name: 'SolairePlus', naf_code: '43.21A', naf_label: 'Installation electrique', address_city: 'Toulouse', address_postal_code: '31000', phone: '05 61 XX XX XX', email: 'info@solaireplus.fr', employees_range: '10-19', is_rge: true, quality_score: 54, unlocked: false },
  { id: 6, siret: '72918364500078', company_name: 'Artisan Menuiserie', naf_code: '43.32A', naf_label: 'Menuiserie bois', address_city: 'Nantes', address_postal_code: '44000', phone: '02 40 XX XX XX', email: 'contact@artisan-menu.fr', employees_range: '1-4', is_rge: false, quality_score: 42, unlocked: false },
]

const SCORE_BADGES: Record<string, { label: string; bg: string; text: string }> = {
  hot: { label: 'Chaud', bg: 'bg-[#FFEBEE] dark:bg-[#C62828]/10', text: 'text-[#C62828]' },
  warm: { label: 'Tiede', bg: 'bg-[#FFF3E0] dark:bg-[#E65100]/10', text: 'text-[#E65100]' },
  cold: { label: 'Froid', bg: 'bg-[#F5F5F5] dark:bg-[#616161]/10', text: 'text-[#616161] dark:text-[#9CA3AF]' },
}

function getScoreTier(score: number): 'hot' | 'warm' | 'cold' {
  if (score >= 80) return 'hot'
  if (score >= 50) return 'warm'
  return 'cold'
}

function getCreditCost(score: number): number {
  if (score >= 80) return 3
  if (score >= 50) return 2
  return 1
}

export default function DemoBaseEntreprisesPage() {
  const { triggerAction } = useDemo()
  const [filters, setFilters] = useState({ search: '', city: '', isRge: false })
  const [unlockedIds, setUnlockedIds] = useState<Set<number>>(new Set())
  const creditsBalance = 25

  const filteredCompanies = DEMO_COMPANIES.filter((c) => {
    if (filters.isRge && !c.is_rge) return false
    if (filters.city && !c.address_city.toLowerCase().includes(filters.city.toLowerCase())) return false
    if (filters.search && !c.company_name.toLowerCase().includes(filters.search.toLowerCase())) return false
    return true
  })

  const handleUnlock = (company: DemoCompany) => {
    triggerAction('unlock_lead')
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
            Base Entreprises
          </h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            {DEMO_COMPANIES.length.toLocaleString('fr-FR')} entreprises enrichies disponibles (mode demo)
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-[#F5F7F9] dark:bg-[#21262D] rounded-[10px]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#4E525A] dark:text-[#8B949E]" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{creditsBalance} credits</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] mb-4">
        <div className="p-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              placeholder="Rechercher une entreprise..."
              value={filters.search}
              onChange={(e) => setFilters(f => ({ ...f, search: e.target.value }))}
              data-demo-safe
              className="flex-1 min-w-[200px] px-3 py-2 text-sm border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
            />
            <input
              type="text"
              placeholder="Ville..."
              value={filters.city}
              onChange={(e) => setFilters(f => ({ ...f, city: e.target.value }))}
              data-demo-safe
              className="w-[150px] px-3 py-2 text-sm border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20"
            />
            <div className="flex items-center px-3 py-2 bg-[#F5F7F9] dark:bg-[#21262D] rounded-[10px]">
              <AnimatedCheckbox
                checked={filters.isRge}
                onChange={(checked) => setFilters(f => ({ ...f, isRge: checked }))}
                id="rge-filter"
              />
              <label htmlFor="rge-filter" className="ml-2 text-sm text-[#0D0F14] dark:text-[#E6EDF3]">RGE uniquement</label>
            </div>
          </div>
        </div>
      </div>

      {/* Info banner */}
      <div className="bg-[#E3F2FD] dark:bg-[#1565C0]/10 text-[#1565C0] p-4 rounded-[14px] mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <span className="text-sm">
            Cette page affiche la marketplace d&apos;entreprises enrichies. Pour voir vos propres entreprises, consultez{' '}
            <Link href="/demo/companies" className="font-semibold underline hover:no-underline" data-demo-nav>Entreprises</Link>.
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F7F9] dark:bg-[#21262D]">
                <th className="text-left text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wider px-4 py-3">Entreprise</th>
                <th className="text-left text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wider px-4 py-3">Ville</th>
                <th className="text-left text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wider px-4 py-3">Secteur</th>
                <th className="text-left text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wider px-4 py-3">Score</th>
                <th className="text-left text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wider px-4 py-3">Contact</th>
                <th className="text-right text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wider px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCompanies.map((company) => {
                const tier = getScoreTier(company.quality_score)
                const badge = SCORE_BADGES[tier]
                const cost = getCreditCost(company.quality_score)
                const isUnlocked = unlockedIds.has(company.id)

                return (
                  <tr key={company.id} className="border-b border-[#E2E4E6] dark:border-[#30363D] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors">
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] text-sm">{company.company_name}</p>
                        <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">SIRET: {company.siret}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                        {company.address_city} ({company.address_postal_code.slice(0, 2)})
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {company.is_rge && (
                          <span className="inline-flex px-1.5 py-0.5 text-xs font-semibold uppercase rounded bg-[#E8F5E9] text-[#147A3A]">
                            RGE
                          </span>
                        )}
                        <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">{company.naf_code}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-[#E2E4E6] dark:bg-[#30363D] rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              tier === 'hot' ? 'bg-[#C62828]' :
                              tier === 'warm' ? 'bg-[#E65100]' : 'bg-[#9BA0A6]'
                            }`}
                            style={{ width: `${company.quality_score}%` }}
                          />
                        </div>
                        <span className={`inline-flex px-1.5 py-0.5 text-xs font-semibold uppercase rounded ${badge.bg} ${badge.text}`}>
                          {badge.label}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {isUnlocked ? (
                        <div className="text-sm">
                          <p className="text-[#0D0F14] dark:text-[#E6EDF3]">{company.phone}</p>
                          <p className="text-[#4E525A] dark:text-[#8B949E] text-xs">{company.email}</p>
                        </div>
                      ) : (
                        <span className="text-xs text-[#4E525A] dark:text-[#8B949E] italic">Ajouter pour voir</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {isUnlocked ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#147A3A] bg-[#E8F5E9] rounded-full">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          Dans vos leads
                        </span>
                      ) : (
                        <FillButton
                          onClick={() => handleUnlock(company)}
                          className="h-8 px-3 text-xs"
                        >
                          <span className="flex items-center gap-1.5">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <line x1="12" y1="5" x2="12" y2="19" />
                              <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            {cost} credit{cost > 1 ? 's' : ''}
                          </span>
                        </FillButton>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-6 p-4 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3">
          Creez un compte pour acceder a la base complete et debloquer des leads
        </p>
        <Link
          href="/auth/register"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          Creer un compte gratuit
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    </div>
  )
}
