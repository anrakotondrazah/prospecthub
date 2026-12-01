'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'
import { Shield, Smartphone, MessageSquare, Mail, Bell, Users } from 'lucide-react'

type TwoFactorPolicy = 'optional' | 'recommended' | 'required'

interface TwoFactorSettings {
  policy: TwoFactorPolicy
  totpEnabled: boolean
  smsEnabled: boolean
  emailBackupEnabled: boolean
}

interface UserWithout2FA {
  id: string
  name: string
  email: string
  role: string
  lastLogin: string
}

const MOCK_USERS_WITHOUT_2FA: UserWithout2FA[] = [
  { id: '1', name: 'Jean Dupont', email: 'jean@acme.com', role: 'Commercial', lastLogin: 'Il y a 2 jours' },
  { id: '2', name: 'Marie Martin', email: 'marie@acme.com', role: 'Admin', lastLogin: 'Il y a 1 semaine' },
  { id: '3', name: 'Pierre Bernard', email: 'pierre@acme.com', role: 'Commercial', lastLogin: 'Hier' },
]

export default function TwoFactorAuthPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [isSendingReminders, setIsSendingReminders] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [settings, setSettings] = useState<TwoFactorSettings>({
    policy: 'recommended',
    totpEnabled: true,
    smsEnabled: false,
    emailBackupEnabled: true,
  })

  const [usersWithout2FA] = useState<UserWithout2FA[]>(MOCK_USERS_WITHOUT_2FA)

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      const response = await fetch('/api/settings/security/2fa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })

      const data = await response.json()
      if (data.success) {
        setSaveMessage({ type: 'success', text: 'Paramètres 2FA enregistrés' })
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

  const handleSendReminders = async () => {
    setIsSendingReminders(true)
    try {
      const response = await fetch('/api/settings/security/2fa/reminders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userIds: usersWithout2FA.map((u) => u.id) }),
      })

      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setSaveMessage({ type: 'success', text: 'Rappels envoyes avec succes' })
        } else {
          setSaveMessage({ type: 'error', text: data.message || 'Erreur lors de l\'envoi des rappels' })
        }
      } else {
        setSaveMessage({ type: 'error', text: 'Erreur serveur lors de l\'envoi des rappels' })
      }
    } catch (err) {
      console.error('Reminder error:', err)
      setSaveMessage({ type: 'error', text: 'Erreur lors de l\'envoi des rappels' })
    } finally {
      setIsSendingReminders(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  return (
    <>
      <SettingsHeader
        title="Authentification à deux facteurs"
        description="Configurez les règles 2FA pour sécuriser les comptes de votre organisation"
        breadcrumbs={[{ label: 'Sécurité', href: '/settings/security/login' }]}
      />

      <div className="space-y-6">
        {/* Politique 2FA */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[10px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
              </div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Politique 2FA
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

          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
            Definissez le niveau d&apos;exigence pour l&apos;authentification a deux facteurs
          </p>

          <div className="space-y-3">
            {[
              { value: 'optional', label: 'Optionnel', desc: 'Les utilisateurs peuvent activer le 2FA s\'ils le souhaitent' },
              { value: 'recommended', label: 'Recommandé', desc: 'Les utilisateurs sont encouragés à activer le 2FA' },
              { value: 'required', label: 'Obligatoire', desc: 'Tous les utilisateurs doivent activer le 2FA pour se connecter' },
            ].map((option) => (
              <label
                key={option.value}
                className={`flex items-center justify-between p-4 rounded-[14px] border-2 cursor-pointer transition-all ${
                  settings.policy === option.value
                    ? 'border-[#0066FF] bg-[#0066FF]/5 dark:bg-[#58A6FF]/10'
                    : 'border-[#E2E4E6] dark:border-[#30363D] hover:border-[#0066FF]/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="policy"
                    value={option.value}
                    checked={settings.policy === option.value}
                    onChange={(e) => setSettings((prev) => ({ ...prev, policy: e.target.value as TwoFactorPolicy }))}
                    className="sr-only"
                  />
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      settings.policy === option.value
                        ? 'border-[#0066FF] dark:border-[#58A6FF]'
                        : 'border-[#9BA0A6] dark:border-[#6E7681]'
                    }`}
                  >
                    {settings.policy === option.value && (
                      <div className="w-2 h-2 rounded-full bg-[#0066FF] dark:bg-[#58A6FF]" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {option.label}
                    </p>
                    <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                      {option.desc}
                    </p>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Methodes 2FA disponibles */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Méthodes disponibles
          </h2>

          <div className="space-y-4">
            {/* TOTP */}
            <div className="flex items-center justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-white dark:bg-[#21262D] flex items-center justify-center shadow-sm">
                  <Smartphone className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    Application authentificateur (TOTP)
                  </p>
                  <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                    Google Authenticator, Authy, 1Password...
                  </p>
                </div>
              </div>
              <AnimatedCheckbox
                id="totp"
                checked={settings.totpEnabled}
                onChange={(checked) => setSettings((prev) => ({ ...prev, totpEnabled: checked }))}
                aria-label="Activer TOTP"
              />
            </div>

            {/* SMS */}
            <div className="flex items-center justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] opacity-60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-white dark:bg-[#21262D] flex items-center justify-center shadow-sm">
                  <MessageSquare className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    SMS
                  </p>
                  <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                    Code envoyé par SMS
                  </p>
                </div>
              </div>
              <span className="px-2 py-1 text-xs font-medium bg-[#F5F6F8] text-[#9BA0A6] dark:bg-[#0D1117] dark:text-[#8B949E] rounded-full">
                Bientôt
              </span>
            </div>

            {/* Email backup */}
            <div className="flex items-center justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-white dark:bg-[#21262D] flex items-center justify-center shadow-sm">
                  <Mail className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    Email de secours
                  </p>
                  <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                    Code de secours envoyé par email
                  </p>
                </div>
              </div>
              <AnimatedCheckbox
                id="email-backup"
                checked={settings.emailBackupEnabled}
                onChange={(checked) => setSettings((prev) => ({ ...prev, emailBackupEnabled: checked }))}
                aria-label="Activer email de secours"
              />
            </div>
          </div>
        </div>

        {/* Utilisateurs sans 2FA */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[10px] bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Utilisateurs sans 2FA
                </h2>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  {usersWithout2FA.length} utilisateur(s) n&apos;ont pas activé le 2FA
                </p>
              </div>
            </div>
            <button
              onClick={handleSendReminders}
              disabled={isSendingReminders || usersWithout2FA.length === 0}
              className="inline-flex items-center gap-2 h-9 px-4 text-sm font-medium text-white bg-amber-500 hover:bg-amber-600 rounded-[10px] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Bell className="w-4 h-4" />
              {isSendingReminders ? 'Envoi...' : 'Envoyer rappel à tous'}
            </button>
          </div>

          {usersWithout2FA.length > 0 ? (
            <div className="border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#F5F7F9] dark:bg-[#0D1117]">
                    <th className="text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] px-4 py-3">
                      Utilisateur
                    </th>
                    <th className="text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] px-4 py-3">
                      Role
                    </th>
                    <th className="text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] px-4 py-3">
                      Dernière connexion
                    </th>
                    <th className="text-right text-xs font-medium text-[#4E525A] dark:text-[#8B949E] px-4 py-3">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
                  {usersWithout2FA.map((user) => (
                    <tr key={user.id} className="hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117]/50">
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                          {user.name}
                        </p>
                        <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                          {user.email}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#4E525A] dark:text-[#8B949E]">
                        {user.role}
                      </td>
                      <td className="px-4 py-3 text-sm text-[#4E525A] dark:text-[#8B949E]">
                        {user.lastLogin}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button className="text-sm text-[#0066FF] dark:text-[#58A6FF] hover:underline">
                          Rappeler
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-sm text-[#9BA0A6] dark:text-[#8B949E]">
              Tous les utilisateurs ont activé le 2FA
            </div>
          )}
        </div>
      </div>
    </>
  )
}
