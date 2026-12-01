'use client'

import { useState } from 'react'
import { Globe, Lock, Plus, AlertCircle, CheckCircle2 } from 'lucide-react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'

interface Domain {
  id: string
  domain: string
  sslStatus: 'active' | 'pending' | 'error'
  addedAt: string
}

// Donnees de demo
const DEMO_DOMAINS: Domain[] = [
  {
    id: '1',
    domain: 'app.prospecthub.io',
    sslStatus: 'active',
    addedAt: '2024-01-15',
  },
]

export default function DomainsPage() {
  const [domains] = useState<Domain[]>(DEMO_DOMAINS)

  const getSslBadge = (status: Domain['sslStatus']) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
            <CheckCircle2 className="w-3 h-3" />
            SSL Actif
          </span>
        )
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400">
            <AlertCircle className="w-3 h-3" />
            En attente
          </span>
        )
      case 'error':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400">
            <AlertCircle className="w-3 h-3" />
            Erreur
          </span>
        )
    }
  }

  return (
    <>
      <SettingsHeader
        title="Domaines personnalisés"
        description="Gérez vos domaines et sous-domaines"
        breadcrumbs={[{ label: 'Organisation', href: '/settings/organization/general' }]}
      />

      <div className="space-y-6">
        {/* Badge Enterprise */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-900/40">
              <Lock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Fonctionnalité Enterprise
                </h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[#5B21B6] dark:bg-[#5B21B6]/20 text-white dark:text-[#A78BFA]">
                  Enterprise
                </span>
              </div>
              <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                Les domaines personnalisés sont disponibles uniquement avec le plan Enterprise.
                Contactez notre équipe commerciale pour en savoir plus.
              </p>
            </div>
          </div>
        </div>

        {/* Domaines connectés */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Domaines connectés
            </h2>
            <button
              type="button"
              disabled
              title="Plan Enterprise requis"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-[10px] text-sm font-medium bg-[#F5F6F8] dark:bg-[#0D1117] text-[#9BA0A6] cursor-not-allowed"
            >
              <Plus className="w-4 h-4" />
              Ajouter domaine
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#9BA0A6] dark:text-[#8B949E]">
                    Domaine
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#9BA0A6] dark:text-[#8B949E]">
                    Statut SSL
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#9BA0A6] dark:text-[#8B949E]">
                    Date ajout
                  </th>
                </tr>
              </thead>
              <tbody>
                {domains.map((domain) => (
                  <tr
                    key={domain.id}
                    className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-b-0"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-[#9BA0A6]" />
                        <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                          {domain.domain}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{getSslBadge(domain.sslStatus)}</td>
                    <td className="py-3 px-4 text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                      {new Date(domain.addedAt).toLocaleDateString('fr-FR')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Redirections */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6 opacity-60">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Redirections
            </h2>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-[#5B21B6] dark:bg-[#5B21B6]/20 text-white dark:text-[#A78BFA]">
              Enterprise
            </span>
          </div>
          <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
            Configurez des redirections personnalisées pour vos domaines.
            Cette fonctionnalité nécessite le plan Enterprise.
          </p>
        </div>
      </div>
    </>
  )
}
