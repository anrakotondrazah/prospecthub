'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'
import { Key, FileText, Globe, PlayCircle, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'

type SSOStatus = 'not_configured' | 'configured' | 'active'

interface SSOSettings {
  status: SSOStatus
  entityId: string
  ssoUrl: string
  certificate: string
  forceSso: boolean
  allowedDomains: string[]
}

export default function SSOPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [isTesting, setIsTesting] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null)

  const [settings, setSettings] = useState<SSOSettings>({
    status: 'not_configured',
    entityId: '',
    ssoUrl: '',
    certificate: '',
    forceSso: false,
    allowedDomains: [],
  })

  const [newDomain, setNewDomain] = useState('')

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      const response = await fetch('/api/settings/security/sso', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })

      const data = await response.json()
      if (data.success) {
        setSaveMessage({ type: 'success', text: 'Configuration SSO enregistrée' })
        if (settings.entityId && settings.ssoUrl && settings.certificate) {
          setSettings((prev) => ({ ...prev, status: 'configured' }))
        }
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

  const handleTestSSO = async () => {
    setIsTesting(true)
    setTestResult(null)

    try {
      const response = await fetch('/api/settings/security/sso/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entityId: settings.entityId,
          ssoUrl: settings.ssoUrl,
          certificate: settings.certificate,
        }),
      })

      const data = await response.json()
      setTestResult({
        success: data.success,
        message: data.message || (data.success ? 'Connexion SSO réussie' : 'Échec du test SSO'),
      })
    } catch (err) {
      console.error('Test error:', err)
      setTestResult({ success: false, message: 'Erreur lors du test de connexion' })
    } finally {
      setIsTesting(false)
    }
  }

  const handleAddDomain = () => {
    if (newDomain && !settings.allowedDomains.includes(newDomain)) {
      setSettings((prev) => ({
        ...prev,
        allowedDomains: [...prev.allowedDomains, newDomain],
      }))
      setNewDomain('')
    }
  }

  const handleRemoveDomain = (domain: string) => {
    setSettings((prev) => ({
      ...prev,
      allowedDomains: prev.allowedDomains.filter((d) => d !== domain),
    }))
  }

  const getStatusBadge = () => {
    switch (settings.status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-[#E8F5E9] text-[#147A3A] dark:bg-[#147A3A]/20 dark:text-[#4ADE80] rounded-full">
            <CheckCircle className="w-3 h-3" />
            Actif
          </span>
        )
      case 'configured':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-[#E3F2FD] text-[#1565C0] dark:bg-[#1565C0]/20 dark:text-[#64B5F6] rounded-full">
            Configure
          </span>
        )
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium bg-[#F5F6F8] text-[#9BA0A6] dark:bg-[#0D1117] dark:text-[#8B949E] rounded-full">
            <XCircle className="w-3 h-3" />
            Non configure
          </span>
        )
    }
  }

  return (
    <>
      <SettingsHeader
        title="SSO / SAML"
        description="Configurez l'authentification unique pour votre organisation"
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
              La configuration SSO/SAML est disponible avec le plan Enterprise
            </p>
          </div>
        </div>

        {/* Configuration SSO */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[14px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
                <Key className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Configuration SAML
                </h2>
                {getStatusBadge()}
              </div>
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
            {/* Entity ID */}
            <div>
              <label
                htmlFor="entityId"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Entity ID (Issuer)
              </label>
              <input
                id="entityId"
                type="text"
                value={settings.entityId}
                onChange={(e) => setSettings((prev) => ({ ...prev, entityId: e.target.value }))}
                placeholder="https://votre-idp.com/saml/metadata"
                className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors"
              />
            </div>

            {/* SSO URL */}
            <div>
              <label
                htmlFor="ssoUrl"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                SSO URL (Login URL)
              </label>
              <input
                id="ssoUrl"
                type="url"
                value={settings.ssoUrl}
                onChange={(e) => setSettings((prev) => ({ ...prev, ssoUrl: e.target.value }))}
                placeholder="https://votre-idp.com/saml/sso"
                className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors"
              />
            </div>

            {/* Certificate */}
            <div>
              <label
                htmlFor="certificate"
                className="flex items-center gap-2 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                <FileText className="w-4 h-4" />
                Certificat X.509
              </label>
              <textarea
                id="certificate"
                value={settings.certificate}
                onChange={(e) => setSettings((prev) => ({ ...prev, certificate: e.target.value }))}
                placeholder="-----BEGIN CERTIFICATE-----&#10;...&#10;-----END CERTIFICATE-----"
                rows={5}
                className="w-full px-3 py-2 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors resize-none"
              />
              <p className="mt-1 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                Collez le certificat public de votre fournisseur d&apos;identite (IdP)
              </p>
            </div>
          </div>
        </div>

        {/* Domaines autorises */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-[14px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
              <Globe className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Domaines autorises
              </h2>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Seuls les emails de ces domaines peuvent utiliser SSO
              </p>
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddDomain()}
              placeholder="exemple.com"
              className="flex-1 h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors"
            />
            <button
              onClick={handleAddDomain}
              disabled={!newDomain}
              className="h-10 px-4 text-sm font-medium text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-[10px] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Ajouter
            </button>
          </div>

          {settings.allowedDomains.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {settings.allowedDomains.map((domain) => (
                <span
                  key={domain}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-[#F5F7F9] dark:bg-[#0D1117] text-sm text-[#0D0F14] dark:text-[#E6EDF3] rounded-full"
                >
                  {domain}
                  <button
                    onClick={() => handleRemoveDomain(domain)}
                    className="ml-1 text-[#9BA0A6] hover:text-[#B42318] transition-colors"
                    aria-label={`Supprimer ${domain}`}
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
              Aucun domaine configure - tous les domaines seront acceptes
            </p>
          )}
        </div>

        {/* Forcer SSO */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6 border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[14px] bg-amber-100 dark:bg-amber-900/20 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Forcer SSO
                </h2>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Bloquer la connexion classique (email/mot de passe)
                </p>
              </div>
            </div>
            <AnimatedCheckbox
              id="force-sso"
              checked={settings.forceSso}
              onChange={(checked) => setSettings((prev) => ({ ...prev, forceSso: checked }))}
              aria-label="Forcer SSO"
            />
          </div>

          {settings.forceSso && (
            <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-[14px]">
              <p className="text-sm text-amber-700 dark:text-amber-300">
                <strong>Attention:</strong> Les utilisateurs ne pourront plus se connecter avec email/mot de passe.
                Assurez-vous que le SSO est correctement configure et teste avant d&apos;activer cette option.
              </p>
            </div>
          )}
        </div>

        {/* Test SSO */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[14px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
                <PlayCircle className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Tester la connexion SSO
                </h2>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Verifiez que la configuration fonctionne correctement
                </p>
              </div>
            </div>
            <button
              onClick={handleTestSSO}
              disabled={isTesting || !settings.entityId || !settings.ssoUrl || !settings.certificate}
              className="inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-white bg-[#0066FF] hover:bg-[#0052CC] rounded-[10px] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PlayCircle className="w-4 h-4" />
              {isTesting ? 'Test en cours...' : 'Tester connexion SSO'}
            </button>
          </div>

          {testResult && (
            <div
              className={`mt-4 p-3 rounded-[14px] ${
                testResult.success
                  ? 'bg-[#E8F5E9] dark:bg-[#147A3A]/20 text-[#147A3A] dark:text-[#4ADE80]'
                  : 'bg-red-50 dark:bg-red-900/20 text-[#B42318] dark:text-red-400'
              }`}
            >
              <div className="flex items-center gap-2">
                {testResult.success ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <XCircle className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">{testResult.message}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
