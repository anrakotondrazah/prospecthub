'use client'

import { useState, useEffect, useMemo } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'

type Timezone = 'Europe/Paris' | 'Africa/Nairobi' | 'America/New_York' | 'Asia/Tokyo' | 'UTC'
type DateFormat = 'DD/MM/YYYY' | 'MM/DD/YYYY' | 'YYYY-MM-DD'
type NumberFormat = 'fr' | 'en'
type Currency = 'EUR' | 'USD' | 'GBP' | 'MGA'

interface RegionalForm {
  timezone: Timezone
  dateFormat: DateFormat
  numberFormat: NumberFormat
  currency: Currency
}

const timezoneOptions: { value: Timezone; label: string }[] = [
  { value: 'Europe/Paris', label: 'Europe/Paris (UTC+1)' },
  { value: 'Africa/Nairobi', label: 'Africa/Nairobi (UTC+3)' },
  { value: 'America/New_York', label: 'America/New_York (UTC-5)' },
  { value: 'Asia/Tokyo', label: 'Asia/Tokyo (UTC+9)' },
  { value: 'UTC', label: 'UTC' },
]

const dateFormatOptions: { value: DateFormat; label: string; example: string }[] = [
  { value: 'DD/MM/YYYY', label: 'Jour/Mois/Année', example: '29/11/2026' },
  { value: 'MM/DD/YYYY', label: 'Mois/Jour/Année', example: '11/29/2026' },
  { value: 'YYYY-MM-DD', label: 'ISO (Année-Mois-Jour)', example: '2026-11-29' },
]

const numberFormatOptions: { value: NumberFormat; label: string; example: string }[] = [
  { value: 'fr', label: 'Français', example: '1 234,56' },
  { value: 'en', label: 'Anglais', example: '1,234.56' },
]

const currencyOptions: { value: Currency; label: string; symbol: string }[] = [
  { value: 'EUR', label: 'Euro', symbol: 'EUR' },
  { value: 'USD', label: 'Dollar US', symbol: '$' },
  { value: 'GBP', label: 'Livre Sterling', symbol: 'GBP' },
  { value: 'MGA', label: 'Ariary', symbol: 'MGA' },
]

