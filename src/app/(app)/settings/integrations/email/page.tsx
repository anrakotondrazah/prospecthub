'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import {
  Mail,
  Server,
  Shield,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Send,
  ExternalLink,
  Loader2,
} from 'lucide-react'

type EmailProvider = 'resend' | 'smtp' | 'sendgrid'

interface DnsRecord {
  type: string
  name: string
  value: string
  status: 'verified' | 'pending' | 'error'
}

const mockDnsRecords: DnsRecord[] = [
  {
    type: 'TXT',
    name: '_dmarc.prospecthub.com',
    value: 'v=DMARC1; p=quarantine; rua=mailto:dmarc@prospecthub.com',
    status: 'verified',
  },
  {
    type: 'TXT',
    name: 'prospecthub.com',
    value: 'v=spf1 include:_spf.resend.com ~all',
    status: 'verified',
  },
  {
    type: 'CNAME',
    name: 'resend._domainkey.prospecthub.com',
    value: 'resend._domainkey.prospecthub.com.cust-pk.resend.dev',
    status: 'pending',
  },
]

export default function EmailIntegrationPage() {
  const [provider, setProvider] = useState<EmailProvider>('resend')
  const [isSaving, setIsSaving] = useState(false)
  const [isTesting, setIsTesting] = useState(false)
  const [testEmail, setTestEmail] = useState('')
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)

  // Form states
  const [resendConfig, setResendConfig] = useState({
    apiKey: 're_xxxxxxxxxxxxxxxxxxxx',
    domain: 'mail.prospecthub.com',
  })

  const [smtpConfig, setSmtpConfig] = useState({
    host: '',
    port: '587',
    username: '',
    password: '',
    tls: true,
  })

  const [sendgridConfig, setSendgridConfig] = useState({
    apiKey: '',
  })

  const [saveMessage, setSaveMessage] = useState<string | null>(null)

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)
    // Simulate API call - local storage only for now
    await new Promise((resolve) => setTimeout(resolve, 1500))
    // Store in localStorage as fallback
    const config = provider === 'resend' ? resendConfig : provider === 'smtp' ? smtpConfig : sendgridConfig
    localStorage.setItem(`email_config_${provider}`, JSON.stringify(config))
    setSaveMessage('Configuration sauvegardee (locale uniquement)')
    setIsSaving(false)
    setTimeout(() => setSaveMessage(null), 3000)
  }

  const handleSendTest = async () => {
    if (!testEmail) return
    setIsTesting(true)
    setTestResult(null)
    // Simulate API call - demo mode
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setTestResult({
      success: true,
      message: `Mode demo - email non envoye (${testEmail})`,
    })
    setIsTesting(false)
  }

  const getStatusIcon = (status: DnsRecord['status']) => {
    switch (status) {
      case 'verified':
        return <CheckCircle2 className="w-4 h-4 text-green-500" />
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-amber-500" />
      case 'error':
        return <XCircle className="w-4 h-4 text-red-500" />
    }
  }

  const getStatusLabel = (status: DnsRecord['status']) => {
    switch (status) {
      case 'verified':
        return 'Vérifié'
      case 'pending':
        return 'En attente'
      case 'error':
        return 'Erreur'
    }
  }

  return (
    <div>
      <SettingsHeader
        title="Configuration Email"
        description="Configurez votre provider email pour les envois transactionnels"
        breadcrumbs={[{ label: 'Intégrations', href: '/settings/integrations' }]}
      />

      <div className="space-y-6">
        {/* Provider Selection */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Choisir un provider
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Resend */}
            <button
              onClick={() => setProvider('resend')}
              className={`p-4 rounded-[14px] border-2 text-left transition-all ${
                provider === 'resend'
                  ? 'border-[#0066FF] bg-[#0066FF]/5 dark:bg-[#0066FF]/10'
                  : 'border-[#E2E4E6] dark:border-[#30363D] hover:border-[#0066FF]/50'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-[10px] bg-black flex items-center justify-center">
                  <span className="text-white font-bold text-sm">R</span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                    Resend
                  </h3>
                  <span className="text-xs text-green-600 dark:text-green-400">Recommandé</span>
                </div>
              </div>
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                API moderne et fiable pour les emails transactionnels
              </p>
            </button>

            {/* SMTP */}
            <button
              onClick={() => setProvider('smtp')}
              className={`p-4 rounded-[14px] border-2 text-left transition-all ${
                provider === 'smtp'
                  ? 'border-[#0066FF] bg-[#0066FF]/5 dark:bg-[#0066FF]/10'
                  : 'border-[#E2E4E6] dark:border-[#30363D] hover:border-[#0066FF]/50'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-[10px] bg-[#F5F7F9] dark:bg-[#0D1117] flex items-center justify-center">
                  <Server className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                    SMTP Custom
                  </h3>
                </div>
              </div>
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                Utilisez votre propre serveur SMTP
              </p>
            </button>

            {/* SendGrid */}
            <button
              onClick={() => setProvider('sendgrid')}
              className={`p-4 rounded-[14px] border-2 text-left transition-all ${
                provider === 'sendgrid'
                  ? 'border-[#0066FF] bg-[#0066FF]/5 dark:bg-[#0066FF]/10'
                  : 'border-[#E2E4E6] dark:border-[#30363D] hover:border-[#0066FF]/50'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-[10px] bg-[#1A82E2] flex items-center justify-center">
                  <span className="text-white font-bold text-sm">SG</span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                    SendGrid
                  </h3>
                </div>
              </div>
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                Plateforme email de Twilio
              </p>
            </button>
          </div>
        </div>

        {/* Provider Configuration */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Configuration {provider === 'resend' ? 'Resend' : provider === 'smtp' ? 'SMTP' : 'SendGrid'}
            </h2>
            {saveMessage && (
              <span className="text-sm text-amber-600 dark:text-amber-400">{saveMessage}</span>
            )}
            <SaveButton onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Enregistrement...' : 'Enregistrer'}
            </SaveButton>
          </div>

          {/* Resend Config */}
          {provider === 'resend' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Clé API
                </label>
                <div className="relative">
                  <input
                    type={showApiKey ? 'text' : 'password'}
                    value={resendConfig.apiKey}
                    onChange={(e) =>
                      setResendConfig((prev) => ({ ...prev, apiKey: e.target.value }))
                    }
                    className="w-full h-10 px-3 pr-10 font-mono bg-[#F5F6F8] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                    placeholder="re_xxxxxxxxxxxxxxxx"
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]"
                  >
                    {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="mt-1 text-xs text-[#4E525A] dark:text-[#8B949E]">
                  Obtenez votre clé API sur{' '}
                  <a
                    href="https://resend.com/api-keys"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0066FF] dark:text-[#58A6FF] hover:underline"
                  >
                    resend.com
                  </a>
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Domaine vérifié
                </label>
                <input
                  type="text"
                  value={resendConfig.domain}
                  onChange={(e) =>
                    setResendConfig((prev) => ({ ...prev, domain: e.target.value }))
                  }
                  className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                  placeholder="mail.votredomaine.com"
                />
              </div>
            </div>
          )}

          {/* SMTP Config */}
          {provider === 'smtp' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Serveur SMTP (Host)
                </label>
                <input
                  type="text"
                  value={smtpConfig.host}
                  onChange={(e) => setSmtpConfig((prev) => ({ ...prev, host: e.target.value }))}
                  className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                  placeholder="smtp.example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Port
                </label>
                <input
                  type="text"
                  value={smtpConfig.port}
                  onChange={(e) => setSmtpConfig((prev) => ({ ...prev, port: e.target.value }))}
                  className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                  placeholder="587"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Nom d&apos;utilisateur
                </label>
                <input
                  type="text"
                  value={smtpConfig.username}
                  onChange={(e) => setSmtpConfig((prev) => ({ ...prev, username: e.target.value }))}
                  className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                  placeholder="user@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={smtpConfig.password}
                    onChange={(e) =>
                      setSmtpConfig((prev) => ({ ...prev, password: e.target.value }))
                    }
                    className="w-full h-10 px-3 pr-10 font-mono bg-[#F5F6F8] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                    placeholder="********"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={smtpConfig.tls}
                    onChange={(e) => setSmtpConfig((prev) => ({ ...prev, tls: e.target.checked }))}
                    className="w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#0066FF] focus:ring-[#0066FF]"
                  />
                  <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                    Activer TLS/SSL
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* SendGrid Config */}
          {provider === 'sendgrid' && (
            <div>
              <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Clé API SendGrid
              </label>
              <div className="relative">
                <input
                  type={showApiKey ? 'text' : 'password'}
                  value={sendgridConfig.apiKey}
                  onChange={(e) =>
                    setSendgridConfig((prev) => ({ ...prev, apiKey: e.target.value }))
                  }
                  className="w-full h-10 px-3 pr-10 font-mono bg-[#F5F6F8] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                  placeholder="SG.xxxxxxxxxxxxxxxx"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]"
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* DNS Configuration */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Configuration DNS (DKIM/SPF/DMARC)
            </h2>
          </div>

          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
            Ajoutez ces enregistrements DNS pour améliorer la délivrabilité de vos emails.
          </p>

          {/* Warning: domain must be configured first */}
          {provider === 'resend' && !resendConfig.domain && (
            <div className="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-[14px]">
              <p className="text-sm text-amber-700 dark:text-amber-400">
                Configurez d&apos;abord votre domaine dans la section Resend ci-dessus.
              </p>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Type
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Nom
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Valeur
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Statut
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockDnsRecords.map((record, index) => (
                  <tr
                    key={index}
                    className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0"
                  >
                    <td className="py-3 px-4">
                      <span className="font-mono bg-[#F5F6F8] dark:bg-[#0D1117] px-2 py-1 rounded text-xs">
                        {record.type}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <code className="text-xs text-[#0D0F14] dark:text-[#E6EDF3] break-all">
                        {record.name}
                      </code>
                    </td>
                    <td className="py-3 px-4 max-w-xs">
                      <code className="text-xs text-[#4E525A] dark:text-[#8B949E] break-all">
                        {record.value}
                      </code>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1.5">
                        {getStatusIcon(record.status)}
                        <span className="text-xs">{getStatusLabel(record.status)}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button className="px-4 py-2 text-sm font-medium text-[#0066FF] dark:text-[#58A6FF] border border-[#0066FF] dark:border-[#58A6FF] rounded-[10px] hover:bg-[#0066FF]/5 dark:hover:bg-[#58A6FF]/10 transition-colors">
              Revérifier DNS
            </button>
            <a
              href="https://docs.prospecthub.com/email/dns"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
            >
              <span>Guide de configuration</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Test Email */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
          <div className="flex items-center gap-3 mb-4">
            <Send className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Envoyer un email de test
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={testEmail}
              onChange={(e) => setTestEmail(e.target.value)}
              className="flex-1 h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              placeholder="test@example.com"
            />
            <button
              onClick={handleSendTest}
              disabled={isTesting || !testEmail}
              className="h-10 px-6 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors inline-flex items-center gap-2"
            >
              {isTesting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span role="status">Envoi en cours...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Envoyer test
                </>
              )}
            </button>
          </div>

          {testResult && (
            <div
              className={`mt-3 p-3 rounded-[10px] text-sm ${
                testResult.success
                  ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                  : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
              }`}
            >
              <div className="flex items-center gap-2">
                {testResult.success ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <XCircle className="w-4 h-4" />
                )}
                {testResult.message}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
