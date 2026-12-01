'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'

interface Goal {
  id: string
  name: string
  metric: 'revenue' | 'deals' | 'contacts' | 'conversion'
  target: number
  period: 'monthly' | 'quarterly' | 'yearly'
  progress: number
}

type MetricType = 'revenue' | 'deals' | 'contacts' | 'conversion'

export default function GoalsPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [alertEnabled, setAlertEnabled] = useState(true)
  const [alertThreshold, setAlertThreshold] = useState('80')
  const [showCreateModal, setShowCreateModal] = useState(false)

  const [goals] = useState<Goal[]>([
    { id: '1', name: 'Objectif revenue Q4', metric: 'revenue', target: 150000, period: 'quarterly', progress: 68 },
    { id: '2', name: 'Nouveaux deals mensuels', metric: 'deals', target: 25, period: 'monthly', progress: 84 },
    { id: '3', name: 'Acquisition contacts', metric: 'contacts', target: 500, period: 'monthly', progress: 45 },
    { id: '4', name: 'Taux conversion annuel', metric: 'conversion', target: 15, period: 'yearly', progress: 92 },
  ])

  const metricsLabels: Record<MetricType, string> = {
    revenue: 'Revenue',
    deals: 'Deals gagnes',
    contacts: 'Nouveaux contacts',
    conversion: 'Taux de conversion',
  }

  const periodLabels: Record<string, string> = {
    monthly: 'Mensuel',
    quarterly: 'Trimestriel',
    yearly: 'Annuel',
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 50) return 'bg-[#147A3A] dark:bg-[#3FB950]'
    if (progress >= 20) return 'bg-[#B88217] dark:bg-[#D29922]'
    return 'bg-[#B42318] dark:bg-[#F85149]'
  }

  const formatTarget = (goal: Goal) => {
    switch (goal.metric) {
      case 'revenue':
        return `${goal.target.toLocaleString('fr-FR')} EUR`
      case 'conversion':
        return `${goal.target}%`
      default:
        return goal.target.toString()
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  return (
    <div>
      <SettingsHeader
        title="Objectifs et previsions"
        description="Definissez vos objectifs commerciaux et suivez leur progression"
        breadcrumbs={[{ label: 'Analytics', href: '/settings/analytics/dashboards' }]}
      />

      <div className="space-y-6">
        {/* Objectifs actifs */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Objectifs actifs
            </h2>
            <button
              onClick={() => setShowCreateModal(true)}
              className="h-9 px-4 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
            >
              Creer un objectif
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Nom</th>
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Metrique</th>
                  <th className="text-right py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Cible</th>
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Periode</th>
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Progression</th>
                </tr>
              </thead>
              <tbody>
                {goals.map((goal) => (
                  <tr key={goal.id} className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0">
                    <td className="py-3 px-2 text-[#0D0F14] dark:text-[#E6EDF3] font-medium">{goal.name}</td>
                    <td className="py-3 px-2 text-[#4E525A] dark:text-[#8B949E]">{metricsLabels[goal.metric]}</td>
                    <td className="py-3 px-2 text-right text-[#0D0F14] dark:text-[#E6EDF3]">{formatTarget(goal)}</td>
                    <td className="py-3 px-2">
                      <span className="inline-flex px-2 py-0.5 text-xs rounded-full bg-[#E2E4E6] dark:bg-[#30363D] text-[#4E525A] dark:text-[#8B949E]">
                        {periodLabels[goal.period]}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-[#E2E4E6] dark:bg-[#30363D] rounded-full overflow-hidden">
                          <div
                            className={`h-full ${getProgressColor(goal.progress)} transition-all`}
                            style={{ width: `${Math.min(goal.progress, 100)}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] w-12 text-right">
                          {goal.progress}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Metriques disponibles */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Metriques disponibles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(metricsLabels).map(([key, label]) => (
              <div
                key={key}
                className="p-4 rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#FAFAFA] dark:bg-[#0D1117]"
              >
                <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{label}</p>
                <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-1">
                  {key === 'revenue' && 'Montant total des ventes'}
                  {key === 'deals' && 'Nombre de deals conclus'}
                  {key === 'contacts' && 'Nouveaux leads ajoutes'}
                  {key === 'conversion' && 'Ratio leads -> clients'}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications alertes */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Notifications
            </h2>
            <SaveButton onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Enregistrement...' : 'Enregistrer'}
            </SaveButton>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Alertes de progression</p>
                <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Recevoir une notification quand un objectif atteint un certain pourcentage</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={alertEnabled}
                onClick={() => setAlertEnabled(!alertEnabled)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  alertEnabled ? 'bg-[#7C3AED]' : 'bg-[#E2E4E6] dark:bg-[#30363D]'
                }`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  alertEnabled ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {alertEnabled && (
              <div className="pt-2">
                <label htmlFor="alertThreshold" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Seuil d'alerte
                </label>
                <select
                  id="alertThreshold"
                  value={alertThreshold}
                  onChange={(e) => setAlertThreshold(e.target.value)}
                  className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                >
                  <option value="50">50% de l'objectif atteint</option>
                  <option value="75">75% de l'objectif atteint</option>
                  <option value="80">80% de l'objectif atteint</option>
                  <option value="90">90% de l'objectif atteint</option>
                  <option value="100">100% de l'objectif atteint</option>
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal creation (placeholder) */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
              Creer un objectif
            </h3>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-6">
              Cette fonctionnalite sera bientot disponible.
            </p>
            <button
              onClick={() => setShowCreateModal(false)}
              className="w-full h-10 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
