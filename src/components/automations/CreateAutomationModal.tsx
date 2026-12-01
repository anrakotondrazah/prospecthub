'use client'

import { useState, useCallback } from 'react'
import { X, Zap } from 'lucide-react'
import type { AutomationData, TriggerType } from '@/lib/automations/types'
import { TriggerSelector } from './TriggerSelector'

interface CreateAutomationModalProps {
  isOpen: boolean
  onClose: () => void
  onCreated: (automation: AutomationData) => void
  organizationId: number
}

export function CreateAutomationModal({
  isOpen,
  onClose,
  onCreated,
  organizationId,
}: CreateAutomationModalProps) {
  const [name, setName] = useState('')
  const [triggerType, setTriggerType] = useState<TriggerType>('lead_created')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()

      if (!name.trim()) {
        setError('Le nom de l\'automatisation est requis')
        return
      }

      setIsSubmitting(true)
      setError(null)

      try {
        const response = await fetch('/api/automations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            organization_id: organizationId,
            name: name.trim(),
            trigger_type: triggerType,
            trigger_config: {},
            status: 'draft',
          }),
        })

        const data = await response.json()

        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Erreur lors de la creation')
        }

        // Ajouter les compteurs par defaut pour l'affichage dans la liste
        const automationWithCounts: AutomationData = {
          ...data.automation,
          conditions_count: 0,
          actions_count: 0,
          stats: data.automation.stats || { triggered: 0, completed: 0, failed: 0 },
        }

        onCreated(automationWithCounts)
        handleClose()
      } catch (err) {
        console.error('Error creating automation:', err)
        setError(
          err instanceof Error ? err.message : 'Erreur lors de la creation de l\'automatisation'
        )
      } finally {
        setIsSubmitting(false)
      }
    },
    [name, triggerType, organizationId, onCreated]
  )

  const handleClose = useCallback(() => {
    setName('')
    setTriggerType('lead_created')
    setError(null)
    onClose()
  }, [onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto bg-white dark:bg-[#161B22] rounded-[14px] shadow-xl border border-black/[0.08] dark:border-[#30363D]"
      >
        {/* Header */}
        <div className="p-6 border-b border-black/[0.06] dark:border-[#30363D]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[14px] bg-[#0066FF]/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#0066FF]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Nouvelle automatisation
                </h2>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Automatisez vos processus de vente
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 rounded-[10px] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors"
              aria-label="Fermer"
            >
              <X className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-6">
            {/* Error */}
            {error && (
              <div className="p-3 bg-[#FDE8E5] dark:bg-[#B42318]/10 border border-[#FECACA] dark:border-[#B42318]/30 rounded-[14px]">
                <p className="text-sm text-[#B42318]">{error}</p>
              </div>
            )}

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Nom de l&apos;automatisation *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Relance deals inactifs"
                className="w-full px-4 py-3 bg-[#F5F7F9] dark:bg-[#0D1117] border border-black/[0.08] dark:border-[#30363D] rounded-[10px] text-[#0D0F14] dark:text-[#E6EDF3] placeholder-[#9BA0A6] dark:placeholder-[#8B949E] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/30 focus:border-[#0066FF] transition-all"
                autoFocus
              />
            </div>

            {/* Trigger Type */}
            <TriggerSelector value={triggerType} onChange={setTriggerType} />
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-black/[0.06] dark:border-[#30363D] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="px-4 py-2.5 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !name.trim()}
              className={`relative h-[42px] px-6 border-none rounded-[15px] z-[1] font-bold text-[17px] shadow-md transition-all duration-[250ms] ease-out overflow-hidden bg-muted text-foreground before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[15px] before:z-[-1] before:shadow-md before:transition-all before:duration-[250ms] before:ease-out before:bg-foreground hover:before:w-full hover:text-background active:scale-95 ${isSubmitting || !name.trim() ? 'opacity-50 cursor-not-allowed hover:before:w-0 active:scale-100' : ''}`}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" role="status" aria-label="Creation en cours">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Creation...
                </span>
              ) : (
                'Creer l\'automatisation'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
