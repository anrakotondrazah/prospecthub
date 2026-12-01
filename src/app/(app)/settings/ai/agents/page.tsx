'use client'

import { useState, useEffect } from 'react'

const STORAGE_KEY = 'prospecthub_ai_agents_settings'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'

interface Agent {
  id: string
  name: string
  type: 'support' | 'sales' | 'qualification'
  status: 'active' | 'inactive'
  conversationsThisMonth: number
}

export default function AgentsPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [tone, setTone] = useState('formal')
  const [language, setLanguage] = useState('fr')
  const [humanEscalation, setHumanEscalation] = useState(true)

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        if (data && typeof data === 'object') {
          if (data.tone) setTone(data.tone)
          if (data.language) setLanguage(data.language)
          if (data.humanEscalation !== undefined) setHumanEscalation(data.humanEscalation)
        }
      }
    } catch (err) {
      console.error('Failed to load settings:', err)
    }
  }, [])

  const [agents] = useState<Agent[]>([
    { id: '1', name: 'Assistant Support', type: 'support', status: 'active', conversationsThisMonth: 342 },
    { id: '2', name: 'Agent Commercial', type: 'sales', status: 'active', conversationsThisMonth: 128 },
    { id: '3', name: 'Qualificateur de leads', type: 'qualification', status: 'inactive', conversationsThisMonth: 0 },
  ])

  const typeLabels: Record<string, string> = {
    support: 'Support',
    sales: 'Ventes',
    qualification: 'Qualification',
  }

  const handleAgentAction = (agentId: string, action: 'configure' | 'toggle') => {
    // TODO: Implement agent actions
    console.log(`Action ${action} on agent ${agentId}`)
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      const settings = { tone, language, humanEscalation }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
      setSaveMessage({ type: 'success', text: 'Enregistre (local)' })
    } catch (err) {
      console.error('Failed to save settings:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de sauvegarde' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  return (
    <div>
      <SettingsHeader
        title="Agents IA"
        description="Configurez vos agents conversationnels automatises"
        breadcrumbs={[{ label: 'IA', href: '/settings/ai/breeze' }]}
      />

      <div className="space-y-6">
        {/* Liste des agents */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Agents configures
            </h2>
            <button
              disabled
              className="h-9 px-4 text-sm font-medium text-[#4E525A] bg-[#E2E4E6] dark:bg-[#30363D] rounded-[10px] cursor-not-allowed flex items-center gap-2"
            >
              Creer un agent
              <span className="inline-flex px-1.5 py-0.5 text-[10px] font-medium bg-[#0066FF]/10 text-[#0066FF] rounded">
                Bientot
              </span>
            </button>
          </div>

          <div className="grid gap-4">
            {agents.map((agent) => (
              <div
                key={agent.id}
                className="flex items-center justify-between p-4 rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#FAFAFA] dark:bg-[#0D1117]"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {agent.name}
                    </h3>
                    <span className={`inline-flex px-2 py-0.5 text-xs rounded-full ${
                      agent.status === 'active'
                        ? 'bg-[#147A3A]/10 text-[#147A3A] dark:text-[#3FB950]'
                        : 'bg-[#E2E4E6] dark:bg-[#30363D] text-[#4E525A] dark:text-[#8B949E]'
                    }`}>
                      {agent.status === 'active' ? 'Actif' : 'Inactif'}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                      Type: {typeLabels[agent.type]}
                    </span>
                    <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                      {agent.conversationsThisMonth} conversations ce mois
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    disabled
                    title="Fonctionnalite a venir"
                    className="h-8 px-3 text-xs font-medium text-[#9BA0A6] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] cursor-not-allowed"
                  >
                    Configurer
                  </button>
                  <button
                    disabled
                    title="Fonctionnalite a venir"
                    className="h-8 px-3 text-xs font-medium text-[#9BA0A6] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] cursor-not-allowed"
                  >
                    {agent.status === 'active' ? 'Desactiver' : 'Activer'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Parametres globaux */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Parametres globaux
            </h2>
            <div className="flex items-center gap-3">
              {saveMessage && (
                <span className={`text-sm ${saveMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                  {saveMessage.text}
                </span>
              )}
              <SaveButton onClick={handleSave} disabled={isSaving}>
                {isSaving ? 'Enregistrement...' : 'Enregistrer'}
              </SaveButton>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="tone" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Ton de communication
              </label>
              <select
                id="tone"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              >
                <option value="formal">Formel</option>
                <option value="casual">Decontracte</option>
                <option value="professional">Professionnel</option>
              </select>
            </div>

            <div>
              <label htmlFor="language" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Langue par defaut
              </label>
              <select
                id="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              >
                <option value="fr">Francais</option>
                <option value="en">Anglais</option>
                <option value="es">Espagnol</option>
                <option value="de">Allemand</option>
              </select>
            </div>

            <div className="flex items-center justify-between py-3 border-t border-[#E2E4E6] dark:border-[#30363D]">
              <div>
                <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Escalation humaine</p>
                <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Transferer automatiquement les conversations complexes a un humain</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={humanEscalation}
                onClick={() => setHumanEscalation(!humanEscalation)}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  humanEscalation ? 'bg-[#0066FF]' : 'bg-[#E2E4E6] dark:bg-[#30363D]'
                }`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  humanEscalation ? 'translate-x-5' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
