'use client'

// TODO: Scoper STORAGE_KEY par userId pour isolation multi-comptes

import { useState } from 'react'

const STORAGE_KEY = 'prospecthub_email_sending_settings'

interface EmailSendingSettingsForm {
  domain: string
  senderEmail: string
}

const defaultSettings: EmailSendingSettingsForm = {
  domain: 'mail.prospecthub.com',
  senderEmail: 'noreply@prospecthub.com',
}
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import {
  Mail,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  XCircle,
  TrendingUp,
  Shield,
} from 'lucide-react'

type DnsStatus = 'verified' | 'pending' | 'error'

interface DnsRecord {
  type: string
  name: string
  value: string
  status: DnsStatus
}

interface QuotaInfo {
  used: number
  limit: number
  period: string
}

const mockDnsRecords: DnsRecord[] = [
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
    status: 'verified',
  },
  {
    type: 'TXT',
    name: '_dmarc.prospecthub.com',
    value: 'v=DMARC1; p=quarantine; rua=mailto:dmarc@prospecthub.com',
    status: 'pending',
  },
]

const mockQuotas: QuotaInfo[] = [
  { used: 847, limit: 1000, period: 'jour' },
  { used: 6234, limit: 10000, period: 'mois' },
]

export default function EmailSendingPage() {
  // Settings state with lazy initialization from localStorage
  const [settings, setSettings] = useState<EmailSendingSettingsForm>(() => {
    if (typeof window === 'undefined') return defaultSettings
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        if (data && typeof data === 'object') {
          return { ...defaultSettings, ...data }
        }
      }
    } catch (err) {
      console.error('Failed to load settings:', err)
    }
    return defaultSettings
  })

  // Destructure for easier access
  const { domain, senderEmail } = settings

  const updateSetting = <K extends keyof EmailSendingSettingsForm>(key: K, value: EmailSendingSettingsForm[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const [domainStatus, setDomainStatus] = useState<'verified' | 'pending'>('verified')
  const [deliverabilityScore] = useState(94)
  const [isVerifying, setIsVerifying] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [verifyMessage, setVerifyMessage] = useState<string | null>(null)

  const handleVerifyDns = async () => {
    setIsVerifying(true)
    setVerifyMessage(null)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setVerifyMessage('Verification DNS (Mode demo)')
    setIsVerifying(false)
    setTimeout(() => setVerifyMessage(null), 3000)
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)
    try {
      await new Promise((resolve) => setTimeout(resolve, 500))
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
      setSaveMessage({ type: 'success', text: 'Preferences enregistrees (non appliquees au moteur)' })
    } catch (err) {
      console.error('Failed to save settings:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de sauvegarde' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  const getStatusIcon = (status: DnsStatus) => {
    switch (status) {
      case 'verified':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />
      case 'pending':
        return <AlertCircle className="w-4 h-4 text-amber-600" />
      case 'error':
        return <XCircle className="w-4 h-4 text-red-600" />
    }
  }

  const getStatusLabel = (status: DnsStatus) => {
    switch (status) {
      case 'verified':
        return <span className="text-green-600">Verifie</span>
      case 'pending':
        return <span className="text-amber-600">En attente</span>
      case 'error':
        return <span className="text-red-600">Erreur</span>
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 70) return 'text-amber-600'
    return 'text-red-600'
  }

  const getScoreGradient = (score: number) => {
    if (score >= 90) return 'from-green-500 to-green-600'
    if (score >= 70) return 'from-amber-500 to-amber-600'
    return 'from-red-500 to-red-600'
  }

  return (
    <div>
      <SettingsHeader
        title="Envoi d'emails"
        description="Configurez votre domaine d'envoi et surveillez votre delivrabilite"
        breadcrumbs={[{ label: 'Communications', href: '/settings/communications' }]}
      />

      <div className="space-y-6">
        {/* Domain Status */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Domaine d&apos;envoi
              </h2>
            </div>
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="domain-input" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Domaine actuel
              </label>
              <div className="flex items-center gap-3">
                <input
                  id="domain-input"
                  type="text"
                  value={domain}
                  onChange={(e) => updateSetting('domain', e.target.value)}
                  className="flex-1 h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                />
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
                    domainStatus === 'verified'
                      ? 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                      : 'bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {domainStatus === 'verified' ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5" />
                  )}
                  {domainStatus === 'verified' ? 'Verifie' : 'En attente'}
                </span>
              </div>
            </div>

            <div>
              <label htmlFor="sender-email" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Adresse expediteur par defaut
              </label>
              <input
                id="sender-email"
                type="email"
                value={senderEmail}
                onChange={(e) => updateSetting('senderEmail', e.target.value)}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                placeholder="noreply@votredomaine.com"
              />
            </div>
          </div>
        </div>

        {/* DNS Records */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Records DNS requis
              </h2>
            </div>
            <div className="flex items-center gap-3">
              {verifyMessage && (
                <span className="text-sm text-amber-600">{verifyMessage}</span>
              )}
              <button
                onClick={handleVerifyDns}
                disabled={isVerifying}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#0066FF] dark:text-[#58A6FF] border border-[#0066FF] dark:border-[#58A6FF] rounded-[14px] hover:bg-[#0066FF]/5 dark:hover:bg-[#58A6FF]/10 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${isVerifying ? 'animate-spin' : ''}`} aria-hidden="true" />
                {isVerifying ? <span role="status">Verification...</span> : 'Verifier DNS'}
              </button>
            </div>
          </div>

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
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        {getStatusIcon(record.status)}
                        {getStatusLabel(record.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sending Limits */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Limites d&apos;envoi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockQuotas.map((quota, index) => {
              const percentage = Math.round((quota.used / quota.limit) * 100)
              const isWarning = percentage >= 80
              const isDanger = percentage >= 95

              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#4E525A] dark:text-[#8B949E]">
                      Quota {quota.period}
                    </span>
                    <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {quota.used.toLocaleString()} / {quota.limit.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-2 bg-[#F5F6F8] dark:bg-[#0D1117] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isDanger
                          ? 'bg-red-500'
                          : isWarning
                          ? 'bg-amber-500'
                          : 'bg-[#0066FF]'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                    {percentage}% utilise
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Deliverability Score */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-6">
            Reputation et delivrabilite
          </h2>

          <div className="flex items-center gap-8">
            {/* Score Gauge */}
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-[#E2E4E6] dark:text-[#30363D]"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${(deliverabilityScore / 100) * 251.2} 251.2`}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" className={`${deliverabilityScore >= 90 ? 'stop-color-green-500' : deliverabilityScore >= 70 ? 'stop-color-amber-500' : 'stop-color-red-500'}`} stopColor={deliverabilityScore >= 90 ? '#22c55e' : deliverabilityScore >= 70 ? '#f59e0b' : '#ef4444'} />
                    <stop offset="100%" className={`${deliverabilityScore >= 90 ? 'stop-color-green-600' : deliverabilityScore >= 70 ? 'stop-color-amber-600' : 'stop-color-red-600'}`} stopColor={deliverabilityScore >= 90 ? '#16a34a' : deliverabilityScore >= 70 ? '#d97706' : '#dc2626'} />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-3xl font-bold ${getScoreColor(deliverabilityScore)}`}>
                  {deliverabilityScore}
                </span>
              </div>
            </div>

            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                  SPF configure correctement
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                  DKIM valide
                </span>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                  DMARC en attente de verification
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
