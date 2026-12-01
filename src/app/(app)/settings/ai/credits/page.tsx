'use client'

import { useState } from 'react'
import Link from 'next/link'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'

interface UsageRecord {
  id: string
  date: string
  feature: string
  creditsUsed: number
}

export default function CreditsPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [alertEnabled, setAlertEnabled] = useState(true)
  const [alertThreshold, setAlertThreshold] = useState('1000')

  const creditsUsed = 7250
  const creditsTotal = 10000
  const creditsRemaining = creditsTotal - creditsUsed
  const usagePercentage = (creditsUsed / creditsTotal) * 100

  const [monthlyUsage] = useState([
    { label: 'Resume conversations', value: 2800 },
    { label: 'Suggestions reponses', value: 2100 },
    { label: 'Enrichissement donnees', value: 1850 },
    { label: 'Scoring predictif', value: 500 },
  ])

  const [usageHistory] = useState<UsageRecord[]>([
    { id: '1', date: '2026-11-29', feature: 'Resume conversations', creditsUsed: 125 },
    { id: '2', date: '2026-11-29', feature: 'Suggestions reponses', creditsUsed: 85 },
    { id: '3', date: '2026-11-28', feature: 'Enrichissement donnees', creditsUsed: 230 },
    { id: '4', date: '2026-11-28', feature: 'Resume conversations', creditsUsed: 145 },
    { id: '5', date: '2026-11-27', feature: 'Scoring predictif', creditsUsed: 50 },
  ])

  const getGaugeColor = () => {
    const remaining = (creditsRemaining / creditsTotal) * 100
    if (remaining > 50) return 'stroke-[#147A3A] dark:stroke-[#3FB950]'
    if (remaining > 20) return 'stroke-[#B88217] dark:stroke-[#D29922]'
    return 'stroke-[#B42318] dark:stroke-[#F85149]'
  }

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  return (
    <div>
      <SettingsHeader
        title="Credits IA"
        description="Gerez votre consommation de credits IA"
        breadcrumbs={[{ label: 'IA', href: '/settings/ai/breeze' }]}
      />

      <div className="space-y-6">
        {/* Credits restants */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-6">
            Credits restants
          </h2>
          <div className="flex items-center justify-center">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="16"
                  className="text-[#E2E4E6] dark:text-[#30363D]"
                />
                <circle
                  cx="96"
                  cy="96"
                  r="80"
                  fill="none"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeDasharray={`${((creditsRemaining / creditsTotal) * 502.4)} 502.4`}
                  className={getGaugeColor()}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                  {creditsRemaining.toLocaleString('fr-FR')}
                </span>
                <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  / {creditsTotal.toLocaleString('fr-FR')}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/settings/billing/add-ons"
              className="inline-flex h-10 px-6 items-center justify-center text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors"
            >
              Acheter des credits
            </Link>
          </div>
        </div>

        {/* Usage ce mois */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Usage ce mois
          </h2>
          <div className="space-y-4">
            {monthlyUsage.map((item) => {
              const percentage = (item.value / creditsUsed) * 100
              return (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{item.label}</span>
                    <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {item.value.toLocaleString('fr-FR')} credits
                    </span>
                  </div>
                  <div className="h-2 bg-[#E2E4E6] dark:bg-[#30363D] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0066FF] rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Historique */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Historique d'utilisation
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Date</th>
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Fonctionnalite</th>
                  <th className="text-right py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Credits utilises</th>
                </tr>
              </thead>
              <tbody>
                {usageHistory.map((record) => (
                  <tr key={record.id} className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0">
                    <td className="py-3 px-2 text-[#4E525A] dark:text-[#8B949E]">{record.date}</td>
                    <td className="py-3 px-2 text-[#0D0F14] dark:text-[#E6EDF3]">{record.feature}</td>
                    <td className="py-3 px-2 text-right text-[#0D0F14] dark:text-[#E6EDF3] font-medium">
                      {record.creditsUsed}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerte bas credits */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Alertes
            </h2>
            <SaveButton onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Enregistrement...' : 'Enregistrer'}
            </SaveButton>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Alerte credits bas</p>
                <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Recevoir une notification quand les credits sont bas</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={alertEnabled}
                onClick={() => setAlertEnabled(!alertEnabled)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  alertEnabled ? 'bg-[#0066FF]' : 'bg-[#E2E4E6] dark:bg-[#30363D]'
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
                  Seuil d'alerte (credits restants)
                </label>
                <select
                  id="alertThreshold"
                  value={alertThreshold}
                  onChange={(e) => setAlertThreshold(e.target.value)}
                  className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                >
                  <option value="500">500 credits</option>
                  <option value="1000">1,000 credits</option>
                  <option value="2000">2,000 credits</option>
                  <option value="5000">5,000 credits</option>
                </select>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
