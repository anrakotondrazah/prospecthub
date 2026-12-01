'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'

export default function PaymentPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [autoPayment, setAutoPayment] = useState(true)
  const [showEditCard, setShowEditCard] = useState(false)

  const [billingAddress, setBillingAddress] = useState({
    company: 'Mon Entreprise SAS',
    address: '123 Rue de la Paix',
    city: 'Paris',
    postalCode: '75001',
    country: 'France',
    vatNumber: 'FR12345678901',
  })

  const currentCard = {
    brand: 'Visa',
    last4: '4242',
    expMonth: 12,
    expYear: 28,
  }

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSaving(false)
  }

  return (
    <div>
      <SettingsHeader
        title="Moyens de paiement"
        description="Gerez vos informations de paiement et de facturation"
        breadcrumbs={[{ label: 'Facturation', href: '/settings/billing/subscription' }]}
      />

      <div className="space-y-6">
        {/* Carte actuelle */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Carte de paiement
            </h2>
            <button
              onClick={() => setShowEditCard(true)}
              className="h-9 px-4 text-sm font-medium text-[#0066FF] border border-[#0066FF] rounded-[10px] hover:bg-[#0066FF]/10 transition-colors"
            >
              Modifier la carte
            </button>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#FAFAFA] dark:bg-[#0D1117]">
            <div className="w-12 h-8 bg-gradient-to-br from-[#1A1F71] to-[#1434CB] rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">VISA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                {currentCard.brand} terminant par {currentCard.last4}
              </p>
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                Expire {String(currentCard.expMonth).padStart(2, '0')}/{currentCard.expYear}
              </p>
            </div>
            <span className="inline-flex px-2 py-0.5 text-xs font-medium bg-[#147A3A]/10 text-[#147A3A] dark:text-[#3FB950] rounded-full">
              Par defaut
            </span>
          </div>
        </div>

        {/* Adresse de facturation */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Adresse de facturation
            </h2>
            <SaveButton onClick={handleSave} disabled={isSaving}>
              {isSaving ? 'Enregistrement...' : 'Enregistrer'}
            </SaveButton>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="company" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Raison sociale
              </label>
              <input
                id="company"
                type="text"
                value={billingAddress.company}
                onChange={(e) => setBillingAddress(prev => ({ ...prev, company: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="address" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Adresse
              </label>
              <input
                id="address"
                type="text"
                value={billingAddress.address}
                onChange={(e) => setBillingAddress(prev => ({ ...prev, address: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="city" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Ville
              </label>
              <input
                id="city"
                type="text"
                value={billingAddress.city}
                onChange={(e) => setBillingAddress(prev => ({ ...prev, city: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="postalCode" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Code postal
              </label>
              <input
                id="postalCode"
                type="text"
                value={billingAddress.postalCode}
                onChange={(e) => setBillingAddress(prev => ({ ...prev, postalCode: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="country" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Pays
              </label>
              <select
                id="country"
                value={billingAddress.country}
                onChange={(e) => setBillingAddress(prev => ({ ...prev, country: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              >
                <option value="France">France</option>
                <option value="Belgique">Belgique</option>
                <option value="Suisse">Suisse</option>
                <option value="Luxembourg">Luxembourg</option>
                <option value="Canada">Canada</option>
              </select>
            </div>

            <div>
              <label htmlFor="vatNumber" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                Numero de TVA
              </label>
              <input
                id="vatNumber"
                type="text"
                value={billingAddress.vatNumber}
                onChange={(e) => setBillingAddress(prev => ({ ...prev, vatNumber: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                placeholder="FR12345678901"
              />
            </div>
          </div>
        </div>

        {/* Prelevement auto */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Prelevement automatique
              </h2>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mt-1">
                Renouveler automatiquement l'abonnement a chaque periode de facturation
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={autoPayment}
              onClick={() => setAutoPayment(!autoPayment)}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                autoPayment ? 'bg-[#0066FF]' : 'bg-[#E2E4E6] dark:bg-[#30363D]'
              }`}
            >
              <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                autoPayment ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>
        </div>
      </div>

      {/* Modal modifier carte */}
      {showEditCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-card-modal-title"
        >
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] p-6 max-w-md w-full mx-4">
            <h3 id="edit-card-modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
              Modifier la carte de paiement
            </h3>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-6">
              La modification de carte sera disponible via l'integration Stripe.
            </p>
            <button
              onClick={() => setShowEditCard(false)}
              className="w-full h-10 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
