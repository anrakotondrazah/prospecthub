'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'

interface AIFeature {
  id: string
  name: string
  description: string
  enabled: boolean
}

interface RoleAccess {
  role: string
  access: 'full' | 'limited' | 'none'
}

export default function BreezePage() {
  const [isSaving, setIsSaving] = useState(false)
  const [aiEnabled, setAiEnabled] = useState(true)

  const [features, setFeatures] = useState<AIFeature[]>([
    { id: 'summary', name: 'Resume automatique des conversations', description: 'Genere un resume des echanges avec les contacts', enabled: true },
    { id: 'suggestions', name: 'Suggestions de reponses', description: 'Propose des reponses pertinentes aux emails', enabled: true },
    { id: 'scoring', name: 'Scoring predictif', description: 'Evalue la probabilite de conversion des leads', enabled: false },
    { id: 'enrichment', name: 'Enrichissement des donnees', description: 'Complete automatiquement les informations manquantes', enabled: true },
  ])

  const [roleAccess, setRoleAccess] = useState<RoleAccess[]>([
    { role: 'Super Admin', access: 'full' },
    { role: 'Admin', access: 'full' },
    { role: 'Manager', access: 'full' },
    { role: 'Commercial', access: 'limited' },
    { role: 'Support', access: 'limited' },
    { role: 'Lecture seule', access: 'none' },
  ])

  const handleFeatureToggle = (featureId: string) => {
    setFeatures(prev =>
      prev.map(f => f.id === featureId ? { ...f, enabled: !f.enabled } : f)
    )
  }

  const handleAccessChange = (role: string, access: 'full' | 'limited' | 'none') => {
    setRoleAccess(prev =>
      prev.map(r => r.role === role ? { ...r, access } : r)
    )
  }

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  return (
    <div>
      <SettingsHeader
        title="Breeze AI"
        description="Configurez les fonctionnalites d'intelligence artificielle de votre CRM"
        breadcrumbs={[{ label: 'IA', href: '/settings/ai/breeze' }]}
      />

      <div className="space-y-6">
        {/* Toggle global */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Activer Breeze AI
              </h2>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mt-1">
                Activez ou desactivez toutes les fonctionnalites IA
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={aiEnabled}
              onClick={() => setAiEnabled(!aiEnabled)}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                aiEnabled ? 'bg-[#0066FF]' : 'bg-[#E2E4E6] dark:bg-[#30363D]'
              }`}
            >
              <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                aiEnabled ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>
        </div>

        {aiEnabled && (
          <>
            {/* Fonctionnalites */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Fonctionnalites IA
                </h2>
                <SaveButton onClick={handleSave} disabled={isSaving}>
                  {isSaving ? 'Enregistrement...' : 'Enregistrer'}
                </SaveButton>
              </div>

              <div className="space-y-4">
                {features.map((feature) => (
                  <div key={feature.id} className="flex items-start justify-between py-3 border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0">
                    <div className="flex-1 mr-4">
                      <label htmlFor={feature.id} className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] cursor-pointer">
                        {feature.name}
                      </label>
                      <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-0.5">
                        {feature.description}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      id={feature.id}
                      checked={feature.enabled}
                      onChange={() => handleFeatureToggle(feature.id)}
                      className="mt-1 w-4 h-4 text-[#0066FF] border-[#E2E4E6] dark:border-[#30363D] rounded focus:ring-[#0066FF]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Acces par role */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
                Niveau d'acces par role
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                      <th className="text-left py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Role</th>
                      <th className="text-center py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Acces complet</th>
                      <th className="text-center py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Acces limite</th>
                      <th className="text-center py-3 px-2 font-medium text-[#4E525A] dark:text-[#8B949E]">Aucun acces</th>
                    </tr>
                  </thead>
                  <tbody>
                    {roleAccess.map((item) => (
                      <tr key={item.role} className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0">
                        <td className="py-3 px-2 text-[#0D0F14] dark:text-[#E6EDF3] font-medium">{item.role}</td>
                        <td className="py-3 px-2 text-center">
                          <input
                            type="radio"
                            name={`access-${item.role}`}
                            checked={item.access === 'full'}
                            onChange={() => handleAccessChange(item.role, 'full')}
                            className="w-4 h-4 text-[#0066FF] border-[#E2E4E6] dark:border-[#30363D] focus:ring-[#0066FF]"
                          />
                        </td>
                        <td className="py-3 px-2 text-center">
                          <input
                            type="radio"
                            name={`access-${item.role}`}
                            checked={item.access === 'limited'}
                            onChange={() => handleAccessChange(item.role, 'limited')}
                            className="w-4 h-4 text-[#0066FF] border-[#E2E4E6] dark:border-[#30363D] focus:ring-[#0066FF]"
                          />
                        </td>
                        <td className="py-3 px-2 text-center">
                          <input
                            type="radio"
                            name={`access-${item.role}`}
                            checked={item.access === 'none'}
                            onChange={() => handleAccessChange(item.role, 'none')}
                            className="w-4 h-4 text-[#0066FF] border-[#E2E4E6] dark:border-[#30363D] focus:ring-[#0066FF]"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="rounded-[14px] border border-[#B88217]/30 bg-[#B88217]/5 dark:bg-[#B88217]/10 p-6">
              <h3 className="text-sm font-semibold text-[#B88217] dark:text-[#D29922] mb-2">
                Information sur l'utilisation des donnees
              </h3>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Les fonctionnalites IA utilisent vos donnees CRM pour generer des insights et des suggestions.
                Vos donnees sont traitees de maniere securisee et ne sont jamais partagees avec des tiers.
                Vous pouvez desactiver ces fonctionnalites a tout moment.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
