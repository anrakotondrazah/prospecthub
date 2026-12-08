'use client'

import { useState, useEffect } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { AnimatedCheckbox, SaveButton, FillButton } from '@/components/ui/buttons'
import {
 Link2,
 CheckCircle2,
 XCircle,
 Eye,
 EyeOff,
 Loader2,
 RefreshCw,
 ArrowLeft,
 Info,
} from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface HubSpotConfig {
 enabled: boolean
 accessToken: string
 portalId: string
 lastSync: string | null
}

interface ApiResponse {
 success: boolean
 config?: HubSpotConfig
 hasAccessToken?: boolean
 message?: string
 lastSync?: string
}

interface TestResult {
 success: boolean
 message: string
}

export default function HubSpotIntegrationPage() {
 const [config, setConfig] = useState<HubSpotConfig>({
  enabled: false,
  accessToken: '',
  portalId: '',
  lastSync: null,
 })
 const [isLoading, setIsLoading] = useState(true)
 const [isSaving, setIsSaving] = useState(false)
 const [isTesting, setIsTesting] = useState(false)
 const [isSyncing, setIsSyncing] = useState(false)
 const [showAccessToken, setShowAccessToken] = useState(false)
 const [testResult, setTestResult] = useState<TestResult | null>(null)
 const [saveMessage, setSaveMessage] = useState<string | null>(null)
 const [hasAccessToken, setHasAccessToken] = useState(false)

 // Charger la configuration depuis l'API
 useEffect(() => {
  const loadConfig = async () => {
   try {
    const response = await fetch('/api/integrations/hubspot/config')
    const data: ApiResponse = await response.json()

    if (data.success && data.config) {
     setConfig(data.config)
     setHasAccessToken(data.hasAccessToken || false)
    }
   } catch (error: unknown) {
    console.error('Erreur lors du chargement de la configuration HubSpot:', error)
   } finally {
    setIsLoading(false)
   }
  }

  loadConfig()
 }, [])

 const handleSave = async () => {
  setIsSaving(true)
  setSaveMessage(null)

  try {
   const response = await fetch('/api/integrations/hubspot/config', {
    method: 'POST',
    headers: {
     'Content-Type': 'application/json',
    },
    body: JSON.stringify(config),
   })

   const data: ApiResponse = await response.json()

   if (data.success) {
    setSaveMessage('Configuration sauvegardee')
    setHasAccessToken(data.hasAccessToken || false)

    if (data.config) {
     setConfig(data.config)
    }
   } else {
    setSaveMessage(data.message || 'Erreur lors de la sauvegarde')
   }
  } catch (error: unknown) {
   console.error('Erreur lors de la sauvegarde:', error)
   setSaveMessage('Erreur lors de la sauvegarde')
  } finally {
   setIsSaving(false)
   setTimeout(() => setSaveMessage(null), 3000)
  }
 }

 const handleTestConnection = async () => {
  if (!config.accessToken && !hasAccessToken) {
   setTestResult({ success: false, message: 'Access Token requis' })
   return
  }

  if (!config.portalId) {
   setTestResult({ success: false, message: 'Portal ID requis' })
   return
  }

  setIsTesting(true)
  setTestResult(null)

  try {
   const response = await fetch('/api/integrations/hubspot/test', {
    method: 'POST',
    headers: {
     'Content-Type': 'application/json',
    },
   })

   const data: ApiResponse = await response.json()

   setTestResult({
    success: data.success,
    message: data.message || (data.success ? 'Connexion etablie avec HubSpot' : 'Echec de la connexion'),
   })
  } catch (error: unknown) {
   console.error('Erreur lors du test de connexion:', error)
   setTestResult({
    success: false,
    message: 'Erreur lors du test de connexion',
   })
  } finally {
   setIsTesting(false)
  }
 }

 const handleSyncNow = async () => {
  if (!config.enabled) {
   setTestResult({ success: false, message: 'Integration desactivee' })
   return
  }

  if (!config.accessToken && !hasAccessToken) {
   setTestResult({ success: false, message: 'Access Token requis' })
   return
  }

  setIsSyncing(true)
  setTestResult(null)

  try {
   const response = await fetch('/api/integrations/hubspot/sync', {
    method: 'POST',
    headers: {
     'Content-Type': 'application/json',
    },
   })

   const data: ApiResponse = await response.json()

   if (data.success) {
    setTestResult({
     success: true,
     message: 'Synchronisation terminee',
    })

    if (data.lastSync) {
     setConfig((prev) => ({ ...prev, lastSync: data.lastSync || null }))
    }
   } else {
    setTestResult({
     success: false,
     message: data.message || 'Echec de la synchronisation',
    })
   }
  } catch (error: unknown) {
   console.error('Erreur lors de la synchronisation:', error)
   setTestResult({
    success: false,
    message: 'Erreur lors de la synchronisation',
   })
  } finally {
   setIsSyncing(false)
  }
 }

 if (isLoading) {
  return (
   <div className="space-y-6">
    <SettingsHeader
     title="HubSpot"
     description="Integrez votre compte HubSpot pour synchroniser contacts, deals et automations"
     breadcrumbs={[{ label: 'Integrations', href: '/settings/integrations' }]}
    />
    <div className="flex items-center justify-center py-12">
     <Loader2 className="w-8 h-8 animate-spin text-[#7C3AED]" aria-hidden="true" />
     <span className="ml-3 text-[#4E525A] dark:text-[#8B949E]" role="status">
      Chargement de la configuration...
     </span>
    </div>
   </div>
  )
 }

 return (
  <div className="space-y-6">
   {/* Header */}
   <SettingsHeader
    title="HubSpot"
    description="Integrez votre compte HubSpot pour synchroniser contacts, deals et automations"
    breadcrumbs={[{ label: 'Integrations', href: '/settings/integrations' }]}
   />

   {/* Status Card */}
   <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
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
       <Link2
        className={`w-5 h-5 ${
         config.enabled
          ? 'text-green-600 dark:text-green-400'
          : 'text-gray-500'
        }`}
        aria-hidden="true"
       />
      </div>
      <div>
       <p className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
        Integration HubSpot
       </p>
       <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
        {config.enabled ? 'Active' : 'Desactivee'}
       </p>
      </div>
     </div>
     <AnimatedCheckbox
      id="hubspot-enabled"
      checked={config.enabled}
      onChange={(checked) => setConfig({ ...config, enabled: checked })}
      aria-label="Activer l'integration HubSpot"
     />
    </div>
   </motion.div>

   {/* Configuration Form */}
   <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: 0.1 }}
    className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 space-y-6"
   >
    <div className="flex items-center justify-between">
     <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] flex items-center gap-2">
      <Link2 className="w-5 h-5 text-[#7C3AED]" aria-hidden="true" />
      Configuration
     </h3>
     {saveMessage && (
      <span
       className={`text-sm font-medium ${
        saveMessage.toLowerCase().includes('erreur')
         ? 'text-[#B42318]'
         : 'text-[#147A3A]'
       }`}
       role="status"
       aria-live="polite"
      >
       {saveMessage}
      </span>
     )}
    </div>

    {/* Access Token */}
    <div className="space-y-2">
     <label
      htmlFor="access-token"
      className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]"
     >
      Access Token
     </label>
     <div className="relative">
      <input
       id="access-token"
       type={showAccessToken ? 'text' : 'password'}
       value={config.accessToken}
       onChange={(e) => setConfig({ ...config, accessToken: e.target.value })}
       placeholder={
        hasAccessToken ? '***configure (modifier pour changer)' : 'pat-eu1-xxxxxxxxxxxxxxxxxxxx'
       }
       className="w-full h-10 px-3 pr-10 font-mono bg-[#F5F6F8] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] placeholder-[#4E525A] dark:placeholder-[#8B949E] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
       aria-label="Access Token HubSpot"
      />
      <button
       type="button"
       onClick={() => setShowAccessToken(!showAccessToken)}
       className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
       aria-label={showAccessToken ? 'Masquer le token' : 'Afficher le token'}
      >
       {showAccessToken ? (
        <EyeOff className="w-4 h-4" aria-hidden="true" />
       ) : (
        <Eye className="w-4 h-4" aria-hidden="true" />
       )}
      </button>
     </div>
     <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
      Obtenez votre Access Token dans les parametres de votre compte HubSpot
     </p>
    </div>

    {/* Portal ID */}
    <div className="space-y-2">
     <label
      htmlFor="portal-id"
      className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]"
     >
      Portal ID
     </label>
     <input
      id="portal-id"
      type="text"
      value={config.portalId}
      onChange={(e) => setConfig({ ...config, portalId: e.target.value })}
      placeholder="12345678"
      className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder-[#4E525A] dark:placeholder-[#8B949E] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
      aria-label="Portal ID HubSpot"
     />
     <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
      Trouvez votre Portal ID dans l&apos;URL de votre compte HubSpot
     </p>
    </div>

    {/* Action Buttons */}
    <div className="flex flex-wrap items-center gap-3 pt-2">
     <SaveButton onClick={handleSave} disabled={isSaving} isSaving={isSaving} saveMessage={null}>
      {isSaving ? 'Enregistrement...' : 'Enregistrer'}
     </SaveButton>

     <FillButton
      onClick={handleTestConnection}
      disabled={isTesting || (!config.accessToken && !hasAccessToken) || !config.portalId}
      className="flex items-center gap-2"
      title="Tester la connexion a HubSpot"
     >
      {isTesting ? (
       <>
        <Loader2 className="w-4 h-4 animate-spin" role="status" aria-label="Test en cours" />
        <span>Test...</span>
       </>
      ) : (
       <>
        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
        <span>Tester connexion</span>
       </>
      )}
     </FillButton>

     <FillButton
      onClick={handleSyncNow}
      disabled={isSyncing || !config.enabled || (!config.accessToken && !hasAccessToken)}
      variant="success"
      className="flex items-center gap-2"
      title="Synchroniser maintenant avec HubSpot"
     >
      {isSyncing ? (
       <>
        <Loader2 className="w-4 h-4 animate-spin" role="status" aria-label="Synchronisation en cours" />
        <span>Sync...</span>
       </>
      ) : (
       <>
        <RefreshCw className="w-4 h-4" aria-hidden="true" />
        <span>Synchroniser maintenant</span>
       </>
      )}
     </FillButton>
    </div>

    {/* Test Result */}
    {testResult && (
     <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className={`flex items-center gap-2 p-3 rounded-[10px] text-sm ${
       testResult.success
        ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
        : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
      }`}
      role="status"
      aria-live="polite"
     >
      {testResult.success ? (
       <CheckCircle2 className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
      ) : (
       <XCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
      )}
      <span>{testResult.message}</span>
     </motion.div>
    )}
   </motion.div>

   {/* Sync Status */}
   <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: 0.2 }}
    className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6"
   >
    <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4 flex items-center gap-2">
     <RefreshCw className="w-5 h-5 text-[#7C3AED]" aria-hidden="true" />
     Synchronisation
    </h3>

    <div className="flex items-center justify-between">
     <div>
      <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Derniere synchronisation</p>
      <p className="text-base font-medium text-[#0D0F14] dark:text-[#E6EDF3] mt-1">
       {config.lastSync
        ? new Date(config.lastSync).toLocaleString('fr-FR', {
          dateStyle: 'medium',
          timeStyle: 'short',
         })
        : 'Jamais synchronise'}
      </p>
     </div>
     <div
      className={`px-3 py-1.5 rounded-[10px] text-xs font-medium ${
       config.enabled
        ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
      }`}
     >
      {config.enabled ? 'Connecte' : 'Deconnecte'}
     </div>
    </div>
   </motion.div>

   {/* Info Box */}
   <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: 0.3 }}
    className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-[14px] p-4"
   >
    <div className="flex gap-3">
     <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
     <div className="text-sm text-blue-700 dark:text-blue-300">
      <p className="font-medium mb-1">Comment configurer HubSpot ?</p>
      <ol className="list-decimal list-inside space-y-1 text-blue-600 dark:text-blue-400">
       <li>Connectez-vous a votre compte HubSpot</li>
       <li>Allez dans Parametres → Integrations → Private Apps</li>
       <li>Creez une nouvelle Private App avec les scopes necessaires</li>
       <li>Copiez l&apos;Access Token genere</li>
       <li>Trouvez votre Portal ID dans l&apos;URL (app.hubspot.com/contacts/12345678)</li>
       <li>Collez les informations ci-dessus et testez la connexion</li>
      </ol>
     </div>
    </div>
   </motion.div>
  </div>
 )
}
