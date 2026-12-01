'use client'

import { useState } from 'react'
import { BarChart3, Code2 } from 'lucide-react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'

interface TrackingForm {
  googleAnalytics: string
  googleAnalyticsEnabled: boolean
  facebookPixel: string
  facebookPixelEnabled: boolean
  linkedinInsight: string
  linkedinInsightEnabled: boolean
  customHeadCode: string
  customHeadCodeEnabled: boolean
}

export default function TrackingPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [form, setForm] = useState<TrackingForm>({
    googleAnalytics: '',
    googleAnalyticsEnabled: false,
    facebookPixel: '',
    facebookPixelEnabled: false,
    linkedinInsight: '',
    linkedinInsightEnabled: false,
    customHeadCode: '',
    customHeadCodeEnabled: false,
  })

  const [gaError, setGaError] = useState<string | null>(null)

  const validateGA = (value: string) => {
    if (!value) {
      setGaError(null)
      return
    }
    // Format: G-XXXXXXXX ou UA-XXXXXXXX-X
    const gaPattern = /^(G-[A-Z0-9]+|UA-\d+-\d+)$/
    if (!gaPattern.test(value)) {
      setGaError('Format invalide. Ex: G-XXXXXXXX ou UA-XXXXXXXX-X')
    } else {
      setGaError(null)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    // Log pour l'instant (API à implémenter)
    console.log('Saving tracking settings:', form)

    try {
      // Simuler une sauvegarde
      await new Promise((resolve) => setTimeout(resolve, 500))
      setSaveMessage({ type: 'success', text: 'Tracking enregistré' })
    } catch (err) {
      console.error('Save error:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de connexion' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  return (
    <>
      <SettingsHeader
        title="Codes de tracking"
        description="Intégrez vos outils d'analytics et de suivi marketing"
        breadcrumbs={[{ label: 'Organisation', href: '/settings/organization/general' }]}
      />

      <div className="space-y-6">
        {/* Google Analytics */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-[10px] bg-orange-100 dark:bg-orange-900/30">
                <BarChart3 className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Google Analytics
                </h2>
                <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                  Suivez le comportement des visiteurs
                </p>
              </div>
            </div>
            <AnimatedCheckbox
              id="ga-toggle"
              checked={form.googleAnalyticsEnabled}
              onChange={(checked) => setForm((prev) => ({ ...prev, googleAnalyticsEnabled: checked }))}
              aria-label="Activer Google Analytics"
            />
          </div>

          <div>
            <label
              htmlFor="googleAnalytics"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              ID de mesure
            </label>
            <input
              id="googleAnalytics"
              type="text"
              value={form.googleAnalytics}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, googleAnalytics: e.target.value }))
                validateGA(e.target.value)
              }}
              disabled={!form.googleAnalyticsEnabled}
              className="w-full max-w-md h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="G-XXXXXXXX"
            />
            {gaError && (
              <p className="mt-1 text-sm text-red-500">{gaError}</p>
            )}
          </div>
        </div>

        {/* Facebook Pixel */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-[10px] bg-blue-100 dark:bg-blue-900/30">
                <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Facebook Pixel
                </h2>
                <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                  Suivez les conversions Facebook Ads
                </p>
              </div>
            </div>
            <AnimatedCheckbox
              id="fb-toggle"
              checked={form.facebookPixelEnabled}
              onChange={(checked) => setForm((prev) => ({ ...prev, facebookPixelEnabled: checked }))}
              aria-label="Activer Facebook Pixel"
            />
          </div>

          <div>
            <label
              htmlFor="facebookPixel"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              Pixel ID
            </label>
            <input
              id="facebookPixel"
              type="text"
              value={form.facebookPixel}
              onChange={(e) => setForm((prev) => ({ ...prev, facebookPixel: e.target.value }))}
              disabled={!form.facebookPixelEnabled}
              className="w-full max-w-md h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="123456789012345"
            />
          </div>
        </div>

        {/* LinkedIn Insight */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-[10px] bg-blue-100 dark:bg-blue-900/30">
                <svg className="w-5 h-5 text-blue-700 dark:text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  LinkedIn Insight Tag
                </h2>
                <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                  Suivez les conversions LinkedIn Ads
                </p>
              </div>
            </div>
            <AnimatedCheckbox
              id="li-toggle"
              checked={form.linkedinInsightEnabled}
              onChange={(checked) => setForm((prev) => ({ ...prev, linkedinInsightEnabled: checked }))}
              aria-label="Activer LinkedIn Insight"
            />
          </div>

          <div>
            <label
              htmlFor="linkedinInsight"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              Partner ID
            </label>
            <input
              id="linkedinInsight"
              type="text"
              value={form.linkedinInsight}
              onChange={(e) => setForm((prev) => ({ ...prev, linkedinInsight: e.target.value }))}
              disabled={!form.linkedinInsightEnabled}
              className="w-full max-w-md h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="123456"
            />
          </div>
        </div>

        {/* Code personnalise */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-[10px] bg-[#F5F6F8] dark:bg-[#0D1117]">
                <Code2 className="w-5 h-5 text-[#9BA0A6] dark:text-[#8B949E]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Code personnalisé (Head)
                </h2>
                <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                  Ajoutez des scripts personnalisés dans le head
                </p>
              </div>
            </div>
            <AnimatedCheckbox
              id="custom-toggle"
              checked={form.customHeadCodeEnabled}
              onChange={(checked) => setForm((prev) => ({ ...prev, customHeadCodeEnabled: checked }))}
              aria-label="Activer code personnalisé"
            />
          </div>

          <div>
            <label
              htmlFor="customHeadCode"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              Code HTML/JavaScript
            </label>
            <textarea
              id="customHeadCode"
              value={form.customHeadCode}
              onChange={(e) => setForm((prev) => ({ ...prev, customHeadCode: e.target.value }))}
              disabled={!form.customHeadCodeEnabled}
              rows={6}
              className="w-full px-3 py-2 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors resize-none disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="<script>&#10;  // Votre code ici&#10;</script>"
            />
            <p className="mt-1 text-sm text-[#9BA0A6] dark:text-[#8B949E]">
              Attention: le code sera exécuté sur toutes les pages
            </p>
          </div>
        </div>

        {/* Bouton Save */}
        <div className="flex items-center justify-end gap-3">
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
    </>
  )
}
