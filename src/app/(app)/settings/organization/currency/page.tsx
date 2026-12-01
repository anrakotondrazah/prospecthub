'use client'

import { useState } from 'react'
import { Coins, RefreshCw } from 'lucide-react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'

const CURRENCIES = [
  { code: 'EUR', name: 'Euro', symbol: 'E' },
  { code: 'USD', name: 'Dollar US', symbol: '$' },
  { code: 'GBP', name: 'Livre Sterling', symbol: 'P' },
  { code: 'CHF', name: 'Franc Suisse', symbol: 'Fr' },
  { code: 'MAD', name: 'Dirham Marocain', symbol: 'DH' },
  { code: 'MGA', name: 'Ariary Malgache', symbol: 'Ar' },
]

const DISPLAY_FORMATS = [
  { value: 'symbol-after', label: '1 234,56 EUR' },
  { value: 'symbol-before', label: 'EUR 1,234.56' },
  { value: 'code-after', label: '1 234,56 E' },
  { value: 'code-before', label: 'E 1,234.56' },
]

// Taux de change demo (EUR comme base)
const EXCHANGE_RATES: Record<string, number> = {
  EUR: 1,
  USD: 1.08,
  GBP: 0.86,
  CHF: 0.94,
  MAD: 10.85,
  MGA: 4850,
}

interface CurrencyForm {
  primaryCurrency: string
  secondaryCurrencies: string[]
  displayFormat: string
}

export default function CurrencyPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [form, setForm] = useState<CurrencyForm>({
    primaryCurrency: 'EUR',
    secondaryCurrencies: ['USD'],
    displayFormat: 'symbol-after',
  })

  const toggleSecondaryCurrency = (code: string) => {
    if (code === form.primaryCurrency) return
    setForm((prev) => ({
      ...prev,
      secondaryCurrencies: prev.secondaryCurrencies.includes(code)
        ? prev.secondaryCurrencies.filter((c) => c !== code)
        : [...prev.secondaryCurrencies, code],
    }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    // Log pour l'instant (API à implémenter)
    console.log('Saving currency settings:', form)

    try {
      // Simuler une sauvegarde
      await new Promise((resolve) => setTimeout(resolve, 500))
      setSaveMessage({ type: 'success', text: 'Devises enregistrées' })
    } catch (err) {
      console.error('Save error:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de connexion' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  const formatAmount = (amount: number): string => {
    const currency = CURRENCIES.find((c) => c.code === form.primaryCurrency)
    if (!currency) return amount.toString()

    switch (form.displayFormat) {
      case 'symbol-after':
        return `${amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} ${currency.code}`
      case 'symbol-before':
        return `${currency.code} ${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
      case 'code-after':
        return `${amount.toLocaleString('fr-FR', { minimumFractionDigits: 2 })} ${currency.symbol}`
      case 'code-before':
        return `${currency.symbol} ${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
      default:
        return amount.toString()
    }
  }

  return (
    <>
      <SettingsHeader
        title="Devises"
        description="Configurez les devises pour votre organisation"
        breadcrumbs={[{ label: 'Organisation', href: '/settings/organization/general' }]}
      />

      <div className="space-y-6">
        {/* Devise principale */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Devise principale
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

          <div className="max-w-md">
            <label
              htmlFor="primaryCurrency"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              Devise par défaut
            </label>
            <select
              id="primaryCurrency"
              value={form.primaryCurrency}
              onChange={(e) => {
                const newPrimary = e.target.value
                setForm((prev) => ({
                  ...prev,
                  primaryCurrency: newPrimary,
                  secondaryCurrencies: prev.secondaryCurrencies.filter((c) => c !== newPrimary),
                }))
              }}
              className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} - {c.name}
                </option>
              ))}
            </select>
            <p className="mt-1 text-sm text-[#9BA0A6] dark:text-[#8B949E]">
              Devise utilisée par défaut pour les devis et factures
            </p>
          </div>
        </div>

        {/* Devises secondaires */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-6">
            Devises secondaires
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CURRENCIES.filter((c) => c.code !== form.primaryCurrency).map((currency) => (
              <div
                key={currency.code}
                className="flex items-center gap-3 p-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F6F8] dark:bg-[#0D1117]"
              >
                <AnimatedCheckbox
                  id={`currency-${currency.code}`}
                  checked={form.secondaryCurrencies.includes(currency.code)}
                  onChange={() => toggleSecondaryCurrency(currency.code)}
                  aria-label={`Activer ${currency.name}`}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <Coins className="w-4 h-4 text-[#9BA0A6]" />
                    <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {currency.code}
                    </span>
                  </div>
                  <span className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                    {currency.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Taux de change */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-[#9BA0A6]" />
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Taux de change (informatif)
              </h2>
            </div>
            <span className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
              Mis à jour automatiquement
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                  <th className="text-left py-2 px-3 text-sm font-medium text-[#9BA0A6] dark:text-[#8B949E]">
                    Devise
                  </th>
                  <th className="text-right py-2 px-3 text-sm font-medium text-[#9BA0A6] dark:text-[#8B949E]">
                    1 {form.primaryCurrency} =
                  </th>
                </tr>
              </thead>
              <tbody>
                {form.secondaryCurrencies.map((code) => {
                  const primaryRate = EXCHANGE_RATES[form.primaryCurrency] || 1
                  const targetRate = EXCHANGE_RATES[code] || 1
                  const rate = targetRate / primaryRate

                  return (
                    <tr
                      key={code}
                      className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-b-0"
                    >
                      <td className="py-2 px-3 text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                        {code} - {CURRENCIES.find((c) => c.code === code)?.name}
                      </td>
                      <td className="py-2 px-3 text-sm text-right font-mono text-[#0D0F14] dark:text-[#E6EDF3]">
                        {rate.toFixed(4)} {code}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {form.secondaryCurrencies.length === 0 && (
            <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E] text-center py-4">
              Sélectionnez des devises secondaires pour voir les taux
            </p>
          )}
        </div>

        {/* Format d'affichage */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-6">
            Format d&apos;affichage
          </h2>

          <div className="max-w-md">
            <label
              htmlFor="displayFormat"
              className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2"
            >
              Format des montants
            </label>
            <select
              id="displayFormat"
              value={form.displayFormat}
              onChange={(e) => setForm((prev) => ({ ...prev, displayFormat: e.target.value }))}
              className="w-full h-10 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent transition-colors"
            >
              {DISPLAY_FORMATS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>

            <div className="mt-4 p-4 rounded-[10px] bg-[#F5F6F8] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D]">
              <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E] mb-2">Apercu:</p>
              <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                {formatAmount(1234.56)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
