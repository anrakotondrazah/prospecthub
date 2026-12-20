'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useDemo } from '@/components/demo/DemoProvider'

const CATEGORIES = [
  { id: 'all', label: 'Tous', icon: 'M4 6h16M4 12h16M4 18h16' },
  { id: 'getting-started', label: 'Demarrage', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { id: 'leads', label: 'Leads', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
  { id: 'deals', label: 'Deals', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  { id: 'campaigns', label: 'Campagnes', icon: 'M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z' },
]

const ARTICLES = [
  {
    id: 1,
    title: 'Premiers pas avec urcrm',
    description: 'Guide complet pour demarrer rapidement avec votre nouveau CRM',
    category: 'getting-started',
    views: 1234,
    readTime: 5,
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
  },
  {
    id: 2,
    title: 'Importer vos leads existants',
    description: 'Comment importer vos contacts depuis Excel, CSV ou un autre CRM',
    category: 'leads',
    views: 892,
    readTime: 3,
    icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12',
  },
  {
    id: 3,
    title: 'Configurer votre pipeline de vente',
    description: 'Personnalisez les etapes de votre cycle de vente',
    category: 'deals',
    views: 756,
    readTime: 4,
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  },
  {
    id: 4,
    title: 'Creer votre premiere campagne email',
    description: 'Envoyez des emails personnalises a vos prospects',
    category: 'campaigns',
    views: 634,
    readTime: 6,
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
  {
    id: 5,
    title: 'Qualifier vos leads efficacement',
    description: 'Utilisez le scoring et les tags pour prioriser vos prospects',
    category: 'leads',
    views: 521,
    readTime: 4,
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
]

export default function DemoKnowledgeBasePage() {
  const { triggerAction } = useDemo()
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredArticles = ARTICLES.filter((article) => {
    const matchesCategory = activeCategory === 'all' || article.category === activeCategory
    const searchText = `${article.title} ${article.description}`.toLowerCase()
    return matchesCategory && searchText.includes(searchQuery.toLowerCase())
  })

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
            Base de connaissances
          </h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Ressources et guides pour maitriser urcrm (mode demo)
          </p>
        </div>
        <button
          onClick={() => triggerAction('create_article')}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nouvel article
        </button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="search"
            placeholder="Rechercher un article..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 text-sm bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-[#0D0F14] dark:text-[#E6EDF3]"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            data-demo-safe
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-[10px] transition-colors ${
              activeCategory === cat.id
                ? 'bg-[#7C3AED] text-white'
                : 'bg-white dark:bg-[#161B22] text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] hover:border-[#7C3AED]'
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={cat.icon} />
            </svg>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredArticles.map((article) => (
          <button
            key={article.id}
            onClick={() => triggerAction('view_article')}
            className="text-left bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5 hover:border-[#7C3AED] hover:shadow-md transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#7C3AED]/20 transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={article.icon} />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1 group-hover:text-[#7C3AED] transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E] line-clamp-2 mb-3">
                  {article.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                  <span className="flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    {article.views.toLocaleString('fr-FR')}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    {article.readTime} min
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#4E525A] dark:text-[#8B949E]">Aucun article trouve</p>
        </div>
      )}

      {/* CTA */}
      <div className="mt-8 p-6 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">
          Creez votre propre base de connaissances pour vos equipes et clients
        </p>
        <Link
          href="/auth/register"
          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          Creer un compte gratuit
        </Link>
      </div>
    </div>
  )
}
