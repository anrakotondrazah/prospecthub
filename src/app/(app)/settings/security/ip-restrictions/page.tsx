'use client'

import { useState, useEffect } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'
import { Shield, Plus, Trash2, AlertTriangle, MapPin, Wifi } from 'lucide-react'

interface IPEntry {
  id: string
  ip: string
  description: string
  createdAt: string
}

interface IPRestrictionsSettings {
  enabled: boolean
  allowedIPs: IPEntry[]
}

export default function IPRestrictionsPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [currentIP, setCurrentIP] = useState<string | null>(null)

  const [settings, setSettings] = useState<IPRestrictionsSettings>({
    enabled: false,
    allowedIPs: [],
  })

  const [newIP, setNewIP] = useState({ ip: '', description: '' })

  // Simuler la recuperation de l'IP actuelle
  useEffect(() => {
    // En production, appeler un endpoint qui retourne l'IP du client
    setCurrentIP('192.168.1.100')
  }, [])

  const isCurrentIPAllowed = currentIP
    ? settings.allowedIPs.some((entry) => {
        // Verification simple - en production, utiliser une lib CIDR
        return entry.ip === currentIP || entry.ip.includes('/') // CIDR range
      })
    : true

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      const response = await fetch('/api/settings/security/ip-restrictions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })

      const data = await response.json()
      if (data.success) {
        setSaveMessage({ type: 'success', text: 'Restrictions IP enregistrees' })
      } else {
        setSaveMessage({ type: 'error', text: data.message || 'Erreur lors de la sauvegarde' })
      }
    } catch (err) {
      console.error('Save error:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de connexion' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  const handleAddIP = () => {
    if (!newIP.ip) return

    const entry: IPEntry = {
      id: `ip-${Date.now()}`,
      ip: newIP.ip,
      description: newIP.description || 'Sans description',
      createdAt: new Date().toISOString(),
    }

    setSettings((prev) => ({
      ...prev,
      allowedIPs: [...prev.allowedIPs, entry],
    }))
    setNewIP({ ip: '', description: '' })
  }

  const handleAddCurrentIP = () => {
    if (!currentIP) return

    const entry: IPEntry = {
      id: `ip-${Date.now()}`,
      ip: currentIP,
      description: 'Mon IP actuelle',
      createdAt: new Date().toISOString(),
    }

    setSettings((prev) => ({
      ...prev,
      allowedIPs: [...prev.allowedIPs, entry],
    }))
  }

  const handleRemoveIP = (id: string) => {
    setSettings((prev) => ({
      ...prev,
      allowedIPs: prev.allowedIPs.filter((entry) => entry.id !== id),
    }))
  }

  return (
    <>
      <SettingsHeader
        title="Restrictions IP"
        description="Limitez l'acces a votre organisation depuis des adresses IP specifiques"
        breadcrumbs={[{ label: 'Securite', href: '/settings/security/login' }]}
      />

      <div className="space-y-6">
        {/* Badge Enterprise */}
        <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-[14px] p-4">
          <div className="flex items-center gap-3">
            <span className="px-2 py-1 text-xs font-semibold bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 rounded-full">
              Enterprise
            </span>
            <p className="text-sm text-purple-700 dark:text-purple-300">
              Les restrictions IP sont disponibles avec le plan Enterprise
            </p>
          </div>
        </div>

        {/* Activer restrictions */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[10px] bg-[#7C3AED]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#7C3AED] dark:text-[#58A6FF]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Activer les restrictions IP
                </h2>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Seules les IP listees pourront acceder a l&apos;application
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                {saveMessage && (
                  <span
                    className={`text-sm ${
                      saveMessage.type === 'success' ? 'text-[#147A3A]' : 'text-[#B42318]'
                    }`}
                  >
                    {saveMessage.text}
                  </span>
                )}
                <SaveButton onClick={handleSave} disabled={isSaving}>
                  {isSaving ? 'Enregistrement...' : 'Enregistrer'}
                </SaveButton>
              </div>
              <AnimatedCheckbox
                id="ip-restrictions"
                checked={settings.enabled}
                onChange={(checked) => setSettings((prev) => ({ ...prev, enabled: checked }))}
                aria-label="Activer restrictions IP"
              />
            </div>
          </div>

          {settings.enabled && !isCurrentIPAllowed && (
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-[14px] border-l-4 border-l-amber-500">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-700 dark:text-amber-300">
                    Votre IP actuelle n&apos;est pas dans la liste
                  </p>
                  <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">
                    Si vous activez les restrictions, vous serez deconnecte. Ajoutez votre IP actuelle ({currentIP}) avant d&apos;enregistrer.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* IP Actuelle */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[10px] bg-[#E8F5E9] dark:bg-[#147A3A]/20 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-[#147A3A] dark:text-[#4ADE80]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Votre IP actuelle
                </h2>
                <p className="text-sm font-mono text-[#4E525A] dark:text-[#8B949E]">
                  {currentIP || 'Detection en cours...'}
                </p>
              </div>
            </div>
            <button
              onClick={handleAddCurrentIP}
              disabled={!currentIP || settings.allowedIPs.some((e) => e.ip === currentIP)}
              className="inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-white bg-[#147A3A] hover:bg-[#0E5C2A] rounded-[10px] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="w-4 h-4" />
              Ajouter mon IP
            </button>
          </div>
        </div>

        {/* Ajouter IP */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-[10px] bg-[#7C3AED]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
              <Wifi className="w-5 h-5 text-[#7C3AED] dark:text-[#58A6FF]" />
            </div>
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Ajouter une IP ou plage CIDR
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <input
                type="text"
                value={newIP.ip}
                onChange={(e) => setNewIP((prev) => ({ ...prev, ip: e.target.value }))}
                placeholder="192.168.1.0/24 ou 10.0.0.1"
                className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
              />
            </div>
            <div className="flex-1">
              <input
                type="text"
                value={newIP.description}
                onChange={(e) => setNewIP((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Description (ex: Bureau Paris)"
                className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
              />
            </div>
            <button
              onClick={handleAddIP}
              disabled={!newIP.ip}
              className="h-10 px-4 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
            >
              <Plus className="w-4 h-4 inline-block mr-1" />
              Ajouter IP
            </button>
          </div>
          <p className="mt-2 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
            Formats acceptes: IP unique (10.0.0.1) ou notation CIDR (192.168.0.0/16)
          </p>
        </div>

        {/* Liste des IPs */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            IPs / Plages autorisees ({settings.allowedIPs.length})
          </h2>

          {settings.allowedIPs.length > 0 ? (
            <div className="border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F5F7F9] dark:bg-[#0D1117]">
                    <th className="text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] px-4 py-3">
                      IP / CIDR
                    </th>
                    <th className="text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] px-4 py-3">
                      Description
                    </th>
                    <th className="text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] px-4 py-3">
                      Ajoute le
                    </th>
                    <th className="text-right text-xs font-medium text-[#4E525A] dark:text-[#8B949E] px-4 py-3">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
                  {settings.allowedIPs.map((entry) => (
                    <tr key={entry.id} className="hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117]/50">
                      <td className="px-4 py-3">
                        <span className="font-mono text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                          {entry.ip}
                        </span>
                        {entry.ip === currentIP && (
                          <span className="ml-2 px-2 py-0.5 text-xs font-medium bg-[#E8F5E9] dark:bg-[#147A3A]/20 text-[#147A3A] dark:text-[#4ADE80] rounded">
                            Votre IP
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#4E525A] dark:text-[#8B949E]">
                        {entry.description}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#4E525A] dark:text-[#8B949E]">
                        {new Date(entry.createdAt).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => handleRemoveIP(entry.id)}
                          className="p-2 text-[#9BA0A6] hover:text-[#B42318] hover:bg-red-50 dark:hover:bg-red-900/20 rounded-[10px] transition-colors"
                          aria-label={`Supprimer ${entry.ip}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-sm text-[#9BA0A6] dark:text-[#8B949E]">
              Aucune IP configuree - toutes les adresses IP sont autorisees
            </div>
          )}
        </div>
      </div>
    </>
  )
}
