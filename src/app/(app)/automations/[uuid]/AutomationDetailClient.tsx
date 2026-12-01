'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FillButton } from '@/components/ui/buttons'
import { AutomationBuilder } from '@/components/automations/AutomationBuilder'
import { AutomationLogs } from '@/components/automations/AutomationLogs'
import type {
  AutomationData,
  ConditionData,
  ActionData,
  TriggerType,
  AutomationLogData,
} from '@/lib/automations/types'

interface AutomationDetailClientProps {
  initialAutomation: AutomationData
  initialLogs: Partial<AutomationLogData>[]
  organizationId: number
  userId: string
}

const STATUS_CONFIG: Record<string, { label: string; bg: string; text: string; darkBg: string }> = {
  draft: {
    label: 'Brouillon',
    bg: 'bg-[#F5F7F9]',
    text: 'text-[#6B7280]',
    darkBg: 'dark:bg-[#21262D]',
  },
  active: {
    label: 'Active',
    bg: 'bg-[#DCFCE7]',
    text: 'text-[#16A34A]',
    darkBg: 'dark:bg-[#16A34A]/10',
  },
  paused: {
    label: 'En pause',
    bg: 'bg-[#FFF3E0]',
    text: 'text-[#E65100]',
    darkBg: 'dark:bg-[#E65100]/10',
  },
  archived: {
    label: 'Archivee',
    bg: 'bg-[#F3F4F6]',
    text: 'text-[#9CA3AF]',
    darkBg: 'dark:bg-[#374151]/20',
  },
}

const TRIGGER_TYPE_LABELS: Record<TriggerType, string> = {
  lead_created: 'Nouveau lead cree',
  lead_updated: 'Lead modifie',
  deal_created: 'Nouveau deal cree',
  deal_stage_changed: 'Changement d\'etape deal',
  deal_stale: 'Deal inactif',
  form_submitted: 'Formulaire soumis',
  task_completed: 'Tache terminee',
}

