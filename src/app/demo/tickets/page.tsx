'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useDemo } from '@/components/demo/DemoProvider'

const DEMO_TICKETS = [
  {
    id: 1,
    reference: 'TKT-2026-001',
    subject: 'Probleme de connexion a l\'application',
    client: 'Marie Dupont',
    company: 'TechCorp SAS',
    priority: 'high' as const,
    status: 'open' as const,
    category: 'technique',
    created_at: '2026-12-20T10:30:00',
  },
  {
    id: 2,
    reference: 'TKT-2026-002',
    subject: 'Question sur la facturation',
    client: 'Pierre Martin',
    company: 'ConseilPro',
    priority: 'medium' as const,
    status: 'in_progress' as const,
    category: 'facturation',
    created_at: '2026-12-19T14:15:00',
  },
  {
    id: 3,
    reference: 'TKT-2026-003',
    subject: 'Demande de fonctionnalite export PDF',
    client: 'Sophie Bernard',
    company: 'AgenceDigitale',
    priority: 'low' as const,
    status: 'pending' as const,
    category: 'fonctionnalite',
    created_at: '2026-12-18T09:00:00',
  },
  {
    id: 4,
    reference: 'TKT-2026-004',
    subject: 'Bug affichage sur mobile',
    client: 'Claire Moreau',
    company: 'StartupLab',
    priority: 'urgent' as const,
    status: 'open' as const,
    category: 'technique',
    created_at: '2026-12-20T08:45:00',
  },
  {
    id: 5,
    reference: 'TKT-2026-005',
    subject: 'Integration API externe',
    client: 'Thomas Garcia',
    company: 'BuildTech',
    priority: 'medium' as const,
    status: 'resolved' as const,
    category: 'integration',
    created_at: '2026-12-15T16:30:00',
  },
]

const PRIORITY_STYLES = {
  low: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]', label: 'Basse' },
  medium: { bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]', label: 'Moyenne' },
  high: { bg: 'bg-[#FFEBEE]', text: 'text-[#C62828]', label: 'Haute' },
  urgent: { bg: 'bg-[#C62828]', text: 'text-white', label: 'Urgent' },
}

const STATUS_STYLES = {
  open: { bg: 'bg-[#E3F2FD]', text: 'text-[#1565C0]', label: 'Ouvert' },
  in_progress: { bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]', label: 'En cours' },
  pending: { bg: 'bg-[#F3E5F5]', text: 'text-[#7B1FA2]', label: 'En attente' },
  resolved: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]', label: 'Resolu' },
  closed: { bg: 'bg-[#F5F5F5]', text: 'text-[#616161]', label: 'Ferme' },
}

export default function DemoTicketsPage() {
  const { triggerAction } = useDemo()
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const openCount = DEMO_TICKETS.filter(t => t.status === 'open').length
  const inProgressCount = DEMO_TICKETS.filter(t => ['in_progress', 'pending'].includes(t.status)).length
  const resolvedCount = DEMO_TICKETS.filter(t => ['resolved', 'closed'].includes(t.status)).length

  const filteredTickets = DEMO_TICKETS.filter(ticket => {
    const matchesStatus = filterStatus === 'all' ||
      (filterStatus === 'active' && ['open', 'pending', 'in_progress'].includes(ticket.status)) ||
      (filterStatus === 'resolved' && ['resolved', 'closed'].includes(ticket.status)) ||
      ticket.status === filterStatus
    const searchText = `${ticket.reference} ${ticket.subject} ${ticket.client} ${ticket.company}`.toLowerCase()
    return matchesStatus && searchText.includes(searchQuery.toLowerCase())
  })

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Tickets</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Gerez les demandes de support client (mode demo)</p>
        </div>
        <button
          onClick={() => triggerAction('create_ticket')}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nouveau ticket
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[14px] bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#4E525A] dark:text-[#8B949E]" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">{openCount}</p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Ouverts</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[14px] bg-[#E3F2FD] dark:bg-[#1565C0]/10 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#1565C0]" aria-hidden="true">
                <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">{inProgressCount}</p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">En cours</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[14px] bg-[#E8F5E9] dark:bg-[#147A3A]/10 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#147A3A]" aria-hidden="true">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">{resolvedCount}</p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Resolus</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="search"
            placeholder="Rechercher un ticket..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 text-sm bg-white dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-[#0D0F14] dark:text-[#E6EDF3]"
          />
        </div>
        <div className="flex gap-2">
          {[
            { id: 'all', label: 'Tous' },
            { id: 'active', label: 'Actifs' },
            { id: 'resolved', label: 'Resolus' },
          ].map((filter) => (
            <button
              key={filter.id}
              type="button"
              data-demo-safe
              onClick={() => setFilterStatus(filter.id)}
              className={`px-4 py-2 text-sm font-medium rounded-[10px] transition-colors ${
                filterStatus === filter.id
                  ? 'bg-[#7C3AED] text-white'
                  : 'bg-white dark:bg-[#161B22] text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tickets Table */}
      <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Reference</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Sujet</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase hidden md:table-cell">Client</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Priorite</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Statut</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase hidden lg:table-cell">Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map((ticket) => {
                const priorityStyle = PRIORITY_STYLES[ticket.priority]
                const statusStyle = STATUS_STYLES[ticket.status]
                return (
                  <tr
                    key={ticket.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Voir ticket ${ticket.subject}`}
                    onClick={() => triggerAction('view_ticket')}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerAction('view_ticket'); } }}
                    className="border-b border-[#E2E4E6] dark:border-[#30363D] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors cursor-pointer"
                  >
                    <td className="px-4 py-3">
                      <span className="text-sm font-mono text-[#7C3AED]">{ticket.reference}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{ticket.subject}</span>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div>
                        <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{ticket.client}</p>
                        <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">{ticket.company}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${priorityStyle.bg} ${priorityStyle.text}`}>
                        {priorityStyle.label}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${statusStyle.bg} ${statusStyle.text}`}>
                        {statusStyle.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                        {ticket.created_at.split('T')[0].split('-').reverse().join('/')}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-6 p-4 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px]">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          En mode demo, les actions sur les tickets sont limitees.
          <Link href="/auth/register" className="text-[#7C3AED] hover:underline ml-1">
            Creez un compte
          </Link> pour gerer vos tickets support.
        </p>
      </div>
    </div>
  )
}
