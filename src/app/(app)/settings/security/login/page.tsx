'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'
import { LogIn, Mail, KeyRound, Globe, Clock, AlertTriangle } from 'lucide-react'

type SessionTimeout = '15' | '30' | '60' | '240' | '480' | '1440'
type InactivityTimeout = '5' | '15' | '30' | '60'

interface LoginSettings {
  emailPasswordEnabled: boolean
  magicLinkEnabled: boolean
  socialLoginEnabled: boolean
  sessionTimeout: SessionTimeout
  inactivityLogoutEnabled: boolean
  inactivityTimeout: InactivityTimeout
}

const SESSION_TIMEOUTS: Array<{ value: SessionTimeout; label: string }> = [
  { value: '15', label: '15 minutes' },
  { value: '30', label: '30 minutes' },
  { value: '60', label: '1 heure' },
  { value: '240', label: '4 heures' },
  { value: '480', label: '8 heures' },
  { value: '1440', label: '24 heures' },
]

const INACTIVITY_TIMEOUTS: Array<{ value: InactivityTimeout; label: string }> = [
  { value: '5', label: '5 minutes' },
  { value: '15', label: '15 minutes' },
  { value: '30', label: '30 minutes' },
  { value: '60', label: '1 heure' },
]

export default function LoginMethodsPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [settings, setSettings] = useState<LoginSettings>({
    emailPasswordEnabled: true,
    magicLinkEnabled: false,
    socialLoginEnabled: false,
    sessionTimeout: '480',
    inactivityLogoutEnabled: false,
    inactivityTimeout: '30',
  })

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      const response = await fetch('/api/settings/security/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })

      const data = await response.json()
      if (data.success) {
        setSaveMessage({ type: 'success', text: 'Paramètres enregistrés' })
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

  return (
    <>
      <SettingsHeader
        title="Méthodes de connexion"
        description="Configurez les options d'authentification pour votre organisation"
        breadcrumbs={[{ label: 'Sécurité', href: '/settings/security/login' }]}
      />

      <div className="space-y-6">
        {/* Methodes d'authentification */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[14px] bg-[#7C3AED]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
                <LogIn className="w-5 h-5 text-[#7C3AED] dark:text-[#58A6FF]" />
              </div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Méthodes d&apos;authentification
              </h2>
            </div>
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
          </div>

          <div className="space-y-4">
            {/* Email / Mot de passe */}
            <div className="flex items-center justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-white dark:bg-[#21262D] flex items-center justify-center shadow-sm">
                  <Mail className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    Email / Mot de passe
                  </p>
                  <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                    Connexion classique avec email et mot de passe
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 text-xs font-medium bg-[#E8F5E9] dark:bg-[#147A3A]/20 text-[#147A3A] dark:text-[#4ADE80] rounded-full">
                  Toujours actif
                </span>
              </div>
            </div>

            {/* Magic link */}
            <div className="flex items-center justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-white dark:bg-[#21262D] flex items-center justify-center shadow-sm">
                  <KeyRound className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    Magic link (sans mot de passe)
                  </p>
                  <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                    Lien de connexion envoye par email
                  </p>
                </div>
              </div>
              <AnimatedCheckbox
                id="magic-link"
                checked={settings.magicLinkEnabled}
                onChange={(checked) => setSettings((prev) => ({ ...prev, magicLinkEnabled: checked }))}
                aria-label="Activer Magic link"
              />
            </div>

            {/* Social login */}
            <div className="flex items-center justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] opacity-60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-white dark:bg-[#21262D] flex items-center justify-center shadow-sm">
                  <Globe className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    Social login (Google, Microsoft)
                  </p>
                  <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                    Connexion avec comptes tiers
                  </p>
                </div>
              </div>
              <span className="px-2 py-1 text-xs font-medium bg-[#F5F6F8] text-[#9BA0A6] dark:bg-[#0D1117] dark:text-[#8B949E] rounded-full">
                Bientot
              </span>
            </div>
          </div>
        </div>

        {/* Timeout de session */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-[14px] bg-[#7C3AED]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#7C3AED] dark:text-[#58A6FF]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Timeout de session
              </h2>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Duree avant deconnexion automatique
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="sessionTimeout"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Duree de session
              </label>
              <select
                id="sessionTimeout"
                value={settings.sessionTimeout}
                onChange={(e) => setSettings((prev) => ({ ...prev, sessionTimeout: e.target.value as SessionTimeout }))}
                className="w-full max-w-xs h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
              >
                {SESSION_TIMEOUTS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Deconnexion inactivite */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[14px] bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Deconnexion pour inactivite
                </h2>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Deconnexion automatique apres une periode d&apos;inactivite
                </p>
              </div>
            </div>
            <AnimatedCheckbox
              id="inactivity-logout"
              checked={settings.inactivityLogoutEnabled}
              onChange={(checked) => setSettings((prev) => ({ ...prev, inactivityLogoutEnabled: checked }))}
              aria-label="Activer deconnexion pour inactivite"
            />
          </div>

          {settings.inactivityLogoutEnabled && (
            <div className="border-l-4 border-amber-500 pl-4 ml-4">
              <label
                htmlFor="inactivityTimeout"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Duree d&apos;inactivite avant deconnexion
              </label>
              <select
                id="inactivityTimeout"
                value={settings.inactivityTimeout}
                onChange={(e) => setSettings((prev) => ({ ...prev, inactivityTimeout: e.target.value as InactivityTimeout }))}
                className="w-full max-w-xs h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
              >
                {INACTIVITY_TIMEOUTS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                L&apos;utilisateur sera averti 1 minute avant la deconnexion
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
