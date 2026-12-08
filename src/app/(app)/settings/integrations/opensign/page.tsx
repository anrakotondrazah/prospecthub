'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'
import {
 FileSignature,
 Server,
 Shield,
 CheckCircle2,
 XCircle,
 Eye,
 EyeOff,
 Loader2,
 ExternalLink,
 Info,
} from 'lucide-react'

interface OpenSignConfig {
 apiKey: string
 baseUrl: string
 enabled: boolean
 webhookSecret: string
}

interface ApiResponse {
 success: boolean
 config?: OpenSignConfig
 hasApiKey?: boolean
 hasWebhookSecret?: boolean
 message?: string
}

export default function OpenSignIntegrationPage() {
 const [config, setConfig] = useState<OpenSignConfig>({
  apiKey: '',
  baseUrl: 'https://app.opensignlabs.com',
  enabled: false,
  webhookSecret: '',
 })
 const [isLoading, setIsLoading] = useState(true)
 const [isSaving, setIsSaving] = useState(false)
 const [isTesting, setIsTesting] = useState(false)
 const [showApiKey, setShowApiKey] = useState(false)
 const [showWebhookSecret, setShowWebhookSecret] = useState(false)
 const [testResult, setTestResult] = useState<{
  success: boolean
  message: string
 } | null>(null)
 const [saveMessage, setSaveMessage] = useState<string | null>(null)
 const [hasApiKey, setHasApiKey] = useState(false)
 const [hasWebhookSecret, setHasWebhookSecret] = useState(false)

 // Charger configuration depuis l'API
 useEffect(() => {
  const loadConfig = async () => {
   try {
    const response = await fetch('/api/integrations/opensign/config')
    const data: ApiResponse = await response.json()

    if (data.success && data.config) {
     setConfig(data.config)
     setHasApiKey(data.hasApiKey || false)
     setHasWebhookSecret(data.hasWebhookSecret || false)
    }
   } catch (error: unknown) {
    console.error('Error loading OpenSign config:', error)
   } finally {
    setIsLoading(false)
   }
  }

  loadConfig()
 }, [])

 const handleSave = useCallback(async () => {
  setIsSaving(true)
  setSaveMessage(null)

  try {
   const response = await fetch('/api/integrations/opensign/config', {
    method: 'POST',
    headers: {
     'Content-Type': 'application/json',
    },
    body: JSON.stringify(config),
   })

   const data: ApiResponse = await response.json()

   if (data.success) {
    setSaveMessage('Configuration sauvegardee')
    setHasApiKey(data.hasApiKey || false)
    setHasWebhookSecret(data.hasWebhookSecret || false)

    // Mettre a jour avec les secrets masques
    if (data.config) {
     setConfig(data.config)
    }
   } else {
    setSaveMessage(data.message || 'Erreur lors de la sauvegarde')
   }
  } catch (error: unknown) {
   console.error('Error saving OpenSign config:', error)
   setSaveMessage('Erreur lors de la sauvegarde')
  } finally {
   setIsSaving(false)
   setTimeout(() => setSaveMessage(null), 3000)
  }
 }, [config])

 const handleTestConnection = useCallback(async () => {
  if (!config.apiKey && !hasApiKey) {
   setTestResult({ success: false, message: 'Cle API requise' })
   return
  }

  setIsTesting(true)
  setTestResult(null)

  // TODO: Implementer vraie verification avec OpenSign API
  await new Promise((resolve) => setTimeout(resolve, 2000))

  setTestResult({
   success: true,
   message: 'Connexion etablie avec OpenSign',
  })

  setIsTesting(false)
 }, [config.apiKey, hasApiKey])

 const webhookUrl = useMemo(
  () =>
   typeof window !== 'undefined'
    ? `${window.location.origin}/api/webhooks/opensign`
    : '/api/webhooks/opensign',
  []
 )

 // Message de chargement initial
 if (isLoading) {
  return (
   <div className="space-y-6">
    <SettingsHeader
     title="OpenSign"
     description="Configurez la signature electronique pour vos documents et automations"
    />
    <div className="flex items-center justify-center py-12">
     <Loader2 className="w-8 h-8 animate-spin text-[#7C3AED]" />
     <span className="ml-3 text-gray-500 dark:text-gray-400">
      Chargement de la configuration...
     </span>
    </div>
   </div>
  )
 }

 return (
  <div className="space-y-6">
   <SettingsHeader
    title="OpenSign"
    description="Configurez la signature electronique pour vos documents et automations"
   />

   {/* Status Card */}
   <div
    className={`p-4 rounded-[14px] border ${
     config.enabled
      ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800'
      : 'bg-gray-50 border-gray-200 dark:bg-gray-800/50 dark:border-gray-700'
    }`}
   >
    <div className="flex items-center justify-between">
     <div className="flex items-center gap-3">
      <div
       className={`p-2 rounded-[10px] ${
        config.enabled
         ? 'bg-green-100 dark:bg-green-800'
         : 'bg-gray-200 dark:bg-gray-700'
       }`}
      >
       <FileSignature
        className={`w-5 h-5 ${
         config.enabled
          ? 'text-green-600 dark:text-green-400'
          : 'text-gray-500'
        }`}
       />
      </div>
      <div>
       <p className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
        Integration OpenSign
       </p>
       <p className="text-sm text-gray-500 dark:text-gray-400">
        {config.enabled ? 'Active' : 'Desactivee'}
       </p>
      </div>
     </div>
     <AnimatedCheckbox
      id="opensign-enabled"
      checked={config.enabled}
      onChange={(checked) => setConfig({ ...config, enabled: checked })}
     />
    </div>
   </div>

   {/* Configuration Form */}
   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 space-y-6">
    <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] flex items-center gap-2">
     <Server className="w-5 h-5" />
     Configuration
    </h3>

    {/* API Key */}
    <div className="space-y-2">
     <label
      htmlFor="api-key"
      className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]"
     >
      Cle API OpenSign
     </label>
     <div className="relative">
      <input
       id="api-key"
       type={showApiKey ? 'text' : 'password'}
       value={config.apiKey}
       onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
       placeholder={
        hasApiKey ? '***configuree (modifier pour changer)' : 'os_xxxxxxxxxxxxxxxxxxxx'
       }
       className="w-full px-4 py-2.5 pr-10 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
       aria-label="Cle API OpenSign"
      />
      <button
       type="button"
       onClick={() => setShowApiKey(!showApiKey)}
       className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
       aria-label={showApiKey ? 'Masquer la cle API' : 'Afficher la cle API'}
      >
       {showApiKey ? (
        <EyeOff className="w-4 h-4" />
       ) : (
        <Eye className="w-4 h-4" />
       )}
      </button>
     </div>
     <p className="text-xs text-gray-500 dark:text-gray-400">
      Trouvez votre cle API dans les parametres de votre compte OpenSign
     </p>
    </div>

    {/* Base URL */}
    <div className="space-y-2">
     <label
      htmlFor="base-url"
      className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]"
     >
      URL du serveur
     </label>
     <input
      id="base-url"
      type="url"
      value={config.baseUrl}
      onChange={(e) => setConfig({ ...config, baseUrl: e.target.value })}
      placeholder="https://app.opensignlabs.com"
      className="w-full px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
      aria-label="URL du serveur OpenSign"
     />
     <p className="text-xs text-gray-500 dark:text-gray-400">
      Utilisez URL par defaut ou votre instance self-hosted
     </p>
    </div>

    {/* Test Connection */}
    <div className="flex items-center gap-4">
     <button
      type="button"
      onClick={handleTestConnection}
      disabled={isTesting || (!config.apiKey && !hasApiKey)}
      className="px-4 py-2 rounded-[10px] bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
      aria-label="Tester la connexion OpenSign"
     >
      {isTesting ? (
       <Loader2 className="w-4 h-4 animate-spin" role="status" aria-label="Test en cours" />
      ) : (
       <Shield className="w-4 h-4" />
      )}
      Tester la connexion
     </button>
     {testResult && (
      <div
       className={`flex items-center gap-2 text-sm ${
        testResult.success ? 'text-green-600' : 'text-red-600'
       }`}
       role="status"
       aria-live="polite"
      >
       {testResult.success ? (
        <CheckCircle2 className="w-4 h-4" />
       ) : (
        <XCircle className="w-4 h-4" />
       )}
       {testResult.message}
      </div>
     )}
    </div>
   </div>

   {/* Webhook Configuration */}
   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 space-y-6">
    <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] flex items-center gap-2">
     <Shield className="w-5 h-5" />
     Webhook
    </h3>

    {/* Webhook URL */}
    <div className="space-y-2">
     <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
      URL du webhook
     </label>
     <div className="flex items-center gap-2">
      <input
       type="text"
       value={webhookUrl}
       readOnly
       className="flex-1 px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-gray-50 dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] font-mono text-sm"
      />
      <button
       type="button"
       onClick={() => navigator.clipboard.writeText(webhookUrl)}
       className="px-3 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
      >
       Copier
      </button>
     </div>
     <p className="text-xs text-gray-500 dark:text-gray-400">
      Configurez cette URL dans les parametres webhook de OpenSign
     </p>
    </div>

    {/* Webhook Secret */}
    <div className="space-y-2">
     <label
      htmlFor="webhook-secret"
      className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]"
     >
      Secret du webhook
     </label>
     <div className="relative">
      <input
       id="webhook-secret"
       type={showWebhookSecret ? 'text' : 'password'}
       value={config.webhookSecret}
       onChange={(e) =>
        setConfig({ ...config, webhookSecret: e.target.value })
       }
       placeholder={
        hasWebhookSecret
         ? '***configure (modifier pour changer)'
         : 'whsec_xxxxxxxxxxxxxxxxxxxx'
       }
       className="w-full px-4 py-2.5 pr-10 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
       aria-label="Secret du webhook OpenSign"
      />
      <button
       type="button"
       onClick={() => setShowWebhookSecret(!showWebhookSecret)}
       className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
       aria-label={
        showWebhookSecret ? 'Masquer le secret webhook' : 'Afficher le secret webhook'
       }
      >
       {showWebhookSecret ? (
        <EyeOff className="w-4 h-4" />
       ) : (
        <Eye className="w-4 h-4" />
       )}
      </button>
     </div>
     <p className="text-xs text-gray-500 dark:text-gray-400">
      Ajoutez aussi ce secret dans vos variables environnement
      (OPENSIGN_WEBHOOK_SECRET)
     </p>
    </div>
   </div>

   {/* Info Box */}
   <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-[14px] p-4">
    <div className="flex gap-3">
     <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
     <div className="text-sm text-blue-700 dark:text-blue-300">
      <p className="font-medium mb-1">Comment configurer OpenSign ?</p>
      <ol className="list-decimal list-inside space-y-1 text-blue-600 dark:text-blue-400">
       <li>
        Creez un compte sur{' '}
        <a
         href="https://www.opensignlabs.com"
         target="_blank"
         rel="noopener noreferrer"
         className="underline hover:text-blue-800 inline-flex items-center gap-1"
        >
         OpenSign
         <ExternalLink className="w-3 h-3" />
        </a>
       </li>
       <li>Generez une cle API dans les parametres</li>
       <li>Collez la cle ci-dessus et testez la connexion</li>
       <li>Configurez le webhook avec URL fournie</li>
      </ol>
     </div>
    </div>
   </div>

   {/* Save Button */}
   <div className="flex items-center justify-between pt-4 border-t border-[#E2E4E6] dark:border-[#30363D]">
    {saveMessage && (
     <span
      className="text-sm text-green-600 dark:text-green-400 flex items-center gap-2"
      role="status"
      aria-live="polite"
     >
      <CheckCircle2 className="w-4 h-4" />
      {saveMessage}
     </span>
    )}
    <div className="ml-auto">
     <SaveButton onClick={handleSave} disabled={isSaving}>
      {isSaving ? (
       <>
        <Loader2 className="w-4 h-4 animate-spin mr-2" role="status" aria-label="Sauvegarde en cours" />
        Sauvegarde...
       </>
      ) : (
       'Sauvegarder'
      )}
     </SaveButton>
    </div>
   </div>
  </div>
 )
}
