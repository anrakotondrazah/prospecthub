'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useDemo } from '@/components/demo/DemoProvider'

type FormStatus = 'all' | 'draft' | 'published'

interface DemoForm {
  id: number
  name: string
  description: string
  status: 'draft' | 'published'
  submissions: number
  slug: string
  created_at: string
}

const DEMO_FORMS: DemoForm[] = [
  {
    id: 1,
    name: 'Formulaire de contact',
    description: 'Formulaire principal du site web',
    status: 'published',
    submissions: 47,
    slug: 'contact',
    created_at: '2026-11-15',
  },
  {
    id: 2,
    name: 'Demande de devis',
    description: 'Formulaire pour les demandes commerciales',
    status: 'published',
    submissions: 23,
    slug: 'devis',
    created_at: '2026-11-20',
  },
  {
    id: 3,
    name: 'Inscription newsletter',
    description: 'Capture emails pour la newsletter',
    status: 'published',
    submissions: 156,
    slug: 'newsletter',
    created_at: '2026-10-05',
  },
  {
    id: 4,
    name: 'Enquete satisfaction',
    description: 'Formulaire NPS pour les clients',
    status: 'draft',
    submissions: 0,
    slug: 'nps',
    created_at: '2026-12-10',
  },
]

const STATUS_STYLES = {
  draft: { bg: 'bg-[#F5F7F9] dark:bg-[#21262D]', text: 'text-[#4E525A] dark:text-[#8B949E]', label: 'Brouillon', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
  published: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]', label: 'Publie', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
}

export default function DemoFormsPage() {
  const { triggerAction } = useDemo()
  const [filter, setFilter] = useState<FormStatus>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const stats = useMemo(() => ({
    total: DEMO_FORMS.length,
    draft: DEMO_FORMS.filter(f => f.status === 'draft').length,
    published: DEMO_FORMS.filter(f => f.status === 'published').length,
  }), [])

  const filteredForms = useMemo(() => {
    let result = DEMO_FORMS
    if (filter !== 'all') {
      result = result.filter(f => f.status === filter)
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(f =>
        f.name.toLowerCase().includes(query) ||
        f.description.toLowerCase().includes(query)
      )
    }
    return result
  }, [filter, searchQuery])

  const tabs = [
    { id: 'all' as const, label: 'Tous', count: stats.total },
    { id: 'published' as const, label: 'Publies', count: stats.published },
    { id: 'draft' as const, label: 'Brouillons', count: stats.draft },
  ]

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Formulaires</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Creez et gerez vos formulaires de capture (mode demo)</p>
        </div>
        <button
          onClick={() => triggerAction('create_form')}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nouveau formulaire
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Total</p>
          <span className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{stats.total}</span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Publies</p>
          <span className="text-xl font-semibold text-[#147A3A]">{stats.published}</span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Brouillons</p>
          <span className="text-xl font-semibold text-[#4E525A] dark:text-[#8B949E]">{stats.draft}</span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
        {/* Tabs */}
        <div className="flex items-center gap-1 px-4 pt-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              data-demo-safe
              onClick={() => setFilter(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                filter === tab.id
                  ? 'text-[#0D0F14] dark:text-[#E6EDF3] border-[#7C3AED]'
                  : 'text-[#4E525A] dark:text-[#8B949E] border-transparent hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
              }`}
            >
              {tab.label}
              <span className={`px-1.5 py-0.5 text-xs rounded ${
                filter === tab.id ? 'bg-[#7C3AED] text-white' : 'bg-[#F5F7F9] dark:bg-[#21262D]'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="p-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="search"
              data-demo-safe
              placeholder="Rechercher un formulaire..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-80 h-9 pl-9 pr-3 text-sm bg-[#F5F7F9] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-[#0D0F14] dark:text-[#E6EDF3]"
            />
          </div>
        </div>

        {/* Forms Grid */}
        <div className="p-4 grid gap-4 md:grid-cols-2">
          {filteredForms.map((form) => {
            const style = STATUS_STYLES[form.status]
            return (
              <button
                key={form.id}
                className="bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] p-4 border border-[#E2E4E6] dark:border-[#30363D] hover:border-[#7C3AED] transition-colors cursor-pointer text-left w-full"
                onClick={() => triggerAction('edit_form')}
                aria-label={`Voir formulaire ${form.name}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <polyline points="10 9 9 9 8 9" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{form.name}</h3>
                      <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">/f/{form.slug}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded ${style.bg} ${style.text}`}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d={style.icon} />
                    </svg>
                    {style.label}
                  </span>
                </div>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3 line-clamp-2">{form.description}</p>
                <div className="flex items-center justify-between text-xs text-[#4E525A] dark:text-[#8B949E]">
                  <span>{form.submissions} soumissions</span>
                  <span>Cree le {form.created_at.split('-').reverse().join('/')}</span>
                </div>
              </button>
            )
          })}
        </div>

        {filteredForms.length === 0 && (
          <div className="p-8 text-center text-[#4E525A] dark:text-[#8B949E]">
            Aucun formulaire trouve
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="mt-6 p-4 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          Creez votre compte pour creer des formulaires et collecter des leads.
          <Link href="/auth/register" className="text-[#7C3AED] hover:underline ml-1">
            Commencer gratuitement
          </Link>
        </p>
      </div>
    </div>
  )
}
