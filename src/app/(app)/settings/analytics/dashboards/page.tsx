'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'

interface Dashboard {
  id: string
  name: string
  type: 'custom' | 'standard'
  owner: string
  shared: boolean
  lastViewed: string
}

interface Widget {
  id: string
  name: string
  enabled: boolean
}

export default function DashboardsSettingsPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [defaultDashboard, setDefaultDashboard] = useState('overview')
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [refreshInterval, setRefreshInterval] = useState('5')

  const [dashboards] = useState<Dashboard[]>([
    { id: 'overview', name: 'Vue d\'ensemble', type: 'standard', owner: 'Systeme', shared: true, lastViewed: '2026-11-29' },
    { id: 'sales', name: 'Ventes', type: 'standard', owner: 'Systeme', shared: true, lastViewed: '2026-11-28' },
    { id: 'pipeline', name: 'Pipeline', type: 'custom', owner: 'Vous', shared: false, lastViewed: '2026-11-27' },
    { id: 'marketing', name: 'Marketing', type: 'custom', owner: 'Marie L.', shared: true, lastViewed: '2026-11-25' },
  ])

  const [widgets, setWidgets] = useState<Widget[]>([
    { id: 'revenue', name: 'Revenue mensuel', enabled: true },
    { id: 'deals', name: 'Deals par etape', enabled: true },
    { id: 'contacts', name: 'Nouveaux contacts', enabled: true },
    { id: 'activities', name: 'Activites recentes', enabled: true },
    { id: 'tasks', name: 'Taches a venir', enabled: false },
    { id: 'leaderboard', name: 'Classement equipe', enabled: false },
  ])

  const handleWidgetToggle = (widgetId: string) => {
    setWidgets(prev =>
      prev.map(w => w.id === widgetId ? { ...w, enabled: !w.enabled } : w)
    )
  }

  const handleSave = async () => {
    setIsSaving(true)
    // Simulation sauvegarde
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  return (
    <div>
      <SettingsHeader
        title="Dashboards"
        description="Configurez vos tableaux de bord et widgets par defaut"
        breadcrumbs={[{ label: 'Analytics', href: '/settings/analytics/dashboards' }]}
      />

      <div className="space-y-6">
        {/* Liste des dashboards */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Dashboards disponibles
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Nom</th>
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Type</th>
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Proprietaire</th>
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Partage</th>
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Derniere vue</th>
                </tr>
              </thead>
              <tbody>
                {dashboards.map((dashboard) => (
                  <tr key={dashboard.id} className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0">
                    <td className="py-3 px-2 text-[#0D0F14] dark:text-[#E6EDF3] font-medium">{dashboard.name}</td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex px-2 py-0.5 text-xs rounded-full ${
                        dashboard.type === 'standard'
                          ? 'bg-[#E2E4E6] dark:bg-[#30363D] text-[#4E525A] dark:text-[#8B949E]'
                          : 'bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#A78BFA]/20 dark:text-[#A78BFA]'
                      }`}>
                        {dashboard.type === 'standard' ? 'Standard' : 'Personnalise'}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-[#4E525A] dark:text-[#8B949E]">{dashboard.owner}</td>
                    <td className="py-3 px-2">
                      {dashboard.shared ? (
                        <span className="text-[#147A3A] dark:text-[#3FB950]">Oui</span>
                      ) : (
                        <span className="text-[#4E525A] dark:text-[#8B949E]">Non</span>
                      )}
                    </td>
                    <td className="py-3 px-2 text-[#4E525A] dark:text-[#8B949E]">{dashboard.lastViewed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Parametres par defaut */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Parametres par defaut
            </h2>
            <SaveButton onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Enregistrement...' : 'Enregistrer'}
            </SaveButton>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="defaultDashboard" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Dashboard d'accueil
              </label>
              <select
                id="defaultDashboard"
                value={defaultDashboard}
                onChange={(e) => setDefaultDashboard(e.target.value)}
                className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
              >
                {dashboards.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between py-3 border-t border-[#E2E4E6] dark:border-[#30363D]">
              <div>
                <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Rafraichissement automatique</p>
                <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Mettre a jour les donnees en temps reel</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={autoRefresh}
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  autoRefresh ? 'bg-[#7C3AED]' : 'bg-[#E2E4E6] dark:bg-[#30363D]'
                }`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  autoRefresh ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {autoRefresh && (
              <div>
                <label htmlFor="refreshInterval" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Intervalle de rafraichissement
                </label>
                <select
                  id="refreshInterval"
                  value={refreshInterval}
                  onChange={(e) => setRefreshInterval(e.target.value)}
                  className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                >
                  <option value="1">1 minute</option>
                  <option value="5">5 minutes</option>
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Widgets disponibles */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Widgets disponibles
          </h2>
          <div className="space-y-3">
            {widgets.map((widget) => (
              <div key={widget.id} className="flex items-center justify-between py-2">
                <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{widget.name}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={widget.enabled}
                  onClick={() => handleWidgetToggle(widget.id)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${
                    widget.enabled ? 'bg-[#7C3AED]' : 'bg-[#E2E4E6] dark:bg-[#30363D]'
                  }`}
                >
                  <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    widget.enabled ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
