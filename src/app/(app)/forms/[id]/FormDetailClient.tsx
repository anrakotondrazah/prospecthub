'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { FillButton } from '@/components/ui/buttons'
import { ChevronLeft, FileEdit, CheckCircle2, Settings, List, Eye, Save, Trash2, Plus } from 'lucide-react'
import type { FormRow, FormField, FormSettings } from '@/types/database'

interface TypedFormRow extends Omit<FormRow, 'fields' | 'settings'> {
  fields: FormField[]
  settings: FormSettings
}

interface FormDetailClientProps {
  form: FormRow
  organizationId: number
  userId: string
  initialSubmissions: unknown[]
}

type TabType = 'builder' | 'submissions' | 'settings'

function parseForm(form: FormRow): TypedFormRow {
  return {
    ...form,
    fields: Array.isArray(form.fields) ? (form.fields as unknown as FormField[]) : [],
    settings: (form.settings && typeof form.settings === 'object' && !Array.isArray(form.settings))
      ? (form.settings as unknown as FormSettings)
      : {},
  }
}

export function FormDetailClient({
  form: initialForm,
  organizationId,
  userId,
  initialSubmissions,
}: FormDetailClientProps) {
  void organizationId
  void userId
  void initialSubmissions

  const router = useRouter()
  const [form, setForm] = useState<TypedFormRow>(() => parseForm(initialForm))
  const [activeTab, setActiveTab] = useState<TabType>('builder')
  const [isSaving, setIsSaving] = useState(false)
  const [isNameEditing, setIsNameEditing] = useState(false)
  const [editedName, setEditedName] = useState(form.name)
  const [error, setError] = useState<string | null>(null)

  const handleSave = useCallback(async () => {
    setIsSaving(true)
    try {
      const res = await fetch(`/api/forms/${form.uuid}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editedName,
          fields: form.fields,
          settings: form.settings,
        }),
      })

      if (!res.ok) {
        throw new Error('Erreur lors de la sauvegarde')
      }

      const updated = await res.json()
      if (updated.form) {
        setForm(parseForm(updated.form))
      }
      setIsNameEditing(false)
      setError(null)
    } catch {
      setError('Erreur lors de la sauvegarde du formulaire')
    } finally {
      setIsSaving(false)
    }
  }, [form, editedName])

  const handlePublish = useCallback(async () => {
    setIsSaving(true)
    try {
      // Save first before publishing
      const saveRes = await fetch(`/api/forms/${form.uuid}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: editedName,
          fields: form.fields,
          settings: form.settings,
        }),
      })

      if (!saveRes.ok) {
        throw new Error('Erreur lors de la sauvegarde avant publication')
      }

      // Then publish
      const res = await fetch(`/api/forms/${form.uuid}/publish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      })

      if (!res.ok) {
        throw new Error('Erreur lors de la publication')
      }

      const updated = await res.json()
      if (updated.form) {
        setForm(parseForm(updated.form))
        setError(null)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la publication du formulaire')
    } finally {
      setIsSaving(false)
    }
  }, [form.uuid, form.fields, form.settings, editedName])

  const handleAddField = useCallback(() => {
    const newField: FormField = {
      name: `field_${Date.now()}`,
      type: 'text',
      label: 'Nouveau champ',
      placeholder: '',
      required: false,
    }
    setForm((prev) => ({
      ...prev,
      fields: [...prev.fields, newField],
    }))
  }, [])

  const handleRemoveField = useCallback((fieldName: string) => {
    setForm((prev) => ({
      ...prev,
      fields: prev.fields.filter((f) => f.name !== fieldName),
    }))
  }, [])

  const handleUpdateField = useCallback((fieldName: string, updates: Partial<FormField>) => {
    setForm((prev) => ({
      ...prev,
      fields: prev.fields.map((f) =>
        f.name === fieldName ? { ...f, ...updates } : f
      ),
    }))
  }, [])

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'draft':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] text-xs font-medium">
            <FileEdit className="w-3 h-3" />
            Brouillon
          </span>
        )
      case 'published':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] dark:bg-[#16A34A]/10 text-[#147A3A] dark:text-[#16A34A] text-xs font-medium">
            <CheckCircle2 className="w-3 h-3" />
            Publie
          </span>
        )
      default:
        return null
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => router.push('/forms')}
          className="inline-flex items-center gap-2 text-sm text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] mb-4"
        >
          <ChevronLeft className="w-4 h-4" />
          Retour aux formulaires
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {isNameEditing ? (
              <input
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                onBlur={() => setIsNameEditing(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    setIsNameEditing(false)
                    handleSave()
                  }
                }}
                autoFocus
                className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] bg-transparent border-b-2 border-[#7C3AED] focus:outline-none flex-1"
              />
            ) : (
              <h1
                onClick={() => setIsNameEditing(true)}
                className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] cursor-pointer hover:text-[#7C3AED] truncate"
              >
                {form.name}
              </h1>
            )}
            {getStatusBadge(form.status)}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] text-[#0D0F14] dark:text-[#E6EDF3] font-medium hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] disabled:opacity-50 transition-colors"
            >
              <Save className="w-4 h-4" />
              {isSaving ? 'Enregistrement...' : 'Enregistrer'}
            </button>
            {form.status === 'draft' && (
              <FillButton onClick={handlePublish} disabled={isSaving}>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Publier
                </span>
              </FillButton>
            )}
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-[#FDE8E5] dark:bg-[#B42318]/10 border border-[#B42318]/20 rounded-[14px]">
          <p className="text-sm text-[#B42318] dark:text-[#F87171]">{error}</p>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-[#E2E4E6] dark:border-[#30363D] mb-6">
        <div className="flex gap-6">
          {[
            { id: 'builder', label: 'Editeur', icon: FileEdit },
            { id: 'submissions', label: 'Soumissions', icon: List },
            { id: 'settings', label: 'Parametres', icon: Settings },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as TabType)}
              className={`flex items-center gap-2 px-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === id
                  ? 'border-[#7C3AED] text-[#7C3AED] dark:border-[#A78BFA] dark:text-[#A78BFA]'
                  : 'border-transparent text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'builder' && (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Builder Panel */}
            <div>
              <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                    Champs du formulaire
                  </h2>
                  <button
                    onClick={handleAddField}
                    className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#7C3AED] dark:text-[#A78BFA] hover:bg-[#7C3AED]/10 dark:hover:bg-[#A78BFA]/10 rounded-[10px] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    Ajouter un champ
                  </button>
                </div>

                {form.fields.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
                      <FileEdit className="w-8 h-8 text-[#9BA0A6] dark:text-[#8B949E]" />
                    </div>
                    <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">
                      Aucun champ ajoute
                    </p>
                    <button
                      onClick={handleAddField}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#7C3AED] dark:text-[#A78BFA] hover:bg-[#7C3AED]/10 dark:hover:bg-[#A78BFA]/10 rounded-[10px] transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Ajouter votre premier champ
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {form.fields.map((field, index) => (
                      <div
                        key={field.name || index}
                        className="p-4 bg-[#F5F7F9] dark:bg-[#21262D] rounded-[10px] group hover:bg-[#E5E7EB] dark:hover:bg-[#30363D] transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <input
                              type="text"
                              value={field.label}
                              onChange={(e) =>
                                handleUpdateField(field.name, { label: e.target.value })
                              }
                              disabled={isSaving}
                              className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] bg-transparent border-none focus:outline-none w-full disabled:opacity-50"
                            />
                            <select
                              value={field.type}
                              onChange={(e) =>
                                handleUpdateField(field.name, {
                                  type: e.target.value as FormField['type'],
                                })
                              }
                              disabled={isSaving}
                              className="text-xs text-[#4E525A] dark:text-[#8B949E] bg-transparent border-none focus:outline-none mt-1 disabled:opacity-50"
                            >
                              <option value="text">Texte</option>
                              <option value="email">Email</option>
                              <option value="tel">Telephone</option>
                              <option value="textarea">Zone de texte</option>
                              <option value="select">Liste deroulante</option>
                              <option value="checkbox">Case a cocher</option>
                              <option value="radio">Bouton radio</option>
                              <option value="date">Date</option>
                              <option value="number">Nombre</option>
                            </select>
                          </div>
                          <button
                            onClick={() => handleRemoveField(field.name)}
                            className="opacity-0 group-hover:opacity-100 p-2 rounded-[10px] hover:bg-[#FDE8E5] dark:hover:bg-[#B42318]/10 transition-all"
                            aria-label="Supprimer"
                          >
                            <Trash2 className="w-4 h-4 text-[#B42318]" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Preview Panel */}
            <div>
              <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Eye className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
                  <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                    Apercu
                  </h2>
                </div>

                {form.fields.length === 0 ? (
                  <div className="text-center py-12 text-[#9BA0A6]">
                    Ajoutez des champs pour voir l&apos;apercu
                  </div>
                ) : (
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    {form.fields.map((field) => (
                      <div key={field.name}>
                        <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-1.5">
                          {field.label}
                          {field.required && <span className="text-[#B42318] ml-1">*</span>}
                        </label>
                        {field.type === 'textarea' ? (
                          <textarea
                            placeholder={field.placeholder}
                            required={field.required}
                            rows={3}
                            className="w-full px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] resize-none"
                          />
                        ) : field.type === 'select' ? (
                          <select
                            required={field.required}
                            className="w-full px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
                          >
                            <option value="">Selectionner...</option>
                            {field.options?.map((opt: string, i: number) => (
                              <option key={i} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={field.type}
                            placeholder={field.placeholder}
                            required={field.required}
                            className="w-full px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
                          />
                        )}
                      </div>
                    ))}
                    <button
                      type="submit"
                      className="w-full px-4 py-2.5 rounded-[10px] bg-[#7C3AED] text-white font-medium hover:bg-[#6D28D9] transition-colors"
                    >
                      {form.settings.submitButtonText || 'Envoyer'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'submissions' && (
          <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
                <List className="w-8 h-8 text-[#9BA0A6] dark:text-[#8B949E]" />
              </div>
              <p className="text-[#0D0F14] dark:text-[#E6EDF3] font-medium mb-2">
                Aucune soumission
              </p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                Les soumissions apparaitront ici une fois le formulaire publie
              </p>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-6">
              Parametres du formulaire
            </h2>
            <div className="space-y-4 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-1.5">
                  Texte du bouton de soumission
                </label>
                <input
                  type="text"
                  value={form.settings.submitButtonText || ''}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, submitButtonText: e.target.value },
                    }))
                  }
                  placeholder="Envoyer"
                  className="w-full px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-1.5">
                  Message de succes
                </label>
                <textarea
                  value={form.settings.successMessage || ''}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, successMessage: e.target.value },
                    }))
                  }
                  placeholder="Merci pour votre soumission !"
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-1.5">
                  URL de redirection (optionnel)
                </label>
                <input
                  type="url"
                  value={form.settings.redirectUrl || ''}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      settings: { ...prev.settings, redirectUrl: e.target.value },
                    }))
                  }
                  placeholder="https://example.com/merci"
                  className="w-full px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
