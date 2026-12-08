'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import {
 Zap,
 Copy,
 CheckCircle2,
 Loader2,
 ExternalLink,
 Info,
 RefreshCw,
 Eye,
 EyeOff,
} from 'lucide-react'

interface ZapierConfig {
 apiKey: string
 enabled: boolean
}

interface ApiResponse {
 success: boolean
 config?: ZapierConfig
 hasApiKey?: boolean
 message?: string
}

interface TriggerInfo {
 id: string
 name: string
 description: string
}

interface ActionInfo {
 id: string
 name: string
 description: string
}

const TRIGGERS: TriggerInfo[] = [
 { id: 'new_lead', name: 'Nouveau Lead', description: 'Declenche quand un nouveau lead est cree' },
 { id: 'new_deal', name: 'Nouveau Deal', description: 'Declenche quand un nouveau deal est cree' },
 { id: 'deal_won', name: 'Deal Gagne', description: 'Declenche quand un deal est marque comme gagne' },
 { id: 'deal_lost', name: 'Deal Perdu', description: 'Declenche quand un deal est marque comme perdu' },
]

const ACTIONS: ActionInfo[] = [
 { id: 'create_lead', name: 'Creer un Lead', description: 'Cree un nouveau lead dans ProspectHub' },
 { id: 'update_lead', name: 'Modifier un Lead', description: 'Met a jour un lead existant' },
 { id: 'create_deal', name: 'Creer un Deal', description: 'Cree un nouveau deal dans ProspectHub' },
]

