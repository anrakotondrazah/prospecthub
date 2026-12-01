'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { FillButton } from '@/components/ui/buttons'
import { Loader, ButtonLoader } from '@/components/ui/Loader'
import { SelectListModal, type ListItem } from '@/components/campaigns'
import { CampaignPreview } from '@/components/campaigns'
import { CampaignEditor } from './CampaignEditor'
import {
  ArrowLeft,
  Save,
  Clock,
  Send,
  FileEdit,
  CheckCircle2,
  Pause,
  XCircle,
  Users,
  Calendar,
  Settings,
  FileText,
  Pencil,
  Check,
  X,
  Loader2,
  Mail,
  MessageSquare,
  Layers,
} from 'lucide-react'
import type { CampaignWithList } from './page'

interface CampaignDetailClientProps {
  campaign: CampaignWithList
  organizationId: number
  userId: string
  availableLists: ListItem[]
}

type TabId = 'content' | 'recipients' | 'settings'

const STATUS_CONFIG = {
  draft: {
    label: 'Brouillon',
    icon: FileEdit,
    bgClass: 'bg-[#F5F7F9] dark:bg-[#21262D]',
    textClass: 'text-[#4E525A] dark:text-[#8B949E]',
  },
  scheduled: {
    label: 'Programmee',
    icon: Clock,
    bgClass: 'bg-[#FFF3E0] dark:bg-[#E65100]/10',
    textClass: 'text-[#E65100]',
  },
  sending: {
    label: 'En cours',
    icon: Loader2,
    bgClass: 'bg-[#E3F2FD] dark:bg-[#1565C0]/10',
    textClass: 'text-[#1565C0]',
  },
  sent: {
    label: 'Envoyee',
    icon: CheckCircle2,
    bgClass: 'bg-[#E8F5E9] dark:bg-[#147A3A]/10',
    textClass: 'text-[#147A3A]',
  },
  paused: {
    label: 'En pause',
    icon: Pause,
    bgClass: 'bg-[#FFF8E1] dark:bg-[#F9A825]/10',
    textClass: 'text-[#F9A825]',
  },
  cancelled: {
    label: 'Annulee',
    icon: XCircle,
    bgClass: 'bg-[#FDE8E5] dark:bg-[#B42318]/10',
    textClass: 'text-[#B42318]',
  },
}

const TYPE_CONFIG = {
  email: { label: 'Email', icon: Mail },
  sms: { label: 'SMS', icon: MessageSquare },
  multi_channel: { label: 'Multi-canal', icon: Layers },
}

