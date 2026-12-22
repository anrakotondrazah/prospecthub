'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useDemo } from '@/components/demo/DemoProvider'

type DemoList = {
  id: number
  name: string
  description: string | null
  type: 'static' | 'dynamic'
  member_count: number
  created_at: string
  updated_at: string
}

const DEMO_LISTS: DemoList[] = [
  {
    id: 1,
    name: 'Leads chauds Q4',
    description: 'Prospects avec score > 8 et activite recente',
    type: 'dynamic',
    member_count: 24,
    created_at: '2026-11-15T10:00:00Z',
    updated_at: '2026-12-18T14:30:00Z',
  },
  {
    id: 2,
    name: 'Clients Premium',
    description: 'Clients avec CA > 10K annuel',
    type: 'static',
    member_count: 12,
    created_at: '2026-10-01T09:00:00Z',
    updated_at: '2026-12-10T11:00:00Z',
  },
  {
    id: 3,
    name: 'Prospects tech',
    description: 'Entreprises secteur IT/SaaS',
    type: 'dynamic',
    member_count: 156,
    created_at: '2026-09-20T16:00:00Z',
    updated_at: '2026-12-19T08:45:00Z',
  },
  {
    id: 4,
    name: 'Newsletter subscribers',
    description: null,
    type: 'static',
    member_count: 892,
    created_at: '2026-06-01T12:00:00Z',
    updated_at: '2026-12-15T10:00:00Z',
  },
]

export default function DemoListsPage() {
  const { triggerAction } = useDemo()
  const [searchQuery, setSearchQuery] = useState('')

  const filteredLists = DEMO_LISTS.filter(list =>
    list.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    list.description?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Listes</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Organisez vos leads en listes statiques ou dynamiques (mode demo)
          </p>
        </div>
        <button
          onClick={() => triggerAction('create_list')}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Creer une liste
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#0D0F14] dark:text-[#E6EDF3]" aria-hidden="true">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{DEMO_LISTS.length}</p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Total listes</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-[#E8F5E9] dark:bg-[#147A3A]/20 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#147A3A" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                {DEMO_LISTS.filter(l => l.type === 'static').length}
              </p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Listes statiques</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-[#E3F2FD] dark:bg-[#1565C0]/20 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2" aria-hidden="true">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                {DEMO_LISTS.filter(l => l.type === 'dynamic').length}
              </p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Listes dynamiques</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E]"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Rechercher une liste..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] transition-colors"
          />
        </div>
      </div>

      {/* Lists Table */}
      <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wide">
                Nom
              </th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wide">
                Type
              </th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wide">
                Membres
              </th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wide hidden md:table-cell">
                Cree le
              </th>
              <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wide hidden lg:table-cell">
                Mis a jour
              </th>
              <th className="w-12 px-5 py-3.5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
            {filteredLists.map((list) => (
              <tr key={list.id} className="hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors">
                <td className="px-5 py-4">
                  <button
                    onClick={() => triggerAction('view_list')}
                    className="text-left"
                  >
                    <p className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] hover:text-[#7C3AED]">{list.name}</p>
                    {list.description && (
                      <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mt-0.5 line-clamp-1">{list.description}</p>
                    )}
                  </button>
                </td>
                <td className="px-5 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium ${
                    list.type === 'static'
                      ? 'bg-[#E8F5E9] dark:bg-[#147A3A]/20 text-[#147A3A]'
                      : 'bg-[#E3F2FD] dark:bg-[#1565C0]/20 text-[#1565C0]'
                  }`}>
                    {list.type === 'static' ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                    ) : (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                    )}
                    {list.type === 'static' ? 'Statique' : 'Dynamique'}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span className="text-[#0D0F14] dark:text-[#E6EDF3] font-medium">{list.member_count}</span>
                </td>
                <td className="px-5 py-4 text-sm text-[#4E525A] dark:text-[#8B949E] hidden md:table-cell">
                  {formatDate(list.created_at)}
                </td>
                <td className="px-5 py-4 text-sm text-[#4E525A] dark:text-[#8B949E] hidden lg:table-cell">
                  {formatDate(list.updated_at)}
                </td>
                <td className="px-5 py-4">
                  <button
                    onClick={() => triggerAction('view_list')}
                    className="text-[#4E525A] dark:text-[#8B949E] hover:text-[#7C3AED] transition-colors"
                    aria-label={`Ouvrir la liste ${list.name}`}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CTA */}
      <div className="mt-6 p-4 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px]">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          En mode demo, les listes sont en lecture seule.
          <Link href="/auth/register" className="text-[#7C3AED] hover:underline ml-1">
            Creez un compte
          </Link> pour gerer vos propres listes.
        </p>
      </div>
    </div>
  )
}
