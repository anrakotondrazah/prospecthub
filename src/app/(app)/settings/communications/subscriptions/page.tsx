'use client'

import { useState, useEffect } from 'react'

const STORAGE_KEY = 'prospecthub_subscription_types'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import {
  Users,
  Plus,
  ExternalLink,
  Edit3,
  Trash2,
  Lock,
  TrendingDown,
  Eye,
} from 'lucide-react'

interface SubscriptionType {
  id: string
  name: string
  description: string
  subscriberCount: number
  isRequired: boolean
}

const mockSubscriptionTypes: SubscriptionType[] = [
  {
    id: '1',
    name: 'Newsletter',
    description: 'Actualites et conseils hebdomadaires',
    subscriberCount: 2847,
    isRequired: false,
  },
  {
    id: '2',
    name: 'Marketing',
    description: 'Offres speciales et promotions',
    subscriberCount: 1923,
    isRequired: false,
  },
  {
    id: '3',
    name: 'Produit',
    description: 'Mises a jour et nouvelles fonctionnalites',
    subscriberCount: 3156,
    isRequired: false,
  },
  {
    id: '4',
    name: 'Transactions',
    description: 'Confirmations et notifications importantes',
    subscriberCount: 4521,
    isRequired: true,
  },
]

export default function SubscriptionsPage() {
  const [subscriptionTypes, setSubscriptionTypes] = useState<SubscriptionType[]>(mockSubscriptionTypes)
  const [showEditor, setShowEditor] = useState(false)
  const [editingType, setEditingType] = useState<SubscriptionType | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        if (Array.isArray(data)) {
          setSubscriptionTypes(data)
        }
      }
    } catch (err) {
      console.error('Failed to load settings:', err)
    }
  }, [])

  const [newType, setNewType] = useState<SubscriptionType>({
    id: '',
    name: '',
    description: '',
    subscriberCount: 0,
    isRequired: false,
  })

  // Stats
  const totalSubscribers = subscriptionTypes.reduce((acc, t) => acc + t.subscriberCount, 0)
  const unsubscribedThisMonth = 127

  const handleCreateNew = () => {
    setEditingType(null)
    setNewType({
      id: Date.now().toString(),
      name: '',
      description: '',
      subscriberCount: 0,
      isRequired: false,
    })
    setShowEditor(true)
  }

  const handleEdit = (type: SubscriptionType) => {
    setEditingType(type)
    setNewType({ ...type })
    setShowEditor(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)
    try {
      let updatedTypes: SubscriptionType[]
      if (editingType) {
        updatedTypes = subscriptionTypes.map((t) => (t.id === editingType.id ? newType : t))
      } else {
        updatedTypes = [...subscriptionTypes, newType]
      }
      setSubscriptionTypes(updatedTypes)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTypes))
      setSaveMessage({ type: 'success', text: 'Enregistre (local)' })
      setShowEditor(false)
    } catch (err) {
      console.error('Failed to save settings:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de sauvegarde' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  const handleDelete = (id: string) => {
    try {
      const type = subscriptionTypes.find((t) => t.id === id)
      if (type?.isRequired) return
      const updatedTypes = subscriptionTypes.filter((t) => t.id !== id)
      setSubscriptionTypes(updatedTypes)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTypes))
    } catch (err) {
      console.error('Failed to delete subscription type:', err)
    }
  }

  return (
    <div>
      <SettingsHeader
        title="Types d'abonnement"
        description="Gerez les differentes categories d'emails auxquelles vos contacts peuvent s'abonner"
        breadcrumbs={[{ label: 'Communications', href: '/settings/communications' }]}
      />

      <div className="space-y-6">
        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-[10px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-[#0066FF] dark:text-[#58A6FF]" />
              </div>
              <div>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Total abonnes</p>
                <p className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                  {totalSubscribers.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-[10px] bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                <TrendingDown className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Desabonnes ce mois
                </p>
                <p className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                  {unsubscribedThisMonth}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[10px] bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                <Eye className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Centre de preferences
                </p>
                <a
                  href="/preferences"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#0066FF] dark:text-[#58A6FF] hover:underline"
                >
                  Voir la page publique
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Header with create button */}
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            Types d&apos;abonnement
          </h2>
          <button
            onClick={handleCreateNew}
            className="inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Creer type
          </button>
        </div>

        {/* Subscription types table */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F6F8] dark:bg-[#0D1117]/50">
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Nom
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Description
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Contacts abonnes
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Obligatoire
                  </th>
                  <th className="text-right py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {subscriptionTypes.map((type) => (
                  <tr
                    key={type.id}
                    className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0 hover:bg-[#F5F6F8] dark:hover:bg-[#0D1117]/30"
                  >
                    <td className="py-4 px-4">
                      <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                        {type.name}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-[#4E525A] dark:text-[#8B949E]">
                        {type.description}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-[#0D0F14] dark:text-[#E6EDF3]">
                        {type.subscriberCount.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {type.isRequired ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-100 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 text-xs font-medium">
                          <Lock className="w-3 h-3" />
                          Obligatoire
                        </span>
                      ) : (
                        <span className="text-[#4E525A] dark:text-[#8B949E] text-xs">
                          Optionnel
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleEdit(type)}
                          className="p-2 rounded-[10px] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F6F8] dark:hover:bg-[#0D1117] transition-colors"
                          title="Modifier"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        {!type.isRequired && (
                          <button
                            onClick={() => handleDelete(type.id)}
                            className="p-2 rounded-[10px] text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Preference center preview */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Apercu du centre de preferences
            </h2>
            <a
              href="/preferences"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[#0066FF] dark:text-[#58A6FF] hover:underline"
            >
              Ouvrir
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="bg-[#F5F6F8] dark:bg-[#0D1117] rounded-[10px] p-6 border border-[#E2E4E6] dark:border-[#30363D]">
            <h3 className="text-base font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
              Gerez vos preferences email
            </h3>
            <div className="space-y-3">
              {subscriptionTypes.map((type) => (
                <div
                  key={type.id}
                  className="flex items-center justify-between py-2 border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {type.name}
                    </p>
                    <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                      {type.description}
                    </p>
                  </div>
                  {type.isRequired ? (
                    <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                      Requis
                    </span>
                  ) : (
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="sr-only peer"
                        disabled
                      />
                      <div className="w-9 h-5 bg-[#E2E4E6] peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#0066FF] rounded-full peer dark:bg-[#30363D] peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-[#E2E4E6] after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:border-[#30363D] peer-checked:bg-[#0066FF]"></div>
                    </label>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Editor Modal */}
      {showEditor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="subscription-modal-title"
        >
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] w-full max-w-md overflow-hidden">
            <div className="p-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
              <h3 id="subscription-modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                {editingType ? 'Modifier le type' : 'Nouveau type d\'abonnement'}
              </h3>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Nom
                </label>
                <input
                  type="text"
                  value={newType.name}
                  onChange={(e) =>
                    setNewType((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                  placeholder="Newsletter"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Description
                </label>
                <textarea
                  value={newType.description}
                  onChange={(e) =>
                    setNewType((prev) => ({ ...prev, description: e.target.value }))
                  }
                  rows={3}
                  className="w-full px-3 py-2 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                  placeholder="Description visible par les contacts"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isRequired"
                  checked={newType.isRequired}
                  onChange={(e) =>
                    setNewType((prev) => ({ ...prev, isRequired: e.target.checked }))
                  }
                  className="w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#0066FF] focus:ring-[#0066FF]"
                />
                <label
                  htmlFor="isRequired"
                  className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]"
                >
                  Abonnement obligatoire (ne peut pas etre desactive)
                </label>
              </div>
            </div>

            <div className="p-4 border-t border-[#E2E4E6] dark:border-[#30363D] flex justify-end gap-3">
              <button
                onClick={() => setShowEditor(false)}
                className="h-10 px-4 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] hover:bg-[#F5F6F8] dark:hover:bg-[#0D1117] transition-colors"
              >
                Annuler
              </button>
              <SaveButton onClick={handleSave} disabled={isSaving || !newType.name}>
                {isSaving ? 'Enregistrement...' : 'Enregistrer'}
              </SaveButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
