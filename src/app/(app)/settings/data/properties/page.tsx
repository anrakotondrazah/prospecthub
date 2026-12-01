'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { Users, Building2, DollarSign, Settings2, ChevronRight, Clock } from 'lucide-react'

interface PropertyCardData {
  id: string
  title: string
  description: string
  count: number
  customCount: number
  href: string
  icon: React.ReactNode
  color: string
}

interface PropertyStats {
  contacts: { count: number; customCount: number }
  companies: { count: number; customCount: number }
  deals: { count: number; customCount: number }
  custom: { count: number; customCount: number }
  lastModified?: string
}

// Default values used when API is not available
const DEFAULT_STATS: PropertyStats = {
  contacts: { count: 0, customCount: 0 },
  companies: { count: 0, customCount: 0 },
  deals: { count: 0, customCount: 0 },
  custom: { count: 0, customCount: 0 },
  lastModified: '-',
}

export default function PropertiesOverviewPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<PropertyStats>(DEFAULT_STATS)
  const [lastModified, setLastModified] = useState<string>('-')

  useEffect(() => {
    async function loadPropertyStats() {
      setIsLoading(true)
      try {
        const response = await fetch('/api/settings/properties/stats')
        if (response.ok) {
          const data = await response.json()
          if (data.success) {
            if (data.stats) {
              setStats(data.stats)
            }
            if (data.lastModified) {
              setLastModified(data.lastModified)
            }
          }
        }
      } catch (err) {
        console.error('Failed to load property stats:', err)
        // Keep default values on error
      } finally {
        setIsLoading(false)
      }
    }
    loadPropertyStats()
  }, [])

  const propertyCards: PropertyCardData[] = [
    {
      id: 'contacts',
      title: 'Contacts',
      description: 'Proprietes des fiches contacts',
      count: stats.contacts.count,
      customCount: stats.contacts.customCount,
      href: '/settings/data/properties/contacts',
      icon: <Users className="w-5 h-5" />,
      color: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30',
    },
    {
      id: 'companies',
      title: 'Entreprises',
      description: 'Proprietes des fiches entreprises',
      count: stats.companies.count,
      customCount: stats.companies.customCount,
      href: '/settings/data/properties/companies',
      icon: <Building2 className="w-5 h-5" />,
      color: 'text-purple-500 bg-purple-100 dark:bg-purple-900/30',
    },
    {
      id: 'deals',
      title: 'Transactions',
      description: 'Proprietes des transactions',
      count: stats.deals.count,
      customCount: stats.deals.customCount,
      href: '/settings/data/properties/deals',
      icon: <DollarSign className="w-5 h-5" />,
      color: 'text-green-500 bg-green-100 dark:bg-green-900/30',
    },
    {
      id: 'custom',
      title: 'Objets personnalises',
      description: 'Vos objets CRM personnalises',
      count: stats.custom.count,
      customCount: stats.custom.customCount,
      href: '/settings/data/properties/custom',
      icon: <Settings2 className="w-5 h-5" />,
      color: 'text-orange-500 bg-orange-100 dark:bg-orange-900/30',
    },
  ]

  const totalProperties = propertyCards.reduce((acc, card) => acc + card.count, 0)
  const totalCustom = propertyCards.reduce((acc, card) => acc + card.customCount, 0)

  if (isLoading) {
    return (
      <>
        <SettingsHeader
          title="Proprietes"
          description="Gerez les proprietes de vos objets CRM: contacts, entreprises et transactions"
          breadcrumbs={[{ label: 'Data', href: '/settings/data/properties' }]}
        />
        <div className="flex items-center justify-center min-h-[400px]">
          <div
            className="animate-spin w-8 h-8 border-2 border-[#0066FF] border-t-transparent rounded-full"
            role="status"
            aria-label="Chargement en cours"
          />
        </div>
      </>
    )
  }

  return (
    <>
      <SettingsHeader
        title="Proprietes"
        description="Gerez les proprietes de vos objets CRM: contacts, entreprises et transactions"
        breadcrumbs={[{ label: 'Data', href: '/settings/data/properties' }]}
      />

      <div className="space-y-6">
        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-4">
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-1">Total proprietes</p>
            <p className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{totalProperties}</p>
          </div>
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-4">
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-1">Proprietes custom</p>
            <p className="text-2xl font-semibold text-[#0066FF]">{totalCustom}</p>
          </div>
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-4">
            <div className="flex items-center gap-2 text-sm text-[#4E525A] dark:text-[#8B949E] mb-1">
              <Clock className="w-4 h-4" />
              <span>Derniere modification</span>
            </div>
            <p className="text-lg font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{lastModified}</p>
          </div>
        </div>

        {/* Object cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {propertyCards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6 hover:border-[#0066FF] dark:hover:border-[#58A6FF] transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${card.color}`}>
                    {card.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                      {card.description}
                    </p>
                    <div className="flex items-center gap-4 mt-3">
                      <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                        <span className="font-semibold">{card.count}</span> proprietes
                      </span>
                      <span className="text-sm text-[#0066FF]">
                        <span className="font-semibold">{card.customCount}</span> custom
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#9BA0A6] dark:text-[#6E7681] group-hover:text-[#0066FF] dark:group-hover:text-[#58A6FF] transition-colors" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