export default function ZapierIntegrationPage() {
 const [config, setConfig] = useState<ZapierConfig>({
  apiKey: '',
  enabled: false,
 })
 const [isLoading, setIsLoading] = useState(true)
 const [isSaving, setIsSaving] = useState(false)
 const [isGenerating, setIsGenerating] = useState(false)
 const [showApiKey, setShowApiKey] = useState(false)
 const [saveMessage, setSaveMessage] = useState<string | null>(null)
 const [hasApiKey, setHasApiKey] = useState(false)
 const [copiedField, setCopiedField] = useState<string | null>(null)
 const [justGeneratedKey, setJustGeneratedKey] = useState(false)

 const webhookUrl = useMemo(
  () =>
   typeof window !== 'undefined'
    ? `${window.location.origin}/api/zapier`
    : '/api/zapier',
  []
 )

 // Charger configuration depuis l'API
 useEffect(() => {
  const loadConfig = async () => {
   try {
    const response = await fetch('/api/integrations/zapier/config')
    const data: ApiResponse = await response.json()

    if (data.success && data.config) {
     setConfig(data.config)
     setHasApiKey(data.hasApiKey || false)
    }
   } catch (error: unknown) {
    console.error('Error loading Zapier config:', error)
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
   const response = await fetch('/api/integrations/zapier/config', {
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

    // Ne masquer la cle que si on n'a PAS juste genere la cle
    if (data.config && !justGeneratedKey) {
     setConfig(data.config)
    }
    
    // Reset le flag apres sauvegarde
    setJustGeneratedKey(false)
   } else {
    setSaveMessage(data.message || 'Erreur lors de la sauvegarde')
   }
  } catch (error: unknown) {
   console.error('Error saving Zapier config:', error)
   setSaveMessage('Erreur lors de la sauvegarde')
  } finally {
   setIsSaving(false)
   setTimeout(() => setSaveMessage(null), 3000)
  }
 }, [config, justGeneratedKey])

 const handleGenerateApiKey = useCallback(async () => {
  setIsGenerating(true)

  try {
   const response = await fetch('/api/integrations/zapier/generate-key', {
    method: 'POST',
   })

   const data = await response.json()

   if (data.success && data.apiKey) {
    setConfig({ ...config, apiKey: data.apiKey })
    setShowApiKey(true)
    setJustGeneratedKey(true)
    setSaveMessage('Nouvelle cle API generee - Copiez-la maintenant et sauvegardez!')
   }
  } catch (error: unknown) {
   console.error('Error generating API key:', error)
   setSaveMessage('Erreur lors de la generation')
  } finally {
   setIsGenerating(false)
   setTimeout(() => setSaveMessage(null), 5000)
  }
 }, [config])

 const copyToClipboard = useCallback((text: string, field: string) => {
  navigator.clipboard.writeText(text)
  setCopiedField(field)
  setTimeout(() => setCopiedField(null), 2000)
 }, [])

 // Message de chargement initial
 if (isLoading) {
  return (
   <div className="space-y-6">
    <SettingsHeader
     title="Zapier"
     description="Connectez ProspectHub a plus de 5000 applications"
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
    title="Zapier"
    description="Automatisez vos workflows avec Zapier et connectez ProspectHub a plus de 5000 applications"
    breadcrumbs={[{ label: 'Integrations', href: '/settings/integrations' }]}
   />

   {/* Info Card */}
   <div className="bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] p-5 border border-[#E2E4E6] dark:border-[#30363D]">
    <div className="flex items-start gap-3">
     <Info className="w-5 h-5 text-[#7C3AED] dark:text-[#58A6FF] shrink-0 mt-0.5" />
     <div className="text-sm text-[#4E525A] dark:text-[#8B949E]">
      <p className="mb-2">
       Pour configurer l'integration Zapier:
      </p>
      <ol className="list-decimal list-inside space-y-1 ml-2">
       <li>Generez une cle API ci-dessous</li>
       <li>Sauvegardez la configuration</li>
       <li>
        Creez un Zap sur{' '}
        <a
         href="https://zapier.com/app/zaps"
         target="_blank"
         rel="noopener noreferrer"
         className="text-[#7C3AED] dark:text-[#58A6FF] hover:underline inline-flex items-center gap-1"
        >
         zapier.com
         <ExternalLink className="w-3 h-3" />
        </a>
       </li>
       <li>Utilisez "Webhooks by Zapier" comme application</li>
       <li>Copiez les URLs de triggers/actions ci-dessous</li>
      </ol>
     </div>
    </div>
   </div>

   {/* API Key Configuration */}
   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
    <div className="p-6 space-y-6">
     {/* Toggle Enabled */}
     <div className="flex items-center justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[10px]">
      <div>
       <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
        Activer l'integration Zapier
       </p>
       <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-1">
        Les webhooks Zapier ne fonctionneront que si l'integration est activee
       </p>
      </div>
      <button
       type="button"
       role="switch"
       aria-checked={config.enabled}
       onClick={() => setConfig({ ...config, enabled: !config.enabled })}
       className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        config.enabled ? 'bg-[#7C3AED]' : 'bg-[#E2E4E6] dark:bg-[#30363D]'
       }`}
      >
       <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
         config.enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
       />
      </button>
     </div>

     <div>
      <div className="flex items-center justify-between mb-2">
       <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
        Cle API
       </label>
       <button
        onClick={handleGenerateApiKey}
        disabled={isGenerating}
        className="text-xs font-medium text-[#7C3AED] dark:text-[#58A6FF] hover:underline inline-flex items-center gap-1 disabled:opacity-50"
       >
        <RefreshCw className={`w-3 h-3 ${isGenerating ? 'animate-spin' : ''}`} />
        Generer nouvelle cle
       </button>
      </div>
      <div className="relative">
       <input
        type={showApiKey ? 'text' : 'password'}
        value={config.apiKey}
        readOnly
        placeholder={
         hasApiKey
          ? '••••••••••••••••••••••••••••••••'
          : 'Generez une cle API'
        }
        className="w-full h-10 px-3 pr-20 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-[#F5F7F9] dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] dark:placeholder:text-[#6E7681] cursor-not-allowed"
       />
       <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
        <button
         type="button"
         onClick={() => setShowApiKey(!showApiKey)}
         className="text-[#9BA0A6] dark:text-[#6E7681] hover:text-[#4E525A] dark:hover:text-[#8B949E] transition-colors"
        >
         {showApiKey ? (
          <EyeOff className="w-4 h-4" />
         ) : (
          <Eye className="w-4 h-4" />
         )}
        </button>
        {config.apiKey && (
         <button
          type="button"
          onClick={() => copyToClipboard(config.apiKey, 'apiKey')}
          className="text-[#9BA0A6] dark:text-[#6E7681] hover:text-[#4E525A] dark:hover:text-[#8B949E] transition-colors"
         >
          {copiedField === 'apiKey' ? (
           <CheckCircle2 className="w-4 h-4 text-green-600" />
          ) : (
           <Copy className="w-4 h-4" />
          )}
         </button>
        )}
       </div>
      </div>
      <p className="mt-1.5 text-xs text-[#4E525A] dark:text-[#8B949E]">
       {justGeneratedKey 
        ? 'Copiez cette cle maintenant - elle ne sera plus visible apres sauvegarde'
        : 'Cette cle sera utilisee pour authentifier vos Zaps'
       }
      </p>
     </div>

     {/* Webhook URL */}
     <div>
      <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
       URL de base
      </label>
      <div className="relative">
       <input
        type="text"
        value={webhookUrl}
        readOnly
        className="w-full h-10 px-3 pr-10 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-[#F5F7F9] dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] cursor-not-allowed"
       />
       <button
        type="button"
        onClick={() => copyToClipboard(webhookUrl, 'webhookUrl')}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9BA0A6] dark:text-[#6E7681] hover:text-[#4E525A] dark:hover:text-[#8B949E] transition-colors"
       >
        {copiedField === 'webhookUrl' ? (
         <CheckCircle2 className="w-4 h-4 text-green-600" />
        ) : (
         <Copy className="w-4 h-4" />
        )}
       </button>
      </div>
      <p className="mt-1.5 text-xs text-[#4E525A] dark:text-[#8B949E]">
       URL de base pour les endpoints Zapier
      </p>
     </div>
    </div>
   </div>

   {/* Triggers Available */}
   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
    <div className="p-6">
     <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
      Triggers disponibles
     </h3>
     <div className="space-y-3">
      {TRIGGERS.map((trigger) => (
       <div
        key={trigger.id}
        className="flex items-start justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[10px]"
       >
        <div className="flex-1">
         <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
          {trigger.name}
         </p>
         <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-1">
          {trigger.description}
         </p>
         <code className="text-xs text-[#7C3AED] dark:text-[#58A6FF] mt-2 block">
          {webhookUrl}/triggers/{trigger.id}
         </code>
        </div>
        <button
         onClick={() =>
          copyToClipboard(
           `${webhookUrl}/triggers/${trigger.id}`,
           `trigger-${trigger.id}`
          )
         }
         className="ml-3 text-[#9BA0A6] dark:text-[#6E7681] hover:text-[#4E525A] dark:hover:text-[#8B949E] transition-colors"
        >
         {copiedField === `trigger-${trigger.id}` ? (
          <CheckCircle2 className="w-4 h-4 text-green-600" />
         ) : (
          <Copy className="w-4 h-4" />
         )}
        </button>
       </div>
      ))}
     </div>
    </div>
   </div>

   {/* Actions Available */}
   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
    <div className="p-6">
     <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
      Actions disponibles
     </h3>
     <div className="space-y-3">
      {ACTIONS.map((action) => (
       <div
        key={action.id}
        className="flex items-start justify-between p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[10px]"
       >
        <div className="flex-1">
         <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
          {action.name}
         </p>
         <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-1">
          {action.description}
         </p>
         <code className="text-xs text-[#7C3AED] dark:text-[#58A6FF] mt-2 block">
          {webhookUrl}/actions/{action.id}
         </code>
        </div>
        <button
         onClick={() =>
          copyToClipboard(
           `${webhookUrl}/actions/${action.id}`,
           `action-${action.id}`
          )
         }
         className="ml-3 text-[#9BA0A6] dark:text-[#6E7681] hover:text-[#4E525A] dark:hover:text-[#8B949E] transition-colors"
        >
         {copiedField === `action-${action.id}` ? (
          <CheckCircle2 className="w-4 h-4 text-green-600" />
         ) : (
          <Copy className="w-4 h-4" />
         )}
        </button>
       </div>
      ))}
     </div>
    </div>
   </div>

   {/* Save Button */}
   <div className="flex items-center gap-3">
    <SaveButton onClick={handleSave} disabled={isSaving}>
     {isSaving ? 'Enregistrement...' : 'Enregistrer'}
    </SaveButton>
    {saveMessage && (
     <span className={`text-sm ${saveMessage.includes('succes') || saveMessage.includes('sauvegardee') ? 'text-green-600' : 'text-red-600'}`}>
      {saveMessage}
     </span>
    )}
   </div>
  </div>
 )
}