export function CampaignDetailClient({
  campaign,
  organizationId,
  userId,
  availableLists,
}: CampaignDetailClientProps) {
  const router = useRouter()
  const supabase = createClient()

  // Form state
  const [name, setName] = useState(campaign.name)
  const [isEditingName, setIsEditingName] = useState(false)
  const [subject, setSubject] = useState(campaign.subject || '')
  const [body, setBody] = useState(campaign.body || '')
  const [scheduledAt, setScheduledAt] = useState(campaign.scheduled_at || '')
  const [listId, setListId] = useState<number | null>(campaign.list_id)
  const [selectedList, setSelectedList] = useState<ListItem | null>(
    campaign.lists
      ? {
          id: campaign.lists.id,
          uuid: '',
          name: campaign.lists.name,
          type: campaign.lists.type,
          member_count: campaign.lists.member_count,
        }
      : null
  )

  // UI state
  const [activeTab, setActiveTab] = useState<TabId>('content')
  const [isSaving, setIsSaving] = useState(false)
  const [isScheduling, setIsScheduling] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [isListModalOpen, setIsListModalOpen] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  // Check if campaign can be edited
  const canEdit = campaign.status === 'draft' || campaign.status === 'scheduled'

  // Save campaign
  const handleSave = useCallback(async () => {
    if (!canEdit) return

    setIsSaving(true)
    setError(null)

    try {
      const { error: updateError } = await supabase
        .from('campaigns')
        .update({
          name,
          subject: subject || null,
          body: body || null,
          list_id: listId,
          scheduled_at: scheduledAt || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', campaign.id)
        .eq('organization_id', organizationId)

      if (updateError) throw updateError

      setSuccessMessage('Campagne enregistree')
      setTimeout(() => setSuccessMessage(null), 3000)
    } catch {
      setError('Erreur lors de la sauvegarde')
    } finally {
      setIsSaving(false)
    }
  }, [canEdit, supabase, campaign.id, organizationId, name, subject, body, listId, scheduledAt])

  // Schedule campaign
  const handleSchedule = useCallback(async () => {
    if (!canEdit || !scheduledAt) return

    setIsScheduling(true)
    setError(null)

    try {
      const { error: updateError } = await supabase
        .from('campaigns')
        .update({
          status: 'scheduled',
          scheduled_at: scheduledAt,
          updated_at: new Date().toISOString(),
        })
        .eq('id', campaign.id)
        .eq('organization_id', organizationId)

      if (updateError) throw updateError

      setSuccessMessage('Campagne programmee')
      router.refresh()
    } catch {
      setError('Erreur lors de la programmation')
    } finally {
      setIsScheduling(false)
    }
  }, [canEdit, scheduledAt, supabase, campaign.id, organizationId, router])

  // Send campaign now
  const handleSendNow = useCallback(async () => {
    if (campaign.status !== 'draft' && campaign.status !== 'scheduled') return
    if (!listId) {
      setError('Veuillez selectionner une liste de destinataires')
      return
    }

    if (!confirm('Voulez-vous envoyer cette campagne maintenant ?')) return

    setIsSending(true)
    setError(null)

    try {
      const { error: updateError } = await supabase
        .from('campaigns')
        .update({
          status: 'sending',
          sent_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq('id', campaign.id)
        .eq('organization_id', organizationId)

      if (updateError) throw updateError

      setSuccessMessage('Campagne en cours d\'envoi')
      router.refresh()
    } catch {
      setError('Erreur lors de l\'envoi')
    } finally {
      setIsSending(false)
    }
  }, [campaign.status, listId, supabase, campaign.id, organizationId, router])

  // Handle list selection
  const handleListSelect = useCallback((list: ListItem) => {
    setListId(list.id)
    setSelectedList(list)
  }, [])

  // Handle name edit
  const handleNameSave = useCallback(async () => {
    if (!name.trim()) {
      setName(campaign.name)
      setIsEditingName(false)
      return
    }

    try {
      const { error: updateError } = await supabase
        .from('campaigns')
        .update({ name: name.trim() })
        .eq('id', campaign.id)
        .eq('organization_id', organizationId)

      if (updateError) throw updateError
      setIsEditingName(false)
    } catch {
      setName(campaign.name)
      setIsEditingName(false)
    }
  }, [name, campaign.name, campaign.id, organizationId, supabase])

  const statusConfig = STATUS_CONFIG[campaign.status]
  const StatusIcon = statusConfig.icon
  const typeConfig = TYPE_CONFIG[campaign.type]
  const TypeIcon = typeConfig.icon

  const tabs: { id: TabId; label: string; icon: typeof FileText }[] = [
    { id: 'content', label: 'Contenu', icon: FileText },
    { id: 'recipients', label: 'Destinataires', icon: Users },
    { id: 'settings', label: 'Parametres', icon: Settings },
  ]

  return (
    <div className="min-h-full">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-4">
        <Link
          href="/campaigns"
          className="flex items-center gap-1.5 text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Campagnes
        </Link>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9BA0A6" strokeWidth="2">
          <polyline points="9 18 15 12 9 6" />
        </svg>
        <span className="text-[#0D0F14] dark:text-[#E6EDF3] font-medium truncate max-w-[200px]">
          {campaign.name}
        </span>
      </nav>

      {/* Header */}
      <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            {/* Name (editable) */}
            <div className="flex items-center gap-3 mb-3">
              {isEditingName ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] bg-transparent border-b-2 border-[#0066FF] focus:outline-none"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleNameSave()
                      if (e.key === 'Escape') {
                        setName(campaign.name)
                        setIsEditingName(false)
                      }
                    }}
                  />
                  <button
                    onClick={handleNameSave}
                    className="p-1.5 rounded-[10px] hover:bg-[#E8F5E9] dark:hover:bg-[#147A3A]/10 transition-colors"
                    aria-label="Enregistrer"
                  >
                    <Check className="w-5 h-5 text-[#147A3A]" />
                  </button>
                  <button
                    onClick={() => {
                      setName(campaign.name)
                      setIsEditingName(false)
                    }}
                    className="p-1.5 rounded-[10px] hover:bg-[#FDE8E5] dark:hover:bg-[#B42318]/10 transition-colors"
                    aria-label="Annuler"
                  >
                    <X className="w-5 h-5 text-[#B42318]" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                    {name}
                  </h1>
                  {canEdit && (
                    <button
                      onClick={() => setIsEditingName(true)}
                      className="p-1.5 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
                      aria-label="Modifier le nom"
                    >
                      <Pencil className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
                    </button>
                  )}
                </div>
              )}

              {/* Status badge */}
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusConfig.bgClass} ${statusConfig.textClass}`}
              >
                <StatusIcon className="w-3 h-3" />
                {statusConfig.label}
              </span>

              {/* Type badge */}
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] text-xs font-medium">
                <TypeIcon className="w-3 h-3" />
                {typeConfig.label}
              </span>
            </div>

            {/* Meta info */}
            <div className="flex items-center gap-4 text-sm text-[#4E525A] dark:text-[#8B949E]">
              {selectedList && (
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4" />
                  <span>{selectedList.name} ({selectedList.member_count} destinataires)</span>
                </div>
              )}
              {campaign.scheduled_at && (
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  <span>Programme le {new Date(campaign.scheduled_at).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}</span>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          {canEdit && (
            <div className="flex items-center gap-2 ml-4">
              <FillButton onClick={handleSave} disabled={isSaving}>
                {isSaving ? (
                  <>
                    <ButtonLoader className="mr-2" />
                    Sauvegarde...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Enregistrer
                  </>
                )}
              </FillButton>

              {campaign.status === 'draft' && scheduledAt && (
                <FillButton
                  onClick={handleSchedule}
                  disabled={isScheduling}
                  variant="success"
                >
                  {isScheduling ? (
                    <>
                      <ButtonLoader className="mr-2" />
                      Programmation...
                    </>
                  ) : (
                    <>
                      <Clock className="w-4 h-4 mr-2" />
                      Programmer
                    </>
                  )}
                </FillButton>
              )}

              <FillButton
                onClick={handleSendNow}
                disabled={isSending || !listId}
                variant="success"
              >
                {isSending ? (
                  <>
                    <ButtonLoader className="mr-2" />
                    Envoi...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Envoyer
                  </>
                )}
              </FillButton>
            </div>
          )}
        </div>

        {/* Error / Success messages */}
        {error && (
          <div className="mt-4 p-3 bg-[#FDE8E5] dark:bg-[#B42318]/10 border border-[#B42318]/20 rounded-[14px] flex items-center gap-2">
            <XCircle className="w-4 h-4 text-[#B42318]" />
            <p className="text-sm text-[#B42318]">{error}</p>
          </div>
        )}

        {successMessage && (
          <div className="mt-4 p-3 bg-[#E8F5E9] dark:bg-[#147A3A]/10 border border-[#147A3A]/20 rounded-[10px] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#147A3A]" />
            <p className="text-sm text-[#147A3A]">{successMessage}</p>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D]">
        {/* Tab Header */}
        <div className="flex items-center gap-1 p-2 border-b border-[#E2E4E6] dark:border-[#30363D]">
          {tabs.map((tab) => {
            const TabIcon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#0D0F14] dark:bg-[#E6EDF3] text-white dark:text-[#0D0F14]'
                    : 'text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D]'
                }`}
              >
                <TabIcon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* Content Tab */}
          {activeTab === 'content' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Editor */}
              <div>
                <CampaignEditor
                  subject={subject}
                  body={body}
                  onSubjectChange={setSubject}
                  onBodyChange={setBody}
                  disabled={!canEdit}
                />
              </div>

              {/* Preview */}
              <div>
                <CampaignPreview
                  htmlContent={body || '<p style="color: #9BA0A6; text-align: center; padding: 40px;">Apercu vide. Ajoutez du contenu dans l\'editeur.</p>'}
                  subject={subject}
                />
              </div>
            </div>
          )}

          {/* Recipients Tab */}
          {activeTab === 'recipients' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                    Liste de destinataires
                  </h3>
                  <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mt-1">
                    Selectionnez la liste de contacts a qui envoyer cette campagne
                  </p>
                </div>
                {canEdit && (
                  <FillButton onClick={() => setIsListModalOpen(true)}>
                    <Users className="w-4 h-4 mr-2" />
                    {selectedList ? 'Changer la liste' : 'Selectionner une liste'}
                  </FillButton>
                )}
              </div>

              {selectedList ? (
                <div className="p-6 bg-[#F5F7F9] dark:bg-[#21262D] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D]">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[#0066FF]/10 flex items-center justify-center">
                      <Users className="w-7 h-7 text-[#0066FF]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                        {selectedList.name}
                      </h4>
                      <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                        {selectedList.member_count} destinataire{selectedList.member_count > 1 ? 's' : ''}
                      </p>
                    </div>
                    <Link
                      href={`/lists/${selectedList.id}`}
                      className="px-4 py-2 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] text-[#4E525A] dark:text-[#8B949E] text-sm font-medium hover:bg-white dark:hover:bg-[#161B22] transition-colors"
                    >
                      Voir la liste
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center bg-[#F5F7F9] dark:bg-[#21262D] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D]">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#E2E4E6] dark:bg-[#30363D] flex items-center justify-center">
                    <Users className="w-8 h-8 text-[#9BA0A6]" />
                  </div>
                  <h4 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                    Aucune liste selectionnee
                  </h4>
                  <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
                    Selectionnez une liste pour definir les destinataires de cette campagne
                  </p>
                  {canEdit && (
                    <FillButton onClick={() => setIsListModalOpen(true)}>
                      Selectionner une liste
                    </FillButton>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="max-w-xl space-y-6">
              {/* Scheduled Date */}
              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Date et heure d'envoi programmee
                </label>
                <input
                  type="datetime-local"
                  value={scheduledAt ? scheduledAt.slice(0, 16) : ''}
                  onChange={(e) => setScheduledAt(e.target.value ? new Date(e.target.value).toISOString() : '')}
                  disabled={!canEdit}
                  className="w-full px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <p className="mt-1.5 text-xs text-[#4E525A] dark:text-[#8B949E]">
                  Laissez vide pour envoyer manuellement
                </p>
              </div>

              {/* Campaign Info */}
              <div className="p-4 bg-[#F5F7F9] dark:bg-[#21262D] rounded-[14px]">
                <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-3">
                  Informations
                </h4>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#4E525A] dark:text-[#8B949E]">Creee le</dt>
                    <dd className="text-[#0D0F14] dark:text-[#E6EDF3]">
                      {new Date(campaign.created_at).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#4E525A] dark:text-[#8B949E]">Modifiee le</dt>
                    <dd className="text-[#0D0F14] dark:text-[#E6EDF3]">
                      {new Date(campaign.updated_at).toLocaleDateString('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </dd>
                  </div>
                  {campaign.sent_at && (
                    <div className="flex justify-between">
                      <dt className="text-[#4E525A] dark:text-[#8B949E]">Envoyee le</dt>
                      <dd className="text-[#0D0F14] dark:text-[#E6EDF3]">
                        {new Date(campaign.sent_at).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Stats (if sent) */}
              {(campaign.status === 'sent' || campaign.status === 'sending') && (
                <div className="p-4 bg-[#F5F7F9] dark:bg-[#21262D] rounded-[14px]">
                  <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-3">
                    Statistiques
                  </h4>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                        {campaign.stats.sent}
                      </div>
                      <div className="text-xs text-[#4E525A] dark:text-[#8B949E]">Envoyes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#147A3A]">
                        {campaign.stats.opened}
                      </div>
                      <div className="text-xs text-[#4E525A] dark:text-[#8B949E]">Ouverts</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-[#0066FF]">
                        {campaign.stats.clicked}
                      </div>
                      <div className="text-xs text-[#4E525A] dark:text-[#8B949E]">Clics</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Select List Modal */}
      <SelectListModal
        isOpen={isListModalOpen}
        onClose={() => setIsListModalOpen(false)}
        onSelect={handleListSelect}
        lists={availableLists}
        currentListId={listId}
      />
    </div>
  )
}
