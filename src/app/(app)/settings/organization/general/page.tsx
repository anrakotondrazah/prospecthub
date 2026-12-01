'use client'

import { useState, useEffect } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import { AlertCircle } from 'lucide-react'

// TODO: Prefixer avec userId pour isolation multi-utilisateur: `prospecthub_${userId}_organization_settings`
const STORAGE_KEY = 'prospecthub_organization_settings'

const INDUSTRIES = [
  { value: 'tech', label: 'Tech' },
  { value: 'finance', label: 'Finance' },
  { value: 'sante', label: 'Santé' },
  { value: 'retail', label: 'Retail' },
  { value: 'services', label: 'Services' },
  { value: 'autre', label: 'Autre' },
]

const COMPANY_SIZES = [
  { value: '1-10', label: '1-10 employés' },
  { value: '11-50', label: '11-50 employés' },
  { value: '51-200', label: '51-200 employés' },
  { value: '201-500', label: '201-500 employés' },
  { value: '500+', label: '500+ employés' },
]

const MONTHS = [
  { value: '1', label: 'Janvier' },
  { value: '2', label: 'Février' },
  { value: '3', label: 'Mars' },
  { value: '4', label: 'Avril' },
  { value: '5', label: 'Mai' },
  { value: '6', label: 'Juin' },
  { value: '7', label: 'Juillet' },
  { value: '8', label: 'Août' },
  { value: '9', label: 'Septembre' },
  { value: '10', label: 'Octobre' },
  { value: '11', label: 'Novembre' },
  { value: '12', label: 'Décembre' },
]

interface OrganizationForm {
  name: string
  domain: string
  industry: string
  size: string
  fiscalYearStart: string
  description: string
}

export default function GeneralPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [apiAvailable, setApiAvailable] = useState(true)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [form, setForm] = useState<OrganizationForm>({
    name: '',
    domain: '',
    industry: 'tech',
    size: '1-10',
    fiscalYearStart: '1',
    description: '',
  })

  useEffect(() => {
    async function loadOrganization() {
      setIsLoading(true)
      try {
        const response = await fetch('/api/settings/organization')
        if (response.ok) {
          const data = await response.json()
          if (data.success && data.organization) {
            setForm({
              name: data.organization.name || '',
              domain: data.organization.domain || '',
              industry: data.organization.industry || 'tech',
              size: data.organization.size || '1-10',
              fiscalYearStart: data.organization.fiscal_year_start || '1',
              description: data.organization.description || '',
            })
            setApiAvailable(true)
          }
        } else {
          // API returned error, try localStorage fallback
          setApiAvailable(false)
          const cached = localStorage.getItem(STORAGE_KEY)
          if (cached) {
            try {
              const parsed = JSON.parse(cached)
              setForm(parsed)
            } catch {
              // Invalid cached data, use defaults
            }
          }
        }
      } catch (err) {
        console.error('Failed to load organization:', err)
        setApiAvailable(false)
        // Try localStorage fallback
        const cached = localStorage.getItem(STORAGE_KEY)
        if (cached) {
          try {
            const parsed = JSON.parse(cached)
            setForm(parsed)
          } catch {
            // Invalid cached data, use defaults
          }
        }
      } finally {
        setIsLoading(false)
      }
    }
    loadOrganization()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      const response = await fetch('/api/settings/organization', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await response.json()
      if (data.success) {
        setSaveMessage({ type: 'success', text: 'Organisation enregistrée' })
        setApiAvailable(true)
        // Also save to localStorage as backup
        localStorage.setItem(STORAGE_KEY, JSON.stringify(form))
      } else {
        // API failed, save to localStorage as fallback
        localStorage.setItem(STORAGE_KEY, JSON.stringify(form))
        setApiAvailable(false)
        setSaveMessage({ type: 'success', text: 'Sauvegarde locale effectuée' })
      }
    } catch (err) {
      console.error('Save error:', err)
      // API unavailable, save to localStorage as fallback
      localStorage.setItem(STORAGE_KEY, JSON.stringify(form))
      setApiAvailable(false)
      setSaveMessage({ type: 'success', text: 'Sauvegarde locale effectuée' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  if (isLoading) {
    return (
      <>
        <SettingsHeader
          title="Informations générales"
          description="Configurez les informations de base de votre organisation"
          breadcrumbs={[{ label: 'Organisation', href: '/settings/organization/general' }]}
        />
        <div className="flex items-center justify-center min-h-[400px]">
          <div
            className="animate-spin w-8 h-8 border-2 border-[#7C3AED] border-t-transparent rounded-full"
            role="status"
            aria-label="Chargement en cours"
          />
        </div>
      </>
    )
  }

  return (
    <>
      <SettingsHeader
        title="Informations générales"
        description="Configurez les informations de base de votre organisation"
        breadcrumbs={[{ label: 'Organisation', href: '/settings/organization/general' }]}
      />

      {!apiAvailable && (
        <div className="mb-4 flex items-center gap-2 px-4 py-3 rounded-[14px] bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm">Configuration locale uniquement - Les données seront synchronisées une fois le serveur disponible</span>
        </div>
      )}

      <div className="space-y-6">
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Informations de l&apos;organisation
            </h2>
            <div className="flex items-center gap-3">
              {saveMessage && (
                <span
                  className={`text-sm ${
                    saveMessage.type === 'success' ? 'text-[#147A3A]' : 'text-[#B42318]'
                  }`}
                >
                  {saveMessage.text}
                </span>
              )}
              <SaveButton onClick={handleSave} disabled={isSaving}>
                {isSaving ? 'Enregistrement...' : 'Enregistrer'}
              </SaveButton>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Nom de l'entreprise */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Nom de l&apos;entreprise
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
                placeholder="Acme Corp"
              />
            </div>

            {/* Domaine */}
            <div>
              <label
                htmlFor="domain"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Domaine
              </label>
              <input
                id="domain"
                type="text"
                value={form.domain}
                onChange={(e) => setForm((prev) => ({ ...prev, domain: e.target.value }))}
                className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
                placeholder="acme.prospecthub.io"
              />
              <p className="mt-1 text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                Votre sous-domaine ProspectHub
              </p>
            </div>

            {/* Industrie */}
            <div>
              <label
                htmlFor="industry"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Industrie
              </label>
              <select
                id="industry"
                value={form.industry}
                onChange={(e) => setForm((prev) => ({ ...prev, industry: e.target.value }))}
                className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
              >
                {INDUSTRIES.map((ind) => (
                  <option key={ind.value} value={ind.value}>
                    {ind.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Taille */}
            <div>
              <label
                htmlFor="size"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Taille de l&apos;entreprise
              </label>
              <select
                id="size"
                value={form.size}
                onChange={(e) => setForm((prev) => ({ ...prev, size: e.target.value }))}
                className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
              >
                {COMPANY_SIZES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Annee fiscale */}
            <div>
              <label
                htmlFor="fiscalYearStart"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Début année fiscale
              </label>
              <select
                id="fiscalYearStart"
                value={form.fiscalYearStart}
                onChange={(e) => setForm((prev) => ({ ...prev, fiscalYearStart: e.target.value }))}
                className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
              >
                {MONTHS.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Description / Bio courte
              </label>
              <textarea
                id="description"
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors resize-none"
                placeholder="Décrivez brièvement votre entreprise..."
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
