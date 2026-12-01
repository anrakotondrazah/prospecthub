'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'
import {
  Shield,
  Cookie,
  FileText,
  UserX,
  Download,
  Clock,
  Mail,
  ExternalLink,
  AlertTriangle
} from 'lucide-react'

type RetentionPeriod = '6' | '12' | '24' | '36' | '60' | 'unlimited'

interface PrivacySettings {
  cookieConsentEnabled: boolean
  cookieBannerText: string
  privacyPolicyUrl: string
  allowAccountDeletion: boolean
  allowDataExport: boolean
  dataRetention: RetentionPeriod
  dpoEmail: string
}

const RETENTION_OPTIONS: Array<{ value: RetentionPeriod; label: string }> = [
  { value: '6', label: '6 mois' },
  { value: '12', label: '1 an' },
  { value: '24', label: '2 ans' },
  { value: '36', label: '3 ans' },
  { value: '60', label: '5 ans' },
  { value: 'unlimited', label: 'Illimite' },
]

export default function PrivacyPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [settings, setSettings] = useState<PrivacySettings>({
    cookieConsentEnabled: true,
    cookieBannerText: 'Nous utilisons des cookies pour ameliorer votre experience. En continuant, vous acceptez notre politique de cookies.',
    privacyPolicyUrl: '',
    allowAccountDeletion: true,
    allowDataExport: true,
    dataRetention: '24',
    dpoEmail: '',
  })

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      const response = await fetch('/api/settings/security/privacy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })

      const data = await response.json()
      if (data.success) {
        setSaveMessage({ type: 'success', text: 'Parametres de confidentialite enregistres' })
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
        title="Confidentialite et RGPD"
        description="Configurez les parametres de protection des donnees et de conformite RGPD"
        breadcrumbs={[{ label: 'Securite', href: '/settings/security/login' }]}
      />

      <div className="space-y-6">
        {/* Header avec bouton save */}
        <div className="flex items-center justify-end">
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

        {/* Consentement cookies */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[14px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
                <Cookie className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Consentement cookies
                </h2>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Afficher une banniere de consentement aux visiteurs
                </p>
              </div>
            </div>
            <AnimatedCheckbox
              id="cookie-consent"
              checked={settings.cookieConsentEnabled}
              onChange={(checked) => setSettings((prev) => ({ ...prev, cookieConsentEnabled: checked }))}
              aria-label="Activer consentement cookies"
            />
          </div>

          {settings.cookieConsentEnabled && (
            <div className="border-l-4 border-[#0066FF] pl-4 mt-4">
              <label
                htmlFor="cookieBannerText"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Texte de la banniere
              </label>
              <textarea
                id="cookieBannerText"
                value={settings.cookieBannerText}
                onChange={(e) => setSettings((prev) => ({ ...prev, cookieBannerText: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors resize-none"
              />
            </div>
          )}
        </div>

        {/* Politique de confidentialite */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-[14px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Politique de confidentialite
              </h2>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Lien vers votre politique de confidentialite
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="url"
              value={settings.privacyPolicyUrl}
              onChange={(e) => setSettings((prev) => ({ ...prev, privacyPolicyUrl: e.target.value }))}
              placeholder="https://exemple.com/confidentialite"
              className="flex-1 h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors"
            />
            {settings.privacyPolicyUrl && (
              <a
                href={settings.privacyPolicyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 text-[#0066FF] dark:text-[#58A6FF] hover:bg-[#0066FF]/10 rounded-[10px] transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Droits utilisateurs */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Droits des utilisateurs
          </h2>

          <div className="space-y-4">
            {/* Droit a l'oubli */}
            <div className="flex items-center justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-white dark:bg-[#21262D] flex items-center justify-center shadow-sm">
                  <UserX className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    Droit a l&apos;oubli
                  </p>
                  <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                    Permettre aux utilisateurs de supprimer leur compte
                  </p>
                </div>
              </div>
              <AnimatedCheckbox
                id="account-deletion"
                checked={settings.allowAccountDeletion}
                onChange={(checked) => setSettings((prev) => ({ ...prev, allowAccountDeletion: checked }))}
                aria-label="Activer suppression de compte"
              />
            </div>

            {/* Export donnees */}
            <div className="flex items-center justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[10px] bg-white dark:bg-[#21262D] flex items-center justify-center shadow-sm">
                  <Download className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                    Export des donnees
                  </p>
                  <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                    Permettre aux utilisateurs d&apos;exporter leurs donnees (RGPD Art. 20)
                  </p>
                </div>
              </div>
              <AnimatedCheckbox
                id="data-export"
                checked={settings.allowDataExport}
                onChange={(checked) => setSettings((prev) => ({ ...prev, allowDataExport: checked }))}
                aria-label="Activer export de donnees"
              />
            </div>
          </div>
        </div>

        {/* Retention des donnees */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-[14px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Retention des donnees
              </h2>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Duree de conservation des donnees inactives
              </p>
            </div>
          </div>

          <select
            value={settings.dataRetention}
            onChange={(e) => setSettings((prev) => ({ ...prev, dataRetention: e.target.value as RetentionPeriod }))}
            className="w-full max-w-xs h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors"
          >
            {RETENTION_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {settings.dataRetention === 'unlimited' && (
            <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-[10px]">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-700 dark:text-amber-300">
                  La conservation illimitee peut ne pas etre conforme au principe de minimisation des donnees (RGPD Art. 5)
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Contact DPO */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-[14px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
              <Mail className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Contact DPO
              </h2>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Email du Delegue a la Protection des Donnees
              </p>
            </div>
          </div>

          <input
            type="email"
            value={settings.dpoEmail}
            onChange={(e) => setSettings((prev) => ({ ...prev, dpoEmail: e.target.value }))}
            placeholder="dpo@exemple.com"
            className="w-full max-w-md h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors"
          />
        </div>

        {/* Registre des traitements */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[14px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Registre des traitements
                </h2>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Documentation obligatoire des traitements de donnees (RGPD Art. 30)
                </p>
              </div>
            </div>
            <a
              href="/settings/security/privacy/registry"
              className="inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-[#0066FF] dark:text-[#58A6FF] border border-[#0066FF] dark:border-[#58A6FF] hover:bg-[#0066FF]/10 rounded-[10px] transition-colors"
            >
              <FileText className="w-4 h-4" />
              Voir le registre
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
