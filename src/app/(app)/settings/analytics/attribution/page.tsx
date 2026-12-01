'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'

interface AttributionModel {
  id: string
  name: string
  description: string
}

interface DealPreview {
  id: string
  name: string
  amount: number
  attribution: Record<string, number>
}

export default function AttributionPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [selectedModel, setSelectedModel] = useState('last-touch')
  const [attributionWindow, setAttributionWindow] = useState('30')

  const models: AttributionModel[] = [
    {
      id: 'first-touch',
      name: 'Premier contact',
      description: 'Attribue 100% du credit a la premiere interaction qui a genere le lead.',
    },
    {
      id: 'last-touch',
      name: 'Dernier contact',
      description: 'Attribue 100% du credit a la derniere interaction avant la conversion.',
    },
    {
      id: 'linear',
      name: 'Lineaire',
      description: 'Distribue le credit equitablement entre tous les points de contact.',
    },
    {
      id: 'time-decay',
      name: 'Time decay',
      description: 'Attribue plus de credit aux interactions recentes, moins aux anciennes.',
    },
    {
      id: 'custom',
      name: 'Personnalise',
      description: 'Definissez vos propres regles d\'attribution selon vos besoins.',
    },
  ]

  const [dealsPreview] = useState<DealPreview[]>([
    {
      id: '1',
      name: 'Contrat SaaS Entreprise',
      amount: 45000,
      attribution: {
        'first-touch': 100,
        'last-touch': 100,
        'linear': 25,
        'time-decay': 15,
      },
    },
    {
      id: '2',
      name: 'Licence annuelle PME',
      amount: 12000,
      attribution: {
        'first-touch': 100,
        'last-touch': 100,
        'linear': 50,
        'time-decay': 35,
      },
    },
    {
      id: '3',
      name: 'Formation equipe ventes',
      amount: 8500,
      attribution: {
        'first-touch': 100,
        'last-touch': 100,
        'linear': 33,
        'time-decay': 45,
      },
    },
  ])

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  return (
    <div>
      <SettingsHeader
        title="Modeles d'attribution"
        description="Definissez comment le credit des conversions est attribue aux differents points de contact"
        breadcrumbs={[{ label: 'Analytics', href: '/settings/analytics/dashboards' }]}
      />

      <div className="space-y-6">
        {/* Modeles disponibles */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Modele d'attribution
            </h2>
            <SaveButton onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Enregistrement...' : 'Enregistrer'}
            </SaveButton>
          </div>

          <div className="grid gap-3">
            {models.map((model) => (
              <label
                key={model.id}
                className={`flex items-start gap-4 p-4 rounded-[14px] border cursor-pointer transition-all ${
                  selectedModel === model.id
                    ? 'border-[#7C3AED] bg-[#7C3AED]/5 dark:bg-[#7C3AED]/10'
                    : 'border-[#E2E4E6] dark:border-[#30363D] hover:border-[#7C3AED]/50'
                }`}
              >
                <input
                  type="radio"
                  name="attribution-model"
                  value={model.id}
                  checked={selectedModel === model.id}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="mt-1 w-4 h-4 text-[#7C3AED] border-[#E2E4E6] dark:border-[#30363D] focus:ring-[#7C3AED]"
                />
                <div>
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    {model.name}
                  </p>
                  <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-0.5">
                    {model.description}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Fenetre d'attribution */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Fenetre d'attribution
          </h2>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
            Periode pendant laquelle les interactions sont prises en compte pour l'attribution.
          </p>
          <select
            value={attributionWindow}
            onChange={(e) => setAttributionWindow(e.target.value)}
            className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
          >
            <option value="7">7 jours</option>
            <option value="30">30 jours</option>
            <option value="60">60 jours</option>
            <option value="90">90 jours</option>
          </select>
        </div>

        {/* Preview impact */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Impact sur les deals recents
          </h2>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
            Voici comment le credit serait attribue avec le modele "{models.find(m => m.id === selectedModel)?.name}"
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                  <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Deal</th>
                  <th className="text-right py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Montant</th>
                  <th className="text-right py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Credit attribue</th>
                </tr>
              </thead>
              <tbody>
                {dealsPreview.map((deal) => (
                  <tr key={deal.id} className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0">
                    <td className="py-3 px-2 text-[#0D0F14] dark:text-[#E6EDF3] font-medium">{deal.name}</td>
                    <td className="py-3 px-2 text-right text-[#0D0F14] dark:text-[#E6EDF3]">
                      {deal.amount.toLocaleString('fr-FR')} EUR
                    </td>
                    <td className="py-3 px-2 text-right">
                      <span className="inline-flex px-2 py-0.5 text-xs rounded-full bg-[#7C3AED]/10 text-[#7C3AED] dark:bg-[#A78BFA]/20 dark:text-[#A78BFA]">
                        {deal.attribution[selectedModel] || 0}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
