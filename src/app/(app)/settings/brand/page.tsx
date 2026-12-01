'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'

interface BrandSettings {
  logo_url: string | null
  primary_color: string
  secondary_color: string
  accent_color: string
  font_family: string
}

const DEFAULT_COLORS = {
  primary: '#7C3AED',
  secondary: '#17191F',
  accent: '#16A34A',
}

const FONT_OPTIONS = [
  { value: 'Inter', label: 'Inter (Par défaut)' },
  { value: 'Roboto', label: 'Roboto' },
  { value: 'Open Sans', label: 'Open Sans' },
  { value: 'Lato', label: 'Lato' },
  { value: 'Poppins', label: 'Poppins' },
]

const GOOGLE_FONTS_URL = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Roboto:wght@400;500;700&family=Open+Sans:wght@400;600;700&family=Lato:wght@400;700&family=Poppins:wght@400;500;600;700&display=swap'

function isValidHexColor(color: string): boolean {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color)
}

export default function BrandSettingsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [isUploadingLogo, setIsUploadingLogo] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const [organizationId, setOrganizationId] = useState<number | null>(null)
  const [hasLogo, setHasLogo] = useState(false)

  const [brandSettings, setBrandSettings] = useState<BrandSettings>({
    logo_url: null,
    primary_color: DEFAULT_COLORS.primary,
    secondary_color: DEFAULT_COLORS.secondary,
    accent_color: DEFAULT_COLORS.accent,
    font_family: 'Inter',
  })

  const logoInputRef = useRef<HTMLInputElement>(null)

  const loadBrandSettings = async () => {
    setIsLoading(true)
    setLoadError(null)
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        setLoadError('Non authentifié')
        return
      }

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('organization_id')
        .eq('id', user.id)
        .single()

      if (profileError || !profile?.organization_id) {
        setLoadError('Organisation non trouvée')
        return
      }
      setOrganizationId(profile.organization_id)

      const { data: org, error: orgError } = await supabase
        .from('organizations')
        .select('logo_url, settings')
        .eq('id', profile.organization_id)
        .single()

      if (orgError) {
        setLoadError('Erreur lors du chargement des paramètres')
        return
      }

      if (org) {
        const settings = org.settings as Record<string, unknown> || {}

        // Track whether a logo exists (separate from resolved display URL)
        setHasLogo(!!org.logo_url)

        // Resolve storage: references to signed URLs for display
        let resolvedLogoUrl = org.logo_url || null
        if (resolvedLogoUrl && resolvedLogoUrl.startsWith('storage:')) {
          try {
            const [, bucket, ...pathParts] = resolvedLogoUrl.split(/[:/]/)
            const path = pathParts.join('/')
            const { data: signedData, error: signError } = await supabase.storage
              .from(bucket)
              .createSignedUrl(path, 60 * 60) // 1 hour
            if (!signError && signedData?.signedUrl) {
              resolvedLogoUrl = signedData.signedUrl
            } else {
              console.warn('Could not resolve logo URL:', signError)
              resolvedLogoUrl = null // Show placeholder on sign failure
            }
          } catch (e) {
            console.warn('Error resolving logo URL:', e)
            resolvedLogoUrl = null
          }
        }

        setBrandSettings({
          logo_url: resolvedLogoUrl,
          primary_color: (settings.brand_primary_color as string) || DEFAULT_COLORS.primary,
          secondary_color: (settings.brand_secondary_color as string) || DEFAULT_COLORS.secondary,
          accent_color: (settings.brand_accent_color as string) || DEFAULT_COLORS.accent,
          font_family: (settings.brand_font_family as string) || 'Inter',
        })
      }
    } catch (error) {
      console.error('Error loading brand settings:', error)
      setLoadError('Erreur inattendue lors du chargement')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Initial data fetch on mount is intentional
    loadBrandSettings()
  }, [])

  // Load Google Fonts for preview
  useEffect(() => {
    const linkId = 'brand-google-fonts'
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link')
      link.id = linkId
      link.rel = 'stylesheet'
      link.href = GOOGLE_FONTS_URL
      document.head.appendChild(link)
    }
  }, [])

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !organizationId) return

    if (!file.type.startsWith('image/')) {
      setMessage({ type: 'error', text: 'Seules les images sont acceptees' })
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setMessage({ type: 'error', text: 'Image trop volumineuse (max 2 Mo)' })
      return
    }

    setIsUploadingLogo(true)
    setMessage(null)

    try {
      const supabase = createClient()

      const fileExt = file.name.split('.').pop()
      const fileName = `${organizationId}/logo_${Date.now()}.${fileExt}`

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('documents')
        .upload(fileName, file, { cacheControl: '3600', upsert: true })

      if (uploadError) throw uploadError

      // Get public URL and verify it's accessible (bucket must be public)
      const { data: { publicUrl } } = supabase.storage
        .from('documents')
        .getPublicUrl(uploadData.path)

      // Verify the URL is accessible (bucket is public)
      const verifyResponse = await fetch(publicUrl, { method: 'HEAD' })

      let logoValue: string
      if (verifyResponse.ok) {
        // Bucket is public - store the public URL directly
        logoValue = publicUrl
      } else {
        // Bucket is private - store the path as a reference
        // Format: storage:documents/<path> - will be resolved to signed URL when displayed
        logoValue = `storage:documents/${uploadData.path}`
      }

      const { error: updateError } = await supabase
        .from('organizations')
        .update({ logo_url: logoValue })
        .eq('id', organizationId)

      if (updateError) throw updateError

      // For display, resolve storage reference to signed URL
      let displayUrl = logoValue
      if (logoValue.startsWith('storage:')) {
        const [, bucket, ...pathParts] = logoValue.split(/[:/]/)
        const path = pathParts.join('/')
        const { data: signedData, error: signError } = await supabase.storage
          .from(bucket)
          .createSignedUrl(path, 60 * 60) // 1 hour for display

        if (signError || !signedData?.signedUrl) {
          // Logo saved but preview generation failed
          console.warn('Could not generate preview URL:', signError)
          setBrandSettings(prev => ({ ...prev, logo_url: '' })) // Show placeholder
          setHasLogo(true) // Logo exists even if preview failed
          setMessage({ type: 'success', text: 'Logo sauvegarde (apercu indisponible)' })
          return
        }
        displayUrl = signedData.signedUrl
      }

      setBrandSettings(prev => ({ ...prev, logo_url: displayUrl }))
      setHasLogo(true)
      setMessage({ type: 'success', text: 'Logo mis a jour' })
    } catch (error) {
      console.error('Logo upload error:', error)
      setMessage({ type: 'error', text: 'Erreur lors du telechargement' })
    } finally {
      setIsUploadingLogo(false)
      if (logoInputRef.current) logoInputRef.current.value = ''
    }
  }

  const handleRemoveLogo = async () => {
    if (!organizationId) return

    setIsUploadingLogo(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('organizations')
        .update({ logo_url: null })
        .eq('id', organizationId)

      if (error) throw error

      setBrandSettings(prev => ({ ...prev, logo_url: null }))
      setHasLogo(false)
      setMessage({ type: 'success', text: 'Logo supprime' })
    } catch (error) {
      console.error('Remove logo error:', error)
      setMessage({ type: 'error', text: 'Erreur lors de la suppression' })
    } finally {
      setIsUploadingLogo(false)
    }
  }

  const handleSaveColors = async () => {
    if (!organizationId) return

    // Validate hex colors before saving
    const colorFields = [
      { name: 'Couleur principale', value: brandSettings.primary_color },
      { name: 'Couleur secondaire', value: brandSettings.secondary_color },
      { name: 'Couleur accent', value: brandSettings.accent_color },
    ]

    const invalidColor = colorFields.find(f => !isValidHexColor(f.value))
    if (invalidColor) {
      setMessage({ type: 'error', text: `${invalidColor.name} invalide. Format attendu: #RRGGBB` })
      return
    }

    setIsSaving(true)
    setMessage(null)

    try {
      const supabase = createClient()

      const { data: org, error: readError } = await supabase
        .from('organizations')
        .select('settings')
        .eq('id', organizationId)
        .single()

      if (readError) {
        console.error('Error reading settings:', readError)
        setMessage({ type: 'error', text: 'Erreur de lecture des parametres' })
        setIsSaving(false)
        return
      }

      const currentSettings = (org?.settings as Record<string, unknown>) || {}

      const { error } = await supabase
        .from('organizations')
        .update({
          settings: {
            ...currentSettings,
            brand_primary_color: brandSettings.primary_color,
            brand_secondary_color: brandSettings.secondary_color,
            brand_accent_color: brandSettings.accent_color,
            brand_font_family: brandSettings.font_family,
          },
        })
        .eq('id', organizationId)

      if (error) throw error

      setMessage({ type: 'success', text: 'Paramètres sauvegardés' })
    } catch (error) {
      console.error('Save error:', error)
      setMessage({ type: 'error', text: 'Erreur lors de la sauvegarde' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setMessage(null), 3000)
    }
  }

  const resetToDefaults = () => {
    setBrandSettings(prev => ({
      ...prev,
      primary_color: DEFAULT_COLORS.primary,
      secondary_color: DEFAULT_COLORS.secondary,
      accent_color: DEFAULT_COLORS.accent,
      font_family: 'Inter',
    }))
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div
          className="animate-spin w-8 h-8 border-2 border-[#7C3AED] border-t-transparent rounded-full"
          role="status"
          aria-label="Chargement en cours"
        />
      </div>
    )
  }

  if (loadError) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <div className="w-16 h-16 rounded-full bg-[#FDE8E5] dark:bg-[#B42318]/20 flex items-center justify-center">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#B42318" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <p className="text-sm text-[#B42318] dark:text-[#F87171]">{loadError}</p>
        <button
          onClick={loadBrandSettings}
          className="px-4 py-2 rounded-[10px] bg-[#7C3AED] text-white text-sm font-medium hover:bg-[#6D28D9] transition-colors"
        >
          Réessayer
        </button>
      </div>
    )
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-[#4E525A] dark:text-[#8B949E] mb-2">
          <Link href="/settings" className="hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors">
            Paramètres
          </Link>
          <span>/</span>
          <span className="text-[#0D0F14] dark:text-[#E6EDF3]">Identite de marque</span>
        </div>
        <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
          Identite de marque
        </h1>
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          Personnalisez l&apos;apparence de votre espace
        </p>
      </div>

      {/* Message */}
      {message && (
        <div className={`mb-6 p-4 rounded-[14px] flex items-center gap-3 ${
          message.type === 'success'
            ? 'bg-[#E8F5E9] dark:bg-[#147A3A]/20 text-[#147A3A] dark:text-[#4ADE80]'
            : 'bg-[#FDE8E5] dark:bg-[#B42318]/20 text-[#B42318] dark:text-[#F87171]'
        }`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {message.type === 'success' ? (
              <polyline points="20 6 9 17 4 12" />
            ) : (
              <>
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </>
            )}
          </svg>
          <span className="text-sm">{message.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Logo */}
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Logo</h2>
            <div className="flex items-center gap-6">
              <div className="relative">
                {brandSettings.logo_url ? (
                  <img
                    src={brandSettings.logo_url}
                    alt="Logo"
                    className="w-24 h-24 rounded-[14px] object-contain border border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F7F9] dark:bg-[#0D1117]"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-[14px] border-2 border-dashed border-[#E2E4E6] dark:border-[#30363D] flex items-center justify-center bg-[#F5F7F9] dark:bg-[#0D1117]">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9BA0A6" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <div className="flex items-center gap-2 mb-2">
                  <button
                    onClick={() => logoInputRef.current?.click()}
                    disabled={isUploadingLogo}
                    className="px-4 py-2 text-sm font-medium text-[#7C3AED] border border-[#7C3AED] rounded-[10px] hover:bg-[#7C3AED]/5 transition-colors disabled:opacity-50"
                  >
                    {isUploadingLogo ? 'Telechargement...' : 'Changer le logo'}
                  </button>
                  {hasLogo && (
                    <button
                      onClick={handleRemoveLogo}
                      disabled={isUploadingLogo}
                      className="px-4 py-2 text-sm font-medium text-[#B42318] hover:bg-[#FDE8E5] rounded-[10px] transition-colors disabled:opacity-50"
                    >
                      Supprimer
                    </button>
                  )}
                </div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                  PNG, JPG ou SVG. Recommande: 200x200px
                </p>
              </div>
            </div>
          </div>

          {/* Colors */}
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">Couleurs</h2>
              <button
                onClick={resetToDefaults}
                className="text-xs text-[#4E525A] dark:text-[#8B949E] hover:text-[#7C3AED] transition-colors"
              >
                Reinitialiser
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="primary-color-hex" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Couleur principale
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="primary-color-picker"
                    type="color"
                    value={brandSettings.primary_color}
                    onChange={(e) => setBrandSettings(prev => ({ ...prev, primary_color: e.target.value }))}
                    className="w-10 h-10 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] cursor-pointer"
                    aria-label="Couleur principale"
                  />
                  <input
                    id="primary-color-hex"
                    type="text"
                    value={brandSettings.primary_color}
                    onChange={(e) => setBrandSettings(prev => ({ ...prev, primary_color: e.target.value }))}
                    className="flex-1 h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] uppercase"
                    maxLength={7}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="secondary-color-hex" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Couleur secondaire
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="secondary-color-picker"
                    type="color"
                    value={brandSettings.secondary_color}
                    onChange={(e) => setBrandSettings(prev => ({ ...prev, secondary_color: e.target.value }))}
                    className="w-10 h-10 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] cursor-pointer"
                    aria-label="Couleur secondaire"
                  />
                  <input
                    id="secondary-color-hex"
                    type="text"
                    value={brandSettings.secondary_color}
                    onChange={(e) => setBrandSettings(prev => ({ ...prev, secondary_color: e.target.value }))}
                    className="flex-1 h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] uppercase"
                    maxLength={7}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="accent-color-hex" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Couleur d&apos;accent
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="accent-color-picker"
                    type="color"
                    value={brandSettings.accent_color}
                    onChange={(e) => setBrandSettings(prev => ({ ...prev, accent_color: e.target.value }))}
                    className="w-10 h-10 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] cursor-pointer"
                    aria-label="Couleur d'accent"
                  />
                  <input
                    id="accent-color-hex"
                    type="text"
                    value={brandSettings.accent_color}
                    onChange={(e) => setBrandSettings(prev => ({ ...prev, accent_color: e.target.value }))}
                    className="flex-1 h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] uppercase"
                    maxLength={7}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Typography */}
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Typographie</h2>
            <div>
              <label htmlFor="font-family-select" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Police de caracteres
              </label>
              <select
                id="font-family-select"
                value={brandSettings.font_family}
                onChange={(e) => setBrandSettings(prev => ({ ...prev, font_family: e.target.value }))}
                className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3]"
              >
                {FONT_OPTIONS.map(font => (
                  <option key={font.value} value={font.value}>{font.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleSaveColors}
              disabled={isSaving}
              className="px-6 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors disabled:opacity-50"
            >
              {isSaving ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </button>
          </div>
        </div>

        {/* Preview Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Aperçu</h2>
            <div
              className="p-4 rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D]"
              style={{ fontFamily: brandSettings.font_family }}
            >
              <div className="flex items-center gap-3 mb-4">
                {brandSettings.logo_url ? (
                  <img src={brandSettings.logo_url} alt="Logo" className="w-8 h-8 rounded object-contain" />
                ) : (
                  <div
                    className="w-8 h-8 rounded flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: brandSettings.primary_color }}
                  >
                    P
                  </div>
                )}
                <span className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">ProspectHub</span>
              </div>
              <div className="space-y-2">
                <button
                  className="w-full px-4 py-2 text-sm font-medium text-white rounded-[10px] transition-colors"
                  style={{ backgroundColor: brandSettings.primary_color }}
                >
                  Bouton principal
                </button>
                <button
                  className="w-full px-4 py-2 text-sm font-medium text-white rounded-[10px] transition-colors"
                  style={{ backgroundColor: brandSettings.secondary_color }}
                >
                  Bouton secondaire
                </button>
                <div
                  className="px-3 py-1 text-xs font-medium text-white rounded-full inline-block"
                  style={{ backgroundColor: brandSettings.accent_color }}
                >
                  Badge accent
                </div>
              </div>
            </div>
          </div>

          {/* Brand Voice (Placeholder) */}
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Voix de marque</h2>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
              Generez automatiquement le ton de vos communications
            </p>
            <button
              className="w-full px-4 py-2 text-sm font-medium text-[#9BA0A6] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] cursor-not-allowed"
              disabled
              title="Bientot disponible"
            >
              Generer avec l&apos;IA
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
