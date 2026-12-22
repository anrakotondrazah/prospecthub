'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { AnimatedCheckbox } from '@/components/ui/buttons'

type DemoProduct = {
  id: number
  sku: string
  name: string
  description: string
  unit_price: number
  currency: string
  unit: string
  tax_rate: number
  category: string
  is_recurring: boolean
  is_active: boolean
}

const DEMO_PRODUCTS: DemoProduct[] = [
  {
    id: 1,
    sku: 'CRM-PRO-001',
    name: 'urcrm Pro - Mensuel',
    description: 'Acces complet a toutes les fonctionnalites CRM pour votre equipe',
    unit_price: 49,
    currency: 'EUR',
    unit: 'month',
    tax_rate: 20,
    category: 'Abonnement',
    is_recurring: true,
    is_active: true,
  },
  {
    id: 2,
    sku: 'CRM-ENT-001',
    name: 'urcrm Enterprise - Annuel',
    description: 'Solution complete avec support dedie et fonctionnalites avancees',
    unit_price: 990,
    currency: 'EUR',
    unit: 'year',
    tax_rate: 20,
    category: 'Abonnement',
    is_recurring: true,
    is_active: true,
  },
  {
    id: 3,
    sku: 'SRV-SETUP-001',
    name: 'Configuration initiale',
    description: 'Installation et configuration personnalisee de votre espace CRM',
    unit_price: 500,
    currency: 'EUR',
    unit: 'unit',
    tax_rate: 20,
    category: 'Service',
    is_recurring: false,
    is_active: true,
  },
  {
    id: 4,
    sku: 'SRV-FORM-001',
    name: 'Formation equipe (1 jour)',
    description: 'Formation complete pour votre equipe commerciale sur site ou a distance',
    unit_price: 800,
    currency: 'EUR',
    unit: 'day',
    tax_rate: 20,
    category: 'Service',
    is_recurring: false,
    is_active: true,
  },
  {
    id: 5,
    sku: 'ADD-CRED-001',
    name: 'Pack 500 credits enrichissement',
    description: 'Credits pour enrichir vos leads avec donnees verifiees',
    unit_price: 75,
    currency: 'EUR',
    unit: 'unit',
    tax_rate: 20,
    category: 'Credits',
    is_recurring: false,
    is_active: true,
  },
]

const UNITS_LABELS: Record<string, string> = {
  unit: 'Unite',
  hour: 'Heure',
  day: 'Jour',
  month: 'Mois',
  year: 'Annee',
  kg: 'Kg',
  m2: 'm2',
}

export default function DemoProductsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showInactive, setShowInactive] = useState(false)

  const categories = useMemo(() => {
    const cats = new Set<string>()
    DEMO_PRODUCTS.forEach((p) => {
      if (p.category) cats.add(p.category)
    })
    return Array.from(cats).sort()
  }, [])

  const filteredProducts = DEMO_PRODUCTS.filter((product) => {
    const matchesSearch = searchQuery === '' ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = !selectedCategory || product.category === selectedCategory
    const matchesActive = showInactive || product.is_active

    return matchesSearch && matchesCategory && matchesActive
  })

  const formatCurrency = (value: number, currency: string) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
    }).format(value)
  }

  const stats = {
    total: DEMO_PRODUCTS.length,
    active: DEMO_PRODUCTS.filter((p) => p.is_active).length,
    recurring: DEMO_PRODUCTS.filter((p) => p.is_recurring).length,
    categories: categories.length,
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Produits</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Gerez votre catalogue produits et services (mode demo)
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Creer un produit
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#17191F] dark:text-[#E6EDF3]" aria-hidden="true">
                <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{stats.total}</p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Total produits</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-[#E8F5E9] dark:bg-[#147A3A]/10 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#147A3A" strokeWidth="2" aria-hidden="true">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{stats.active}</p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Actifs</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-[#E3F2FD] dark:bg-[#1565C0]/10 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1565C0" strokeWidth="2" aria-hidden="true">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{stats.recurring}</p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Recurrents</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[10px] bg-[#F3E5F5] dark:bg-[#7B1FA2]/10 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7B1FA2" strokeWidth="2" aria-hidden="true">
                <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{stats.categories}</p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Categories</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-4 flex-wrap">
        <div className="relative flex-1 max-w-md">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9BA0A6] dark:text-[#6E7681]"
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
            placeholder="Rechercher un produit..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] dark:placeholder:text-[#6E7681] focus:outline-none focus:border-[#7C3AED] dark:focus:border-[#9F7AEA] transition-colors"
          />
        </div>

        <div className="flex gap-2 p-1" data-demo-safe>
          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            data-demo-safe
            className={`px-4 py-2 rounded-[10px] text-sm font-medium transition-all duration-200 ${
              !selectedCategory
                ? 'bg-[#0D0F14] dark:bg-[#E6EDF3] text-white dark:text-[#0D0F14]'
                : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E2E4E6] dark:hover:bg-[#30363D]'
            }`}
          >
            Tous
          </button>
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              data-demo-safe
              className={`px-4 py-2 rounded-[10px] text-sm font-medium transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-[#0D0F14] dark:bg-[#E6EDF3] text-white dark:text-[#0D0F14]'
                  : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E2E4E6] dark:hover:bg-[#30363D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatedCheckbox
          id="showInactive"
          checked={showInactive}
          onChange={setShowInactive}
          label="Afficher les inactifs"
        />
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className={`bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5 hover:border-[#17191F]/30 dark:hover:border-white/30 hover:shadow-sm transition-all ${
              !product.is_active ? 'opacity-60' : ''
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3] truncate">{product.name}</h3>
                <p className="text-xs text-[#9BA0A6] dark:text-[#6E7681]">REF: {product.sku}</p>
              </div>
              <div className="flex items-center gap-1">
                {product.is_recurring && (
                  <span className="text-xs px-1.5 py-0.5 rounded bg-[#E3F2FD] dark:bg-[#1565C0]/20 text-[#1565C0] dark:text-[#58A6FF] font-medium">
                    Recurrent
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-3 line-clamp-2">{product.description}</p>

            {/* Category & TVA */}
            <div className="flex items-center gap-3 text-xs text-[#9BA0A6] dark:text-[#6E7681] mb-4">
              <span className="px-2 py-0.5 rounded-full bg-[#F5F7F9] dark:bg-[#21262D]">{product.category}</span>
              <span>TVA {product.tax_rate}%</span>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between pt-3 border-t border-[#EFF1F3] dark:border-[#30363D]">
              <div>
                <p className="text-lg font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                  {formatCurrency(product.unit_price, product.currency)}
                </p>
                <p className="text-xs text-[#9BA0A6] dark:text-[#6E7681]">/ {UNITS_LABELS[product.unit] || product.unit}</p>
              </div>
              <button
                className="w-8 h-8 rounded-[10px] flex items-center justify-center hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] text-[#9BA0A6] dark:text-[#6E7681] transition-colors"
                title="Modifier"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-8 p-6 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">
          Creez votre catalogue produits pour generer des devis professionnels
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
