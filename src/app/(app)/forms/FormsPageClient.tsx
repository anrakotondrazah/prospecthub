'use client'

import { useState, useMemo, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { FillButton } from '@/components/ui/buttons'
import { Search, FileText, FileEdit, CheckCircle2, Archive, X, Loader2 } from 'lucide-react'
import type { FormRow } from '@/types/database'
import { FormCard } from '@/components/forms/FormCard'

interface FormsPageClientProps {
  initialForms: FormRow[]
  organizationId: number
  userId: string
  tableExists: boolean
  loadError?: string | null
}

type FormStatus = 'all' | 'draft' | 'published' | 'archived'

interface FormStats {
  total: number
  draft: number
  published: number
  archived: number
}

export function FormsPageClient({
  initialForms,
  organizationId,
  userId,
  tableExists,
  loadError,
}: FormsPageClientProps) {
  const router = useRouter()
  const [removedIds, setRemovedIds] = useState<Set<number>>(new Set())
  const [filter, setFilter] = useState<FormStatus>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [createError, setCreateError] = useState<string | null>(null)
  const [duplicateError, setDuplicateError] = useState<string | null>(null)
  const [newFormName, setNewFormName] = useState('')
  const [newFormDescription, setNewFormDescription] = useState('')

  // Derive forms from initialForms, excluding locally removed ones
  const forms = useMemo(() =>
    initialForms.filter(f => !removedIds.has(f.id)),
    [initialForms, removedIds]
  )

  // Calculate stats
  const stats: FormStats = useMemo(() => ({
    total: forms.length,
    draft: forms.filter((f) => f.status === 'draft').length,
    published: forms.filter((f) => f.status === 'published').length,
    archived: forms.filter((f) => f.status === 'archived').length,
  }), [forms])

  // Filter forms
  const filteredForms = useMemo(() => {
    let result = forms

    // Filter by status
    if (filter !== 'all') {
      result = result.filter((f) => f.status === filter)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter((f) =>
        f.name.toLowerCase().includes(query) ||
        f.description?.toLowerCase().includes(query) ||
        f.slug?.toLowerCase().includes(query)
      )
    }

    return result
  }, [forms, filter, searchQuery])

  const handleCreateForm = useCallback(async () => {
    if (isCreating) return
    if (!newFormName.trim()) {
      setCreateError('Le nom du formulaire est requis')
      return
    }

    setIsCreating(true)
    setCreateError(null)

    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newFormName.trim(),
          description: newFormDescription.trim() || null,
        }),
      })

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}))
        throw new Error(errorData.message || 'Erreur lors de la creation')
      }

      const result = await res.json()
      setIsModalOpen(false)
      setNewFormName('')
      setNewFormDescription('')

      // Navigate to the new form
      if (result.form?.uuid) {
        router.push(`/forms/${result.form.uuid}`)
      } else {
        router.refresh()
      }
    } catch (err) {
      setCreateError(err instanceof Error ? err.message : 'Erreur lors de la creation')
    } finally {
      setIsCreating(false)
    }
  }, [isCreating, newFormName, newFormDescription, router])

  const handleDuplicate = useCallback(async (formId: number) => {
    setDuplicateError(null)
    const sourceForm = forms.find(f => f.id === formId)
    if (!sourceForm) return

    try {
      const res = await fetch('/api/forms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${sourceForm.name} (copie)`,
          description: sourceForm.description,
          fields: sourceForm.fields,
          settings: sourceForm.settings,
        }),
      })

      if (res.ok) {
        const result = await res.json()
        if (result.form?.uuid) {
          router.push(`/forms/${result.form.uuid}`)
        } else {
          router.refresh()
        }
      } else {
        const result = await res.json().catch(() => ({}))
        setDuplicateError(result.message || 'Erreur lors de la duplication')
      }
    } catch (err) {
      setDuplicateError(err instanceof Error ? err.message : 'Erreur lors de la duplication')
    }
  }, [forms, router])

  const handleArchive = useCallback(async (formId: number) => {
    try {
      const form = forms.find(f => f.id === formId)
      if (!form) return

      const res = await fetch(`/api/forms/${form.uuid}`, {
        method: 'DELETE',
      })

      if (res.ok) {
        setRemovedIds(prev => new Set([...prev, formId]))
      }
    } catch {
      // Silent fail - user can retry
    }
  }, [forms])

  // Show error if load failed
  if (loadError) {
    return (
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
              Formulaires
            </h1>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
              Creez et gerez vos formulaires de capture de prospects
            </p>
          </div>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-12">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#FDE8E5] dark:bg-[#B42318]/10 flex items-center justify-center">
              <X className="w-8 h-8 text-[#B42318]" />
            </div>
            <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
              Erreur de chargement
            </h2>
            <p className="text-[#4E525A] dark:text-[#8B949E] max-w-md mx-auto mb-4">
              {loadError}
            </p>
            <button
              onClick={() => router.refresh()}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#7C3AED] dark:text-[#A78BFA] hover:bg-[#7C3AED]/10 dark:hover:bg-[#A78BFA]/10 rounded-[10px] transition-colors"
            >
              Reessayer
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Show message if table doesn't exist yet
  if (!tableExists) {
    return (
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
              Formulaires
            </h1>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
              Creez et gerez vos formulaires de capture de prospects
            </p>
          </div>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-12">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#E3F2FD] dark:bg-[#1565C0]/10 flex items-center justify-center">
              <FileText className="w-8 h-8 text-[#1565C0]" />
            </div>
            <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
              Module en cours de configuration
            </h2>
            <p className="text-[#4E525A] dark:text-[#8B949E] max-w-md mx-auto">
              La table des formulaires n&apos;est pas encore creee. Executez les migrations de base de donnees pour activer ce module.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
            Formulaires
          </h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Creez et gerez vos formulaires de capture de prospects
          </p>
        </div>
        <FillButton onClick={() => setIsModalOpen(true)}>
          <span className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Nouveau formulaire
          </span>
        </FillButton>
      </div>

      {/* Duplicate Error */}
      {duplicateError && (
        <div className="mb-4 p-3 bg-[#FDE8E5] dark:bg-[#B42318]/10 border border-[#B42318]/20 rounded-[14px] flex items-center justify-between">
          <p className="text-sm text-[#B42318]">{duplicateError}</p>
          <button onClick={() => setDuplicateError(null)} className="text-[#B42318] hover:text-[#B42318]/70">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Total</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#E3F2FD] dark:bg-[#1565C0]/10 flex items-center justify-center">
              <FileText className="w-4 h-4 text-[#1565C0]" />
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.total}
          </span>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Brouillons</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
              <FileEdit className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.draft}
          </span>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Publies</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#DCFCE7] dark:bg-[#16A34A]/10 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.published}
          </span>
        </div>

        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">Archives</span>
            <div className="w-8 h-8 rounded-[10px] bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
              <Archive className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
            </div>
          </div>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.archived}
          </span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6]" />
          <input
            type="text"
            placeholder="Rechercher un formulaire..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2">
          {(['all', 'draft', 'published'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-[10px] text-sm font-medium transition-all ${
                filter === tab
                  ? 'bg-[#0D0F14] dark:bg-[#E6EDF3] text-white dark:text-[#0D0F14]'
                  : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E5E7EB] dark:hover:bg-[#30363D]'
              }`}
            >
              {tab === 'all' && 'Tous'}
              {tab === 'draft' && 'Brouillons'}
              {tab === 'published' && 'Publies'}
              {tab !== 'all' && (
                <span className="ml-1.5 text-xs opacity-60">
                  ({forms.filter((f) => f.status === tab).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Forms Grid */}
      {filteredForms.length === 0 ? (
        <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-12">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
              <FileText className="w-8 h-8 text-[#9BA0A6] dark:text-[#8B949E]" />
            </div>
            <p className="text-[#0D0F14] dark:text-[#E6EDF3] font-medium mb-2">
              {filter === 'all' && !searchQuery ? 'Aucun formulaire cree' : 'Aucun formulaire trouve'}
            </p>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
              {filter === 'all' && !searchQuery
                ? 'Creez votre premier formulaire pour capturer des prospects'
                : 'Modifiez votre recherche ou vos filtres'
              }
            </p>
            {filter === 'all' && !searchQuery && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#7C3AED] dark:text-[#A78BFA] hover:bg-[#7C3AED]/10 dark:hover:bg-[#A78BFA]/10 rounded-[10px] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Creer un formulaire
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredForms.map((form) => (
            <FormCard
              key={form.id}
              form={form}
              onEdit={() => router.push(`/forms/${form.uuid}`)}
              onDuplicate={() => handleDuplicate(form.id)}
              onArchive={() => handleArchive(form.id)}
            />
          ))}
        </div>
      )}

      {/* Create Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="relative w-full max-w-md bg-white dark:bg-[#161B22] rounded-[14px] shadow-xl p-6 mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Nouveau formulaire
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] flex items-center justify-center transition-colors"
                aria-label="Fermer"
              >
                <X className="w-5 h-5 text-[#4E525A]" />
              </button>
            </div>

            {createError && (
              <div className="mb-4 p-3 rounded-[14px] bg-[#FDE8E5] dark:bg-[#B42318]/10 text-[#B42318] text-sm">
                {createError}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="form-name"
                  className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-1.5"
                >
                  Nom du formulaire
                </label>
                <input
                  id="form-name"
                  type="text"
                  value={newFormName}
                  onChange={(e) => setNewFormName(e.target.value)}
                  placeholder="Ex: Formulaire de contact"
                  className="w-full px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
                />
              </div>

              <div>
                <label
                  htmlFor="form-description"
                  className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-1.5"
                >
                  Description (optionnel)
                </label>
                <textarea
                  id="form-description"
                  value={newFormDescription}
                  onChange={(e) => setNewFormDescription(e.target.value)}
                  placeholder="Decrivez l'objectif du formulaire..."
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] text-[#4E525A] dark:text-[#8B949E] font-medium hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleCreateForm}
                disabled={isCreating || !newFormName.trim()}
                className="flex-1 px-4 py-2.5 rounded-[10px] bg-[#7C3AED] text-white font-medium hover:bg-[#6D28D9] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              >
                {isCreating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creation...
                  </>
                ) : (
                  'Creer'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
