'use client'

import { useState } from 'react'
import Link from 'next/link'

type TemplateType = 'email' | 'sms' | 'whatsapp'

type DemoTemplate = {
  id: number
  name: string
  type: TemplateType
  category: string
  subject?: string
  body: string
}

const DEMO_TEMPLATES: DemoTemplate[] = [
  {
    id: 1,
    name: 'Prise de contact initiale',
    type: 'email',
    category: 'Prospection',
    subject: 'Decouvrez comment {{company_name}} peut vous aider',
    body: 'Bonjour {{first_name}},\n\nJe me permets de vous contacter car...',
  },
  {
    id: 2,
    name: 'Relance apres demo',
    type: 'email',
    category: 'Suivi',
    subject: 'Suite a notre demonstration',
    body: 'Bonjour {{first_name}},\n\nSuite a notre echange de {{demo_date}}...',
  },
  {
    id: 3,
    name: 'Rappel RDV SMS',
    type: 'sms',
    category: 'Rappels',
    body: 'Bonjour {{first_name}}, rappel de votre RDV demain a {{meeting_time}}. A bientot!',
  },
  {
    id: 4,
    name: 'Confirmation commande',
    type: 'whatsapp',
    category: 'Transactions',
    body: 'Bonjour {{first_name}}! Votre commande #{{order_id}} est confirmee. Livraison prevue le {{delivery_date}}.',
  },
  {
    id: 5,
    name: 'Newsletter mensuelle',
    type: 'email',
    category: 'Marketing',
    subject: 'Les actualites de {{company_name}} - {{month}}',
    body: 'Bonjour {{first_name}},\n\nVoici les dernieres nouveautes...',
  },
]

const CATEGORIES = ['Tous', 'Prospection', 'Suivi', 'Rappels', 'Transactions', 'Marketing']

const TYPE_CONFIG: Record<TemplateType, { icon: string; label: string; color: string }> = {
  email: { icon: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6', label: 'Email', color: 'bg-blue-100 text-blue-700' },
  sms: { icon: 'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z', label: 'SMS', color: 'bg-green-100 text-green-700' },
  whatsapp: { icon: 'M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z', label: 'WhatsApp', color: 'bg-emerald-100 text-emerald-700' },
}

export default function DemoTemplatesPage() {
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState<TemplateType | 'all'>('all')
  const [filterCategory, setFilterCategory] = useState('Tous')

  const filteredTemplates = DEMO_TEMPLATES.filter((template) => {
    if (search.trim()) {
      const searchLower = search.toLowerCase()
      const matchesSearch =
        template.name.toLowerCase().includes(searchLower) ||
        template.body.toLowerCase().includes(searchLower) ||
        template.subject?.toLowerCase().includes(searchLower)
      if (!matchesSearch) return false
    }
    if (filterType !== 'all' && template.type !== filterType) return false
    if (filterCategory !== 'Tous' && template.category !== filterCategory) return false
    return true
  })

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Templates</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Gerez vos modeles de messages (mode demo)</p>
        </div>
        <button
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nouveau template
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Search */}
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="search"
            placeholder="Rechercher un template..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-9 pr-3 text-sm bg-white dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-[#0D0F14] dark:text-[#E6EDF3]"
          />
        </div>

        {/* Type filter */}
        <div className="flex gap-2">
          {(['all', 'email', 'sms', 'whatsapp'] as const).map((type) => (
            <button
              key={type}
              type="button"
              data-demo-safe
              onClick={() => setFilterType(type)}
              className={`px-3 py-2 text-sm font-medium rounded-[10px] transition-colors ${
                filterType === type
                  ? 'bg-[#7C3AED] text-white'
                  : 'bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D]'
              }`}
            >
              {type === 'all' ? 'Tous' : TYPE_CONFIG[type].label}
            </button>
          ))}
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            data-demo-safe
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors ${
              filterCategory === cat
                ? 'bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/30'
                : 'bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Templates grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTemplates.map((template) => {
          const typeConfig = TYPE_CONFIG[template.type]
          return (
            <div
              key={template.id}
              className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5 hover:border-[#7C3AED]/50 transition-colors group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium rounded-full ${typeConfig.color}`}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d={typeConfig.icon} />
                    </svg>
                    {typeConfig.label}
                  </span>
                  <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">{template.category}</span>
                </div>
                <button
                  className="p-1 rounded hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label={`Options du template ${template.name}`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="1" />
                    <circle cx="12" cy="5" r="1" />
                    <circle cx="12" cy="19" r="1" />
                  </svg>
                </button>
              </div>

              {/* Name */}
              <h3 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">{template.name}</h3>

              {/* Subject (email only) */}
              {template.subject && (
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-2 truncate">
                  Objet: {template.subject}
                </p>
              )}

              {/* Preview */}
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E] line-clamp-2">
                {template.body}
              </p>

              {/* Actions */}
              <div className="flex gap-2 mt-4 pt-4 border-t border-[#E2E4E6] dark:border-[#30363D]">
                <button
                  className="flex-1 px-3 py-2 text-xs font-medium text-[#7C3AED] border border-[#7C3AED]/30 rounded-[10px] hover:bg-[#7C3AED]/5 transition-colors"
                >
                  Modifier
                </button>
                <button
                  className="px-3 py-2 text-xs font-medium text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
                >
                  Dupliquer
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Empty state */}
      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <svg className="w-12 h-12 mx-auto mb-4 text-[#4E525A] dark:text-[#8B949E]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-[#4E525A] dark:text-[#8B949E]">Aucun template trouve</p>
        </div>
      )}

      {/* CTA */}
      <div className="mt-8 p-6 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">
          Creez des templates personnalises avec des variables dynamiques.
        </p>
        <Link
          href="/auth/register"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
        >
          Creer un compte gratuit
        </Link>
      </div>
    </div>
  )
}
