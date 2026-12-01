'use client'

import { useState, useEffect, useRef } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import {
  Key,
  Webhook,
  Plus,
  Trash2,
  Copy,
  CheckCircle2,
  XCircle,
  ExternalLink,
  AlertTriangle,
} from 'lucide-react'

interface ApiKey {
  id: string
  name: string
  prefix: string
  fullKey?: string
  lastUsed: string | null
  created: string
  permissions: string[]
}

interface WebhookConfig {
  id: string
  url: string
  events: string[]
  active: boolean
  lastExecution: string | null
  lastStatus: 'success' | 'error' | null
}

// Default mock data used when API is not available
const defaultApiKeys: ApiKey[] = []

const defaultWebhooks: WebhookConfig[] = []

const availableEvents = [
  { value: 'contact.created', label: 'Contact cree' },
  { value: 'contact.updated', label: 'Contact modifie' },
  { value: 'contact.deleted', label: 'Contact supprime' },
  { value: 'deal.created', label: 'Deal cree' },
  { value: 'deal.won', label: 'Deal gagne' },
  { value: 'deal.lost', label: 'Deal perdu' },
  { value: 'deal.stage_changed', label: 'Deal change de phase' },
  { value: 'task.created', label: 'Tache creee' },
  { value: 'task.completed', label: 'Tache terminee' },
  { value: 'quote.sent', label: 'Devis envoye' },
  { value: 'quote.accepted', label: 'Devis accepte' },
]