export default function RegionalPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [form, setForm] = useState<RegionalForm>({
    timezone: 'Europe/Paris',
    dateFormat: 'DD/MM/YYYY',
    numberFormat: 'fr',
    currency: 'EUR',
  })

  // Load regional settings
  useEffect(() => {
    async function loadSettings() {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch('/api/settings/preferences')
        if (response.ok) {
          const data = await response.json()
          if (data.success && data.settings?.regional) {
            setForm({
              timezone: data.settings.regional.timezone || 'Europe/Paris',
              dateFormat: data.settings.regional.date_format || 'DD/MM/YYYY',
              numberFormat: data.settings.regional.number_format || 'fr',
              currency: data.settings.regional.currency || 'EUR',
            })
          } else {
            // Try localStorage fallback
            const localSettings = localStorage.getItem('regional_settings')
            if (localSettings) {
              const parsed = JSON.parse(localSettings)
              setForm({
                timezone: parsed.timezone || 'Europe/Paris',
                dateFormat: parsed.date_format || 'DD/MM/YYYY',
                numberFormat: parsed.number_format || 'fr',
                currency: parsed.currency || 'EUR',
              })
            }
          }
        } else {
          // Try localStorage fallback on error
          const localSettings = localStorage.getItem('regional_settings')
          if (localSettings) {
            const parsed = JSON.parse(localSettings)
            setForm({
              timezone: parsed.timezone || 'Europe/Paris',
              dateFormat: parsed.date_format || 'DD/MM/YYYY',
              numberFormat: parsed.number_format || 'fr',
              currency: parsed.currency || 'EUR',
            })
          }
          // Don't show error if we have local settings
          if (!localSettings) {
            setError('Erreur lors du chargement des paramètres')
          }
        }
      } catch (err) {
        console.error('Failed to load settings:', err)
        setError('Erreur de connexion')
      } finally {
        setIsLoading(false)
      }
    }
    loadSettings()
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    try {
      const response = await fetch('/api/settings/preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          regional: {
            timezone: form.timezone,
            date_format: form.dateFormat,
            number_format: form.numberFormat,
            currency: form.currency,
          },
        }),
      })

      const data = await response.json()
      if (data.success) {
        // Also save to localStorage as fallback
        localStorage.setItem('regional_settings', JSON.stringify({
          timezone: form.timezone,
          date_format: form.dateFormat,
          number_format: form.numberFormat,
          currency: form.currency,
        }))
        setSaveMessage({ type: 'success', text: 'Paramètres enregistrés' })
      } else {
        // API failed, save to localStorage as fallback
        localStorage.setItem('regional_settings', JSON.stringify({
          timezone: form.timezone,
          date_format: form.dateFormat,
          number_format: form.numberFormat,
          currency: form.currency,
        }))
        setSaveMessage({ type: 'success', text: 'Paramètres enregistrés (local uniquement)' })
      }
    } catch (err) {
      console.error('Save error:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de connexion' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  // Preview values based on current settings
  const preview = useMemo(() => {
    const now = new Date()

    // Format date based on selection
    const formatDate = (date: Date, format: DateFormat): string => {
      const day = String(date.getDate()).padStart(2, '0')
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const year = date.getFullYear()

      switch (format) {
        case 'DD/MM/YYYY':
          return `${day}/${month}/${year}`
        case 'MM/DD/YYYY':
          return `${month}/${day}/${year}`
        case 'YYYY-MM-DD':
          return `${year}-${month}-${day}`
        default:
          return `${day}/${month}/${year}`
      }
    }

    // Format number based on selection
    const formatNumber = (num: number, format: NumberFormat): string => {
      if (format === 'fr') {
        return num.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      }
      return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    }

    // Get currency symbol
    const currencySymbol = currencyOptions.find((c) => c.value === form.currency)?.symbol || 'EUR'

    return {
      date: formatDate(now, form.dateFormat),
      number: formatNumber(1234.56, form.numberFormat),
      currency: currencySymbol,
    }
  }, [form])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div
          className="animate-spin w-8 h-8 border-2 border-[#0066FF] border-t-transparent rounded-full"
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
          className="h-9 px-4 text-sm font-medium text-[#0066FF] border border-[#0066FF] rounded-[10px] hover:bg-[#0066FF]/10 transition-colors"
        >
          Réessayer
        </button>
      </div>
    )
  }

  return (
    <div>
      <SettingsHeader
        title="Format régional"
        description="Configurez le fuseau horaire et les formats d'affichage"
        breadcrumbs={[{ label: 'Compte & Profil', href: '/settings/account/profile' }]}
      />

      <div className="space-y-6">
        {/* Preview Card */}
        <div className="bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
          <h3 className="text-sm font-medium text-[#4E525A] dark:text-[#8B949E] mb-3">
            Aperçu en temps réel
          </h3>
          <div className="flex flex-wrap gap-6">
            <div>
              <p className="text-xs text-[#9BA0A6] dark:text-[#6E7681] mb-1">Date</p>
              <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                {preview.date}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9BA0A6] dark:text-[#6E7681] mb-1">Nombre</p>
              <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                {preview.number}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9BA0A6] dark:text-[#6E7681] mb-1">Devise</p>
              <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                {preview.currency}
              </p>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Paramètres régionaux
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
            <div>
              <label
                htmlFor="timezone"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Fuseau horaire
              </label>
              <select
                id="timezone"
                value={form.timezone}
                onChange={(e) => setForm((prev) => ({ ...prev, timezone: e.target.value as Timezone }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors cursor-pointer"
              >
                {timezoneOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="dateFormat"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Format de date
              </label>
              <select
                id="dateFormat"
                value={form.dateFormat}
                onChange={(e) => setForm((prev) => ({ ...prev, dateFormat: e.target.value as DateFormat }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors cursor-pointer"
              >
                {dateFormatOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label} ({option.example})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="numberFormat"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Format des nombres
              </label>
              <select
                id="numberFormat"
                value={form.numberFormat}
                onChange={(e) => setForm((prev) => ({ ...prev, numberFormat: e.target.value as NumberFormat }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors cursor-pointer"
              >
                {numberFormatOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label} ({option.example})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="currency"
                className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
              >
                Devise
              </label>
              <select
                id="currency"
                value={form.currency}
                onChange={(e) => setForm((prev) => ({ ...prev, currency: e.target.value as Currency }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors cursor-pointer"
              >
                {currencyOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label} ({option.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