export function AutomationDetailClient({
  initialAutomation,
  initialLogs,
  organizationId,
  userId,
}: AutomationDetailClientProps) {
  const router = useRouter()
  const [automation, setAutomation] = useState<AutomationData>(initialAutomation)
  const [logs] = useState<Partial<AutomationLogData>[]>(initialLogs)
  const [isUpdating, setIsUpdating] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [showLogs, setShowLogs] = useState(false)
  const [hasChanges, setHasChanges] = useState(false)

  const statusConfig = STATUS_CONFIG[automation.status] || STATUS_CONFIG.draft

  const handleToggleStatus = async () => {
    setIsUpdating(true)
    try {
      const newStatus = automation.status === 'active' ? 'paused' : 'active'

      const res = await fetch(`/api/automations/${automation.id}/toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      if (!res.ok) throw new Error('Erreur lors de la mise a jour')

      setAutomation((prev) => ({ ...prev, status: newStatus }))
    } catch (err) {
      console.error('Toggle error:', err)
      alert('Erreur lors de la mise a jour du statut')
    } finally {
      setIsUpdating(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Etes-vous sur de vouloir supprimer cette automation ? Cette action est irreversible.')) {
      return
    }

    try {
      const res = await fetch(`/api/automations/${automation.id}`, {
        method: 'DELETE',
      })

      if (!res.ok) throw new Error('Erreur lors de la suppression')

      router.push('/automations')
    } catch (err) {
      console.error('Delete error:', err)
      alert('Erreur lors de la suppression')
    }
  }

  const handleSave = async () => {
    // Capture current values at save time (including status, conditions, actions)
    const savedPayload = {
      name: automation.name,
      description: automation.description,
      trigger_type: automation.trigger_type,
      trigger_config: automation.trigger_config,
      status: automation.status,
    }
    const savedConditions = automation.conditions
    const savedActions = automation.actions

    setIsSaving(true)
    try {
      // 1. Save main automation data
      const res = await fetch(`/api/automations/${automation.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(savedPayload),
      })

      if (!res.ok) throw new Error('Erreur lors de la sauvegarde de l\'automation')

      // 2. Persist conditions via dedicated endpoint
      const conditionsRes = await fetch(`/api/automations/${automation.id}/conditions`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conditions: savedConditions ?? [] }),
      })

      if (!conditionsRes.ok) throw new Error('Erreur lors de la sauvegarde des conditions')

      // 3. Persist actions via dedicated endpoint
      const actionsRes = await fetch(`/api/automations/${automation.id}/actions`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actions: savedActions ?? [] }),
      })

      if (!actionsRes.ok) throw new Error('Erreur lors de la sauvegarde des actions')

      // Only clear hasChanges if current values match what was saved
      // (user may have edited during save) - ALL 3 saves must succeed to reach here
      setAutomation((current) => {
        const unchanged =
          current.name === savedPayload.name &&
          current.description === savedPayload.description &&
          current.trigger_type === savedPayload.trigger_type &&
          current.status === savedPayload.status &&
          JSON.stringify(current.trigger_config) === JSON.stringify(savedPayload.trigger_config) &&
          JSON.stringify(current.conditions) === JSON.stringify(savedConditions) &&
          JSON.stringify(current.actions) === JSON.stringify(savedActions)
        if (unchanged) {
          setHasChanges(false)
        }
        return current
      })
      router.refresh()
    } catch (err) {
      console.error('Save error:', err)
      alert(err instanceof Error ? err.message : 'Erreur lors de la sauvegarde')
    } finally {
      setIsSaving(false)
    }
  }

  const handleConditionsChange = useCallback((conditions: ConditionData[]) => {
    setAutomation((prev) => ({ ...prev, conditions }))
    setHasChanges(true)
  }, [])

  const handleActionsChange = useCallback((actions: ActionData[]) => {
    setAutomation((prev) => ({ ...prev, actions }))
    setHasChanges(true)
  }, [])

  const handleAutomationUpdate = useCallback((updates: Partial<AutomationData>) => {
    setAutomation((prev) => ({ ...prev, ...updates }))
    setHasChanges(true)
  }, [])

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link
          href="/automations"
          className="inline-flex items-center gap-2 text-sm text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Retour aux automations
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-[14px] bg-[#0066FF]/10 flex items-center justify-center flex-shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0066FF" strokeWidth="1.5">
                  <path d="M12 20V10" />
                  <path d="M18 20V4" />
                  <path d="M6 20v-4" />
                  <circle cx="12" cy="6" r="2" />
                  <circle cx="6" cy="12" r="2" />
                  <circle cx="18" cy="8" r="2" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-xl lg:text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                      {automation.name}
                    </h1>
                    {automation.description && (
                      <p className="text-[#4E525A] dark:text-[#8B949E] mt-1">{automation.description}</p>
                    )}
                  </div>
                  <span className={`flex-shrink-0 px-3 py-1 text-xs font-semibold uppercase rounded ${statusConfig.bg} ${statusConfig.darkBg} ${statusConfig.text}`}>
                    {statusConfig.label}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 mb-6">
              {hasChanges && (
                <FillButton
                  onClick={handleSave}
                  disabled={isSaving}
                  className="flex items-center gap-2"
                >
                  {isSaving ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sauvegarde...
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                        <polyline points="17 21 17 13 7 13 7 21" />
                        <polyline points="7 3 7 8 15 8" />
                      </svg>
                      Sauvegarder
                    </>
                  )}
                </FillButton>
              )}

              {automation.status !== 'archived' && (
                <button
                  onClick={handleToggleStatus}
                  disabled={isUpdating}
                  className={`px-4 py-2.5 text-sm font-medium rounded-[10px] transition-colors flex items-center gap-2 ${
                    automation.status === 'active'
                      ? 'text-[#E65100] hover:bg-[#FFF3E0]'
                      : 'text-[#16A34A] hover:bg-[#DCFCE7]'
                  }`}
                >
                  {automation.status === 'active' ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="6" y="4" width="4" height="16" />
                        <rect x="14" y="4" width="4" height="16" />
                      </svg>
                      Mettre en pause
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polygon points="5,3 19,12 5,21" />
                      </svg>
                      Activer
                    </>
                  )}
                </button>
              )}

              <button
                onClick={handleDelete}
                className="ml-auto p-2.5 text-[#B42318] hover:bg-[#FDE8E5] rounded-[10px] transition-colors"
                title="Supprimer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
              </button>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[10px]">
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Declenchees</p>
                <p className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  {automation.stats?.triggered || 0}
                </p>
              </div>
              <div className="p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[10px]">
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Completees</p>
                <p className="text-xl font-semibold text-[#16A34A]">
                  {automation.stats?.completed || 0}
                </p>
              </div>
              <div className="p-4 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[10px]">
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Echecs</p>
                <p className="text-xl font-semibold text-[#B42318]">
                  {automation.stats?.failed || 0}
                </p>
              </div>
            </div>
          </div>

          {/* Automation Builder */}
          <AutomationBuilder
            automation={automation}
            conditions={automation.conditions || []}
            actions={automation.actions || []}
            onUpdateAutomation={handleAutomationUpdate}
            onUpdateConditions={handleConditionsChange}
            onUpdateActions={handleActionsChange}
            onSave={handleSave}
            isSaving={isSaving}
          />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Info card */}
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] uppercase tracking-wider mb-4">
              Informations
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Reference</p>
                <p className="text-sm text-[#4E525A] dark:text-[#E6EDF3]">
                  {automation.uuid.slice(0, 8).toUpperCase()}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Declencheur</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                  {TRIGGER_TYPE_LABELS[automation.trigger_type] || automation.trigger_type}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Conditions</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                  {automation.conditions?.length || 0}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Actions</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                  {automation.actions?.length || 0}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Creee le</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                  {new Date(automation.created_at).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
              {automation.last_triggered_at && (
                <div>
                  <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Dernier declenchement</p>
                  <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                    {new Date(automation.last_triggered_at).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Logs card */}
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] uppercase tracking-wider">
                Historique
              </h2>
              <button
                onClick={() => setShowLogs(!showLogs)}
                className="text-xs text-[#0066FF] hover:underline"
              >
                {showLogs ? 'Masquer' : 'Afficher'}
              </button>
            </div>
            {showLogs ? (
              <AutomationLogs logs={logs} />
            ) : (
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                {logs.length} execution{logs.length > 1 ? 's' : ''} enregistree{logs.length > 1 ? 's' : ''}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
