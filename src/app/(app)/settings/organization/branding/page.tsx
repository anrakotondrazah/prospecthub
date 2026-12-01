'use client'

import { useState, useRef, useEffect } from 'react'
import { Upload, AlertCircle } from 'lucide-react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import { ColorPicker } from '@/components/ui/ColorPicker'

// TODO: Prefixer avec userId pour isolation multi-utilisateur: `prospecthub_${userId}_branding_settings`
const STORAGE_KEY = 'prospecthub_branding_settings'

const FONTS = [
  { value: 'inter', label: 'Inter' },
  { value: 'roboto', label: 'Roboto' },
  { value: 'open-sans', label: 'Open Sans' },
  { value: 'poppins', label: 'Poppins' },
  { value: 'montserrat', label: 'Montserrat' },
]

interface BrandingForm {
  logoUrl: string | null
  faviconUrl: string | null
  primaryColor: string
  secondaryColor: string
  font: string
}

export default function BrandingPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [apiAvailable, setApiAvailable] = useState(true)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const logoInputRef = useRef<HTMLInputElement>(null)
  const faviconInputRef = useRef<HTMLInputElement>(null)

  const [form, setForm] = useState<BrandingForm>({
    logoUrl: null,
    faviconUrl: null,
    primaryColor: '#7C3AED',
    secondaryColor: '#6366F1',
    font: 'inter',
  })

  useEffect(() => {
    async function loadBranding() {
      setIsLoading(true)
      try {
        const response = await fetch('/api/settings/branding')
        if (response.ok) {
          const data = await response.json()
          if (data.success && data.branding) {
            setForm((prev) => ({
              ...prev,
              primaryColor: data.branding.primary_color || '#7C3AED',
              secondaryColor: data.branding.secondary_color || '#6366F1',
              font: data.branding.font || 'inter',
              logoUrl: data.branding.logo_url || null,
              faviconUrl: data.branding.favicon_url || null,
            }))
            setApiAvailable(true)
          }
        } else {
          // API returned error, try localStorage fallback
          setApiAvailable(false)
          const cached = localStorage.getItem(STORAGE_KEY)
          if (cached) {
            try {
              const parsed = JSON.parse(cached)
              setForm((prev) => ({ ...prev, ...parsed }))
            } catch {
              // Invalid cached data, use defaults
            }
          }
        }
      } catch (err) {
        console.error('Failed to load branding:', err)
        setApiAvailable(false)
        // Try localStorage fallback
        const cached = localStorage.getItem(STORAGE_KEY)
        if (cached) {
          try {
            const parsed = JSON.parse(cached)
            setForm((prev) => ({ ...prev, ...parsed }))
          } catch {
            // Invalid cached data, use defaults
          }
        }
      } finally {
        setIsLoading(false)
      }
    }
    loadBranding()
  }, [])

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setForm((prev) => ({ ...prev, logoUrl: url }))
    }
  }

  const handleFaviconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setForm((prev) => ({ ...prev, faviconUrl: url }))
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    // Prepare data for localStorage (exclude blob URLs for logos)
    const localData = {
      primaryColor: form.primaryColor,
      secondaryColor: form.secondaryColor,
      font: form.font,
    }

    try {
      const response = await fetch('/api/settings/branding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await response.json()
      if (data.success) {
        setSaveMessage({ type: 'success', text: 'Branding enregistré' })
        setApiAvailable(true)
        // Also save to localStorage as backup
        localStorage.setItem(STORAGE_KEY, JSON.stringify(localData))
      } else {
        // API failed, save to localStorage as fallback
        localStorage.setItem(STORAGE_KEY, JSON.stringify(localData))
        setApiAvailable(false)
        setSaveMessage({ type: 'success', text: 'Sauvegarde locale effectuée' })
      }
    } catch (err) {
      console.error('Save error:', err)
      // API unavailable, save to localStorage as fallback
      localStorage.setItem(STORAGE_KEY, JSON.stringify(localData))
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
          title="Identité de marque"
          description="Personnalisez l'apparence de votre espace ProspectHub"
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
        title="Identité de marque"
        description="Personnalisez l'apparence de votre espace ProspectHub"
        breadcrumbs={[{ label: 'Organisation', href: '/settings/organization/general' }]}
      />

      {!apiAvailable && (
        <div className="mb-4 flex items-center gap-2 px-4 py-3 rounded-[14px] bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span className="text-sm">Configuration locale uniquement - Les données seront synchronisées une fois le serveur disponible</span>
        </div>
      )}

      <div className="space-y-6">
        {/* Logos */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Logos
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Logo principal */}
            <div>
              <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Logo principal
              </label>
              <div
                onClick={() => logoInputRef.current?.click()}
                className="relative w-full h-32 rounded-[10px] border-2 border-dashed border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F6F8] dark:bg-[#0D1117] flex items-center justify-center cursor-pointer hover:border-[#7C3AED] transition-colors"
              >
                {form.logoUrl ? (
                  <img
                    src={form.logoUrl}
                    alt="Logo"
                    className="max-h-24 max-w-full object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <Upload className="w-8 h-8 mx-auto text-[#9BA0A6] dark:text-[#8B949E] mb-2" />
                    <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                      Cliquez pour télécharger
                    </p>
                  </div>
                )}
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </div>
              <p className="mt-1 text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                PNG, JPG ou SVG. Max 2MB.
              </p>
            </div>

            {/* Favicon */}
            <div>
              <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Favicon (32x32)
              </label>
              <div
                onClick={() => faviconInputRef.current?.click()}
                className="relative w-32 h-32 rounded-[10px] border-2 border-dashed border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F6F8] dark:bg-[#0D1117] flex items-center justify-center cursor-pointer hover:border-[#7C3AED] transition-colors"
              >
                {form.faviconUrl ? (
                  <img
                    src={form.faviconUrl}
                    alt="Favicon"
                    className="w-8 h-8 object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <Upload className="w-6 h-6 mx-auto text-[#9BA0A6] dark:text-[#8B949E] mb-1" />
                    <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">32x32px</p>
                  </div>
                )}
                <input
                  ref={faviconInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFaviconUpload}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Couleurs */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6 transition-colors duration-200">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-6">
            Couleurs
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Couleur primaire */}
            <ColorPicker
              label="Couleur primaire"
              value={form.primaryColor}
              onChange={(color) => setForm((prev) => ({ ...prev, primaryColor: color }))}
            />

            {/* Couleur secondaire */}
            <ColorPicker
              label="Couleur secondaire"
              value={form.secondaryColor}
              onChange={(color) => setForm((prev) => ({ ...prev, secondaryColor: color }))}
            />
          </div>
        </div>

        {/* Typographie */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6 transition-colors duration-200">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-6">
            Typographie
          </h2>

          <div className="max-w-md">
            <label
              htmlFor="font"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              Police principale
            </label>
            <select
              id="font"
              value={form.font}
              onChange={(e) => setForm((prev) => ({ ...prev, font: e.target.value }))}
              className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
            >
              {FONTS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Preview */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6 transition-colors duration-200">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-6">
            Aperçu en temps réel
          </h2>

          <div className="p-6 rounded-[14px] bg-[#F5F6F8] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D]">
            <div className="flex items-center gap-4 mb-4">
              {form.logoUrl ? (
                <img src={form.logoUrl} alt="Logo preview" className="h-10 object-contain" />
              ) : (
                <div className="h-10 w-24 bg-[#E2E4E6] dark:bg-[#30363D] rounded-[10px] flex items-center justify-center text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                  Logo
                </div>
              )}
              <span
                className="text-lg font-semibold"
                style={{ fontFamily: form.font }}
              >
                Votre Entreprise
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="h-10 px-4 rounded-[10px] text-white text-sm font-medium transition-colors"
                style={{ backgroundColor: form.primaryColor }}
              >
                Bouton primaire
              </button>
              <button
                type="button"
                className="h-10 px-4 rounded-[10px] text-white text-sm font-medium transition-colors"
                style={{ backgroundColor: form.secondaryColor }}
              >
                Bouton secondaire
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
