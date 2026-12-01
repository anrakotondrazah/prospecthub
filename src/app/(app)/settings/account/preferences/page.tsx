'use client'

import { useState, useEffect } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import { ThemeSettings } from '../../ThemeSettings'
import { TextSizeSelector, FontPicker } from '@/components/settings'

type Language = 'fr' | 'en'
type HomePage = 'dashboard' | 'leads' | 'tasks'

interface PreferencesForm {
  language: Language
  homePage: HomePage
}

const languageOptions: { value: Language; label: string }[] = [
  { value: 'fr', label: 'Français' },
  { value: 'en', label: 'English' },
]

const homePageOptions: { value: HomePage; label: string }[] = [
  { value: 'dashboard', label: 'Dashboard' },
  { value: 'leads', label: 'Leads' },
  { value: 'tasks', label: 'Tâches' },
]

export default function PreferencesPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [form, setForm] = useState<PreferencesForm>({
    language: 'fr',
    homePage: 'dashboard',
  })

  // Load preferences
  useEffect(() => {
    async function loadPreferences() {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch('/api/settings/preferences')
        if (response.ok) {
          const data = await response.json()
          if (data.success && data.settings) {
            setForm({
              language: data.settings.language || 'fr',
              homePage: data.settings.home_page || 'dashboard',
            })
          }
        } else {
          setError('Erreur lors du chargement des préférences')
        }
      } catch (err) {
        console.error('Failed to load preferences:', err)
        setError('Erreur de connexion')
      } finally {
        setIsLoading(false)
      }
    }
    loadPreferences()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      const response = await fetch('/api/settings/preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: form.language,
          home_page: form.homePage,
        }),
      })

      const data = await response.json()
      if (data.success) {
        setSaveMessage({ type: 'success', text: 'Préférences enregistrées' })
      } else {
        setSaveMessage({ type: 'error', text: data.message || 'Erreur lors de la sauvegarde' })
      }
    } catch (err) {
      console.error('Save error:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de connexion' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div
          className="animate-spin w-8 h-8 border-2 border-[#7C3AED] border-t-transparent rounded-full"
          role="status"
          aria-label="Chargement en cours"
        />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-[#B42318] dark:text-red-400 mb-3">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="h-9 px-4 text-sm font-medium text-[#7C3AED] border border-[#7C3AED] rounded-[10px] hover:bg-[#7C3AED]/10 transition-colors"
        >
          Réessayer
        </button>
      </div>
    )
  }

  return (
    <div>
      <SettingsHeader
        title="Préférences"
        description="Personnalisez votre expérience ProspectHub"
        breadcrumbs={[{ label: 'Compte & Profil', href: '/settings/account/profile' }]}
      />

      <div className="space-y-6">
        {/* Theme */}
        <ThemeSettings />

        {/* Text Size */}
        <TextSizeSelector />

        {/* Font Family */}
        <FontPicker />

        {/* Langue et Page d'accueil */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Paramètres d'affichage
              </h2>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mt-1">
                Langue et page d'accueil par défaut
              </p>
            </div>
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
            <div>
              <label
                htmlFor="language"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Langue
              </label>
              <select
                id="language"
                value={form.language}
                onChange={(e) => setForm((prev) => ({ ...prev, language: e.target.value as Language }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors cursor-pointer"
              >
                {languageOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="homePage"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Page d'accueil
              </label>
              <select
                id="homePage"
                value={form.homePage}
                onChange={(e) => setForm((prev) => ({ ...prev, homePage: e.target.value as HomePage }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors cursor-pointer"
              >
                {homePageOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                Page affichée après connexion
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
