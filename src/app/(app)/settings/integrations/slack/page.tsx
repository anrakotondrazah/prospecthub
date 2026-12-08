'use client'

import { useState, useEffect, useCallback } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'
import {
 MessageSquare,
 CheckCircle2,
 XCircle,
 Eye,
 EyeOff,
 Loader2,
 ExternalLink,
 Info,
 Hash,
} from 'lucide-react'

interface SlackConfig {
 webhookUrl: string
 channel: string
 enabled: boolean
}

interface ApiResponse {
 success: boolean
 config?: SlackConfig
 hasWebhookUrl?: boolean
 message?: string
}

export default function SlackIntegrationPage() {
 const [config, setConfig] = useState<SlackConfig>({
  webhookUrl: '',
  channel: '#general',
  enabled: false,
 })
 const [isLoading, setIsLoading] = useState(true)
 const [isSaving, setIsSaving] = useState(false)
 const [isTesting, setIsTesting] = useState(false)
 const [showWebhookUrl, setShowWebhookUrl] = useState(false)
 const [testResult, setTestResult] = useState<{
  success: boolean
  message: string
 } | null>(null)
 const [saveMessage, setSaveMessage] = useState<string | null>(null)
 const [hasWebhookUrl, setHasWebhookUrl] = useState(false)

 // Charger configuration depuis l'API
 useEffect(() => {
  const loadConfig = async () => {
   try {
    const response = await fetch('/api/integrations/slack/config')
    const data: ApiResponse = await response.json()

    if (data.success && data.config) {
     setConfig(data.config)
     setHasWebhookUrl(data.hasWebhookUrl || false)
    }
   } catch (error: unknown) {
    console.error('Error loading Slack config:', error)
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
   const response = await fetch('/api/integrations/slack/config', {
    method: 'POST',
    headers: {
     'Content-Type': 'application/json',
    },
    body: JSON.stringify(config),
   })

   const data: ApiResponse = await response.json()

   if (data.success) {
    setSaveMessage('Configuration sauvegardee')
    setHasWebhookUrl(data.hasWebhookUrl || false)

    // Mettre a jour avec les secrets masques
    if (data.config) {
     setConfig(data.config)
    }
   } else {
    setSaveMessage(data.message || 'Erreur lors de la sauvegarde')
   }
  } catch (error: unknown) {
   console.error('Error saving Slack config:', error)
   setSaveMessage('Erreur lors de la sauvegarde')
  } finally {
   setIsSaving(false)
   setTimeout(() => setSaveMessage(null), 3000)
  }
 }, [config])

 const handleTestConnection = useCallback(async () => {
  if (!config.webhookUrl && !hasWebhookUrl) {
   setTestResult({ success: false, message: 'Webhook URL requise' })
   return
  }

  setIsTesting(true)
  setTestResult(null)

  try {
   const response = await fetch('/api/integrations/slack/test', {
    method: 'POST',
    headers: {
     'Content-Type': 'application/json',
    },
    body: JSON.stringify(config),
   })

   const data = await response.json()

   setTestResult({
    success: data.success,
    message: data.success
     ? 'Message de test envoye sur Slack'
     : data.message || 'Erreur de connexion',
   })
  } catch (error: unknown) {
   setTestResult({
    success: false,
    message: error instanceof Error ? error.message : 'Erreur inconnue',
   })
  } finally {
   setIsTesting(false)
  }
 }, [config, hasWebhookUrl])

 // Message de chargement initial
 if (isLoading) {
  return (
   <div className="space-y-6">
    <SettingsHeader
     title="Slack"
     description="Recevez des notifications dans Slack"
     breadcrumbs={[{ label: 'Integrations', href: '/settings/integrations' }]}
    />
    <div className="flex items-center justify-center py-12">
     <Loader2 className="w-8 h-8 animate-spin text-[#7C3AED]" />
     <span className="ml-3 text-gray-500 dark:text-gray-400">
      Chargement...
     </span>
    </div>
   </div>
  )
 }

 return (
  <div className="space-y-6">
   <SettingsHeader
    title="Slack"
    description="Recevez des notifications dans Slack pour les nouveaux leads et deals"
    breadcrumbs={[{ label: 'Integrations', href: '/settings/integrations' }]}
   />

   {/* Info Card */}
   <div className="bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] p-5 border border-[#E2E4E6] dark:border-[#30363D]">
    <div className="flex items-start gap-3">
     <Info className="w-5 h-5 text-[#7C3AED] dark:text-[#58A6FF] shrink-0 mt-0.5" />
     <div className="text-sm text-[#4E525A] dark:text-[#8B949E]">
      <p className="mb-2">
       Pour configurer l'integration Slack, vous devez creer un Incoming Webhook:
      </p>
      <ol className="list-decimal list-inside space-y-1 ml-2">
       <li>
        Allez sur{' '}
        <a
         href="https://api.slack.com/apps"
         target="_blank"
         rel="noopener noreferrer"
         className="text-[#7C3AED] dark:text-[#58A6FF] hover:underline inline-flex items-center gap-1"
        >
         api.slack.com/apps
         <ExternalLink className="w-3 h-3" />
        </a>
       </li>
       <li>Creez une nouvelle app ou selectionnez une existante</li>
       <li>Activez "Incoming Webhooks"</li>
       <li>Creez un nouveau webhook pour votre workspace</li>
       <li>Copiez l'URL du webhook ci-dessous</li>
      </ol>
     </div>
    </div>
   </div>

   {/* Configuration Form */}
   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
    <div className="p-6 space-y-6">
     {/* Webhook URL */}
     <div>
      <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
       Webhook URL
      </label>
      <div className="relative">
       <input
        type={showWebhookUrl ? 'text' : 'password'}
        value={config.webhookUrl}
        onChange={(e) =>
         setConfig({ ...config, webhookUrl: e.target.value })
        }
        placeholder={
         hasWebhookUrl
          ? '••••••••••••••••••••••••••••••••'
          : 'https://hooks.slack.com/services/...'
        }
        className="w-full h-10 px-3 pr-10 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent placeholder:text-[#9BA0A6] dark:placeholder:text-[#6E7681]"
       />
       <button
        type="button"
        onClick={() => setShowWebhookUrl(!showWebhookUrl)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9BA0A6] dark:text-[#6E7681] hover:text-[#4E525A] dark:hover:text-[#8B949E] transition-colors"
       >
        {showWebhookUrl ? (
         <EyeOff className="w-4 h-4" />
        ) : (
         <Eye className="w-4 h-4" />
        )}
       </button>
      </div>
      <p className="mt-1.5 text-xs text-[#4E525A] dark:text-[#8B949E]">
       URL du webhook Slack (commence par https://hooks.slack.com/services/)
      </p>
     </div>

     {/* Channel */}
     <div>
      <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
       Channel
      </label>
      <div className="relative">
       <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6] dark:text-[#6E7681]" />
       <input
        type="text"
        value={config.channel}
        onChange={(e) =>
         setConfig({ ...config, channel: e.target.value })
        }
        placeholder="general"
        className="w-full h-10 pl-10 pr-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent placeholder:text-[#9BA0A6] dark:placeholder:text-[#6E7681]"
       />
      </div>
      <p className="mt-1.5 text-xs text-[#4E525A] dark:text-[#8B949E]">
       Channel ou les notifications seront envoyees (avec ou sans #)
      </p>
     </div>

     {/* Enabled Toggle */}
     <div className="flex items-center justify-between">
      <div>
       <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
        Activer les notifications
       </p>
       <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-1">
        Envoyer automatiquement des notifications sur Slack
       </p>
      </div>
      <AnimatedCheckbox
       checked={config.enabled}
       onChange={(checked) => setConfig({ ...config, enabled: checked })}
      />
     </div>
    </div>
   </div>

   {/* Test Connection */}
   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
    <div className="p-6">
     <div className="flex items-center justify-between mb-4">
      <div>
       <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
        Tester la connexion
       </h3>
       <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-1">
        Envoyer un message de test sur votre channel Slack
       </p>
      </div>
      <button
       onClick={handleTestConnection}
       disabled={isTesting}
       className="px-4 py-2 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
      >
       {isTesting ? (
        <>
         <Loader2 className="w-4 h-4 animate-spin" />
         Test en cours...
        </>
       ) : (
        <>
         <MessageSquare className="w-4 h-4" />
         Tester
        </>
       )}
      </button>
     </div>

     {testResult && (
      <div
       className={`flex items-start gap-3 p-4 rounded-[10px] ${
        testResult.success
         ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
         : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
       }`}
      >
       {testResult.success ? (
        <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 shrink-0" />
       ) : (
        <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
       )}
       <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
        {testResult.message}
       </p>
      </div>
     )}
    </div>
   </div>

   {/* Save Button */}
   <div className="flex items-center gap-3">
    <SaveButton onClick={handleSave} disabled={isSaving}>
     {isSaving ? 'Enregistrement...' : 'Enregistrer'}
    </SaveButton>
    {saveMessage && (
     <span className={`text-sm ${saveMessage.includes('succes') ? 'text-green-600' : 'text-red-600'}`}>
      {saveMessage}
     </span>
    )}
   </div>
  </div>
 )
}