export default function ApiKeysPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [apiKeys, setApiKeys] = useState<ApiKey[]>(defaultApiKeys)
  const [webhooks, setWebhooks] = useState<WebhookConfig[]>(defaultWebhooks)
  const [showNewKeyModal, setShowNewKeyModal] = useState(false)
  const [showNewWebhookModal, setShowNewWebhookModal] = useState(false)
  const [newKeyName, setNewKeyName] = useState('')
  const [newKeyPermissions, setNewKeyPermissions] = useState<string[]>(['read'])
  const [generatedKey, setGeneratedKey] = useState<string | null>(null)
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null)

  // New webhook form
  const [newWebhookUrl, setNewWebhookUrl] = useState('')
  const [newWebhookEvents, setNewWebhookEvents] = useState<string[]>([])
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [modalError, setModalError] = useState<string | null>(null)

  useEffect(() => {
    async function loadApiData() {
      setIsLoading(true)
      try {
        const [keysRes, webhooksRes] = await Promise.all([
          fetch('/api/settings/api-keys'),
          fetch('/api/settings/webhooks'),
        ])

        if (keysRes.ok) {
          const data = await keysRes.json()
          if (data.success && data.keys) {
            setApiKeys(data.keys)
          }
        }

        if (webhooksRes.ok) {
          const data = await webhooksRes.json()
          if (data.success && data.webhooks) {
            setWebhooks(data.webhooks)
          }
        }
      } catch (err) {
        console.error('Failed to load API keys:', err)
        // Keep default empty arrays on error
      } finally {
        setIsLoading(false)
      }
    }
    loadApiData()
  }, [])

  const handleGenerateKey = async () => {
    setModalError(null)
    try {
      const response = await fetch('/api/settings/api-keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newKeyName,
          permissions: newKeyPermissions,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        if (data.success && data.key) {
          setApiKeys((prev) => [...prev, data.key])
          setGeneratedKey(data.key.fullKey || data.key.prefix)
          setNewKeyName('')
          setNewKeyPermissions(['read'])
          setModalError(null)
          return
        }
      }
      // API returned non-ok response
      setModalError('Impossible de generer la cle API. Veuillez reessayer.')
    } catch (err) {
      console.error('Failed to create API key via API:', err)
      setModalError('Erreur de connexion au serveur. Veuillez reessayer.')
    }
  }

  const handleRevokeKey = async (id: string) => {
    if (!confirm('Etes-vous sur de vouloir revoquer cette cle API? Cette action est irreversible.')) {
      return
    }

    setErrorMessage(null)
    try {
      const response = await fetch(`/api/settings/api-keys/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setApiKeys((prev) => prev.filter((k) => k.id !== id))
        return
      }
      setErrorMessage('Impossible de revoquer la cle API. Veuillez reessayer.')
    } catch (err) {
      console.error('Failed to revoke key via API:', err)
      setErrorMessage('Erreur de connexion au serveur. Veuillez reessayer.')
    }
  }

  const handleCopyKey = (key: string, id: string) => {
    navigator.clipboard.writeText(key)
    setCopiedKeyId(id)
    setTimeout(() => setCopiedKeyId(null), 2000)
  }

  const handleAddWebhook = async () => {
    setErrorMessage(null)
    try {
      const response = await fetch('/api/settings/webhooks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: newWebhookUrl,
          events: newWebhookEvents,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        if (data.success && data.webhook) {
          setWebhooks((prev) => [...prev, data.webhook])
          setShowNewWebhookModal(false)
          setNewWebhookUrl('')
          setNewWebhookEvents([])
          return
        }
      }
      setErrorMessage('Impossible d\'ajouter le webhook. Veuillez reessayer.')
    } catch (err) {
      console.error('Failed to create webhook via API:', err)
      setErrorMessage('Erreur de connexion au serveur. Veuillez reessayer.')
    }
  }

  const handleDeleteWebhook = async (id: string) => {
    if (!confirm('Supprimer ce webhook?')) {
      return
    }

    setErrorMessage(null)
    try {
      const response = await fetch(`/api/settings/webhooks/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setWebhooks((prev) => prev.filter((w) => w.id !== id))
        return
      }
      setErrorMessage('Impossible de supprimer le webhook. Veuillez reessayer.')
    } catch (err) {
      console.error('Failed to delete webhook via API:', err)
      setErrorMessage('Erreur de connexion au serveur. Veuillez reessayer.')
    }
  }

  const toggleWebhookEvent = (eventValue: string) => {
    setNewWebhookEvents((prev) =>
      prev.includes(eventValue) ? prev.filter((e) => e !== eventValue) : [...prev, eventValue]
    )
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  if (isLoading) {
    return (
      <>
        <SettingsHeader
          title="API & Webhooks"
          description="Gerez vos cles API et configurez des webhooks"
          breadcrumbs={[{ label: 'Integrations', href: '/settings/integrations' }]}
          helpLink={{
            label: 'Documentation API',
            href: 'https://docs.prospecthub.com/api',
          }}
        />
        <div className="flex items-center justify-center min-h-[400px]">
          <div
            className="animate-spin w-8 h-8 border-2 border-[#0066FF] border-t-transparent rounded-full"
            role="status"
            aria-label="Chargement en cours"
          />
        </div>
      </>
    )
  }

  return (
    <div>
      <SettingsHeader
        title="API & Webhooks"
        description="Gerez vos cles API et configurez des webhooks"
        breadcrumbs={[{ label: 'Integrations', href: '/settings/integrations' }]}
        helpLink={{
          label: 'Documentation API',
          href: 'https://docs.prospecthub.com/api',
        }}
      />

      <div className="space-y-8">
        {/* Error Message */}
        {errorMessage && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-[14px] p-4" role="alert">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" aria-hidden="true" />
              <p className="text-sm text-red-700 dark:text-red-300">{errorMessage}</p>
              <button
                onClick={() => setErrorMessage(null)}
                className="ml-auto text-red-500 hover:text-red-700 dark:hover:text-red-300"
                aria-label="Fermer le message d'erreur"
              >
                <XCircle className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* API Keys Section */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Key className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Cles API
              </h2>
            </div>
            <button
              onClick={() => setShowNewKeyModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Generer une cle
            </button>
          </div>

          {apiKeys.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                    <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                      Nom
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                      Cle
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                      Permissions
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                      Derniere utilisation
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                      Creee le
                    </th>
                    <th className="text-right py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {apiKeys.map((key) => (
                    <tr
                      key={key.id}
                      className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0"
                    >
                      <td className="py-3 px-4">
                        <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                          {key.name}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <code className="font-mono bg-[#F5F6F8] dark:bg-[#0D1117] px-2 py-1 rounded text-xs">
                            {key.prefix}
                          </code>
                          {key.fullKey && (
                            <button
                              onClick={() => handleCopyKey(key.fullKey!, key.id)}
                              className="p-1 text-[#4E525A] dark:text-[#8B949E] hover:text-[#0066FF] dark:hover:text-[#58A6FF] transition-colors"
                              aria-label={copiedKeyId === key.id ? 'Copie reussie' : 'Copier la cle'}
                            >
                              {copiedKeyId === key.id ? (
                                <CheckCircle2 className="w-4 h-4 text-green-500" aria-hidden="true" />
                              ) : (
                                <Copy className="w-4 h-4" aria-hidden="true" />
                              )}
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-1">
                          {key.permissions.map((perm) => (
                            <span
                              key={perm}
                              className="px-2 py-0.5 text-xs bg-[#F5F7F9] dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E] rounded"
                            >
                              {perm}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-[#4E525A] dark:text-[#8B949E]">
                        {key.lastUsed ? formatDate(key.lastUsed) : 'Jamais'}
                      </td>
                      <td className="py-3 px-4 text-[#4E525A] dark:text-[#8B949E]">
                        {formatDate(key.created)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleRevokeKey(key.id)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-[10px] transition-colors"
                          aria-label="Revoquer la cle API"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <Key className="w-12 h-12 mx-auto text-[#9BA0A6] dark:text-[#6E7681] mb-3" aria-hidden="true" />
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Aucune cle API. Generez votre premiere cle pour commencer.
              </p>
            </div>
          )}
        </div>

        {/* Webhooks Section */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Webhook className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Webhooks
              </h2>
            </div>
            <button
              onClick={() => setShowNewWebhookModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#0066FF] dark:text-[#58A6FF] border border-[#0066FF] dark:border-[#58A6FF] rounded-[10px] hover:bg-[#0066FF]/5 dark:hover:bg-[#58A6FF]/10 transition-colors"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Ajouter un webhook
            </button>
          </div>

          {webhooks.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                    <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                      URL
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                      Events
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                      Statut
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                      Derniere execution
                    </th>
                    <th className="text-right py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {webhooks.map((webhook) => (
                    <tr
                      key={webhook.id}
                      className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0"
                    >
                      <td className="py-3 px-4">
                        <code className="text-xs text-[#0D0F14] dark:text-[#E6EDF3] break-all">
                          {webhook.url}
                        </code>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {webhook.events.slice(0, 2).map((event) => (
                            <span
                              key={event}
                              className="px-2 py-0.5 text-xs bg-[#F5F7F9] dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E] rounded"
                            >
                              {event}
                            </span>
                          ))}
                          {webhook.events.length > 2 && (
                            <span className="px-2 py-0.5 text-xs bg-[#F5F7F9] dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E] rounded">
                              +{webhook.events.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        {webhook.active ? (
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full">
                            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                            Actif
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium bg-[#F5F6F8] text-[#9BA0A6] dark:bg-[#0D1117] dark:text-[#8B949E] rounded-full">
                            <XCircle className="w-3 h-3" aria-hidden="true" />
                            Inactif
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        {webhook.lastExecution ? (
                          <div className="flex items-center gap-2">
                            {webhook.lastStatus === 'success' ? (
                              <CheckCircle2 className="w-4 h-4 text-green-500" aria-hidden="true" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-500" aria-hidden="true" />
                            )}
                            <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                              {webhook.lastExecution}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">Jamais</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleDeleteWebhook(webhook.id)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-[10px] transition-colors"
                          aria-label="Supprimer le webhook"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <Webhook className="w-12 h-12 mx-auto text-[#9BA0A6] dark:text-[#6E7681] mb-3" aria-hidden="true" />
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Aucun webhook configure. Ajoutez-en un pour recevoir des notifications en temps
                reel.
              </p>
            </div>
          )}
        </div>

        {/* Documentation Link */}
        <div className="bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-[10px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
              <ExternalLink className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
                Documentation API
              </h3>
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-3">
                Consultez notre documentation complete pour integrer ProspectHub dans vos
                applications.
              </p>
              <a
                href="https://docs.prospecthub.com/api"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066FF] dark:text-[#58A6FF] hover:underline"
              >
                Acceder a la documentation
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Modal: Generate New API Key */}
      {showNewKeyModal && (
        <ApiKeyModal
          generatedKey={generatedKey}
          newKeyName={newKeyName}
          setNewKeyName={setNewKeyName}
          newKeyPermissions={newKeyPermissions}
          setNewKeyPermissions={setNewKeyPermissions}
          errorMessage={modalError}
          onClose={() => {
            setShowNewKeyModal(false)
            setGeneratedKey(null)
            setModalError(null)
          }}
          onGenerate={handleGenerateKey}
        />
      )}

      {/* Modal: Add Webhook */}
      {showNewWebhookModal && (
        <WebhookModal
          newWebhookUrl={newWebhookUrl}
          setNewWebhookUrl={setNewWebhookUrl}
          newWebhookEvents={newWebhookEvents}
          toggleWebhookEvent={toggleWebhookEvent}
          availableEvents={availableEvents}
          onClose={() => {
            setShowNewWebhookModal(false)
            setNewWebhookUrl('')
            setNewWebhookEvents([])
          }}
          onAdd={handleAddWebhook}
        />
      )}
    </div>
  )
}

// API Key Modal Component with accessibility
interface ApiKeyModalProps {
  generatedKey: string | null
  newKeyName: string
  setNewKeyName: (name: string) => void
  newKeyPermissions: string[]
  setNewKeyPermissions: React.Dispatch<React.SetStateAction<string[]>>
  errorMessage: string | null
  onClose: () => void
  onGenerate: () => void
}

function ApiKeyModal({
  generatedKey,
  newKeyName,
  setNewKeyName,
  newKeyPermissions,
  setNewKeyPermissions,
  errorMessage,
  onClose,
  onGenerate,
}: ApiKeyModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, input, [tabindex]:not([tabindex="-1"])'
        )
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault()
          lastElement?.focus()
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault()
          firstElement?.focus()
        }
      }
    }

    const firstFocusable = modalRef.current?.querySelector<HTMLElement>('button, input')
    firstFocusable?.focus()

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-key-modal-title"
    >
      <div
        ref={modalRef}
        className="bg-white dark:bg-[#161B22] rounded-[14px] w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {generatedKey ? (
          <>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" aria-hidden="true" />
              </div>
              <h3 id="api-key-modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Cle API generee
              </h3>
            </div>

            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-[14px] p-3 mb-4" role="alert">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5" aria-hidden="true" />
                <p className="text-xs text-amber-700 dark:text-amber-300">
                  Copiez cette cle maintenant. Elle ne sera plus affichee.
                </p>
              </div>
            </div>

            <div className="bg-[#F5F6F8] dark:bg-[#0D1117] rounded-[14px] p-3 mb-4">
              <code className="text-sm font-mono text-[#0D0F14] dark:text-[#E6EDF3] break-all">
                {generatedKey}
              </code>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(generatedKey)
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 h-10 text-sm font-medium text-[#0066FF] dark:text-[#58A6FF] border border-[#0066FF] dark:border-[#58A6FF] rounded-[10px] hover:bg-[#0066FF]/5 dark:hover:bg-[#58A6FF]/10 transition-colors"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
                Copier
              </button>
              <button
                onClick={onClose}
                className="flex-1 h-10 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors"
              >
                Terminer
              </button>
            </div>
          </>
        ) : (
          <>
            <h3 id="api-key-modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
              Generer une cle API
            </h3>

            {errorMessage && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-[14px] p-3 mb-4" role="alert">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 dark:text-red-400" aria-hidden="true" />
                  <p className="text-sm text-red-700 dark:text-red-300">{errorMessage}</p>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label htmlFor="api-key-name" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Nom de la cle
                </label>
                <input
                  id="api-key-name"
                  type="text"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                  placeholder="Ex: Production, Development"
                />
              </div>

              <fieldset>
                <legend className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Permissions
                </legend>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newKeyPermissions.includes('read')}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setNewKeyPermissions((prev) => [...prev, 'read'])
                        } else {
                          setNewKeyPermissions((prev) => prev.filter((p) => p !== 'read'))
                        }
                      }}
                      className="w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#0066FF] focus:ring-[#0066FF]"
                    />
                    <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                      Lecture (read)
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newKeyPermissions.includes('write')}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setNewKeyPermissions((prev) => [...prev, 'write'])
                        } else {
                          setNewKeyPermissions((prev) => prev.filter((p) => p !== 'write'))
                        }
                      }}
                      className="w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#0066FF] focus:ring-[#0066FF]"
                    />
                    <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                      Ecriture (write)
                    </span>
                  </label>
                </div>
              </fieldset>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={onClose}
                className="flex-1 h-10 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={onGenerate}
                disabled={!newKeyName}
                className="flex-1 h-10 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Generer
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// Webhook Modal Component with accessibility
interface WebhookModalProps {
  newWebhookUrl: string
  setNewWebhookUrl: (url: string) => void
  newWebhookEvents: string[]
  toggleWebhookEvent: (event: string) => void
  availableEvents: { value: string; label: string }[]
  onClose: () => void
  onAdd: () => void
}

function WebhookModal({
  newWebhookUrl,
  setNewWebhookUrl,
  newWebhookEvents,
  toggleWebhookEvent,
  availableEvents,
  onClose,
  onAdd,
}: WebhookModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, input, [tabindex]:not([tabindex="-1"])'
        )
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault()
          lastElement?.focus()
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault()
          firstElement?.focus()
        }
      }
    }

    const firstFocusable = modalRef.current?.querySelector<HTMLElement>('button, input')
    firstFocusable?.focus()

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="webhook-modal-title"
    >
      <div
        ref={modalRef}
        className="bg-white dark:bg-[#161B22] rounded-[14px] w-full max-w-md p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 id="webhook-modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
          Ajouter un webhook
        </h3>

        <div className="space-y-4">
          <div>
            <label htmlFor="webhook-url" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
              URL du webhook
            </label>
            <input
              id="webhook-url"
              type="url"
              value={newWebhookUrl}
              onChange={(e) => setNewWebhookUrl(e.target.value)}
              className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              placeholder="https://your-app.com/webhooks"
            />
          </div>

          <fieldset>
            <legend className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
              Events a ecouter
            </legend>
            <div className="max-h-48 overflow-y-auto border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-3 space-y-2">
              {availableEvents.map((event) => (
                <label key={event.value} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newWebhookEvents.includes(event.value)}
                    onChange={() => toggleWebhookEvent(event.value)}
                    className="w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#0066FF] focus:ring-[#0066FF]"
                  />
                  <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                    {event.label}
                  </span>
                  <code className="ml-auto text-xs text-[#4E525A] dark:text-[#8B949E]">
                    {event.value}
                  </code>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 h-10 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={onAdd}
            disabled={!newWebhookUrl || newWebhookEvents.length === 0}
            className="flex-1 h-10 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Ajouter
          </button>
        </div>
      </div>
    </div>
  )
}
