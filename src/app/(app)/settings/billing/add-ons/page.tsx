'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'

interface AddOn {
  id: string
  name: string
  description: string
  price: number
  unit: string
  type: 'users' | 'contacts' | 'credits' | 'storage'
  active: boolean
  currentQuantity?: number
}

export default function AddOnsPage() {
  const [showModifyModal, setShowModifyModal] = useState(false)
  const [selectedAddOn, setSelectedAddOn] = useState<AddOn | null>(null)

  const [addOns] = useState<AddOn[]>([
    {
      id: 'users',
      name: 'Utilisateurs supplementaires',
      description: 'Ajoutez des membres a votre equipe',
      price: 15,
      unit: 'utilisateur/mois',
      type: 'users',
      active: true,
      currentQuantity: 3,
    },
    {
      id: 'contacts-10k',
      name: 'Contacts supplementaires',
      description: 'Pack de 10,000 contacts additionnels',
      price: 25,
      unit: 'pack/mois',
      type: 'contacts',
      active: false,
    },
    {
      id: 'ai-credits',
      name: 'Credits IA',
      description: 'Pack de 5,000 credits IA',
      price: 19,
      unit: 'pack',
      type: 'credits',
      active: true,
      currentQuantity: 1,
    },
    {
      id: 'storage-10gb',
      name: 'Stockage supplementaire',
      description: 'Pack de 10 Go de stockage',
      price: 9,
      unit: 'pack/mois',
      type: 'storage',
      active: false,
    },
  ])

  const activeAddOns = addOns.filter(a => a.active)
  const availableAddOns = addOns.filter(a => !a.active)

  const handleModify = (addOn: AddOn) => {
    setSelectedAddOn(addOn)
    setShowModifyModal(true)
  }

  const handlePurchase = (addOn: AddOn) => {
    setSelectedAddOn(addOn)
    setShowModifyModal(true)
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'users':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        )
      case 'contacts':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        )
      case 'credits':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        )
      case 'storage':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div>
      <SettingsHeader
        title="Extensions et credits"
        description="Ajoutez des fonctionnalites et des ressources a votre abonnement"
        breadcrumbs={[{ label: 'Facturation', href: '/settings/billing/subscription' }]}
      />

      <div className="space-y-6">
        {/* Add-ons actifs */}
        {activeAddOns.length > 0 && (
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
              Extensions actives
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {activeAddOns.map((addOn) => (
                <div
                  key={addOn.id}
                  className="p-4 rounded-[10px] border border-[#0066FF] bg-[#0066FF]/5 dark:bg-[#0066FF]/10"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-[10px] bg-[#0066FF]/10 flex items-center justify-center text-[#0066FF]">
                      {getTypeIcon(addOn.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                          {addOn.name}
                        </h3>
                        <span className="inline-flex px-2 py-0.5 text-xs font-medium bg-[#147A3A]/10 text-[#147A3A] dark:text-[#3FB950] rounded-full">
                          Actif
                        </span>
                      </div>
                      <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-0.5">
                        {addOn.description}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div>
                          <span className="text-lg font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                            {addOn.price} EUR
                          </span>
                          <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                            /{addOn.unit}
                          </span>
                          {addOn.currentQuantity && (
                            <span className="ml-2 text-xs text-[#4E525A] dark:text-[#8B949E]">
                              x {addOn.currentQuantity}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => handleModify(addOn)}
                          className="h-8 px-3 text-xs font-medium text-[#0066FF] border border-[#0066FF] rounded-[10px] hover:bg-[#0066FF]/10 transition-colors"
                        >
                          Modifier
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add-ons disponibles */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Extensions disponibles
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {availableAddOns.map((addOn) => (
              <div
                key={addOn.id}
                className="p-4 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D]"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#E2E4E6] dark:bg-[#30363D] flex items-center justify-center text-[#4E525A] dark:text-[#8B949E]">
                    {getTypeIcon(addOn.type)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {addOn.name}
                    </h3>
                    <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-0.5">
                      {addOn.description}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div>
                        <span className="text-lg font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                          {addOn.price} EUR
                        </span>
                        <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                          /{addOn.unit}
                        </span>
                      </div>
                      <button
                        onClick={() => handlePurchase(addOn)}
                        className="h-8 px-3 text-xs font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors"
                      >
                        Ajouter
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info facturation */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#FAFAFA] dark:bg-[#0D1117] p-6">
          <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
            Information de facturation
          </h3>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Les extensions sont facturees au prorata de votre cycle de facturation actuel.
            Les credits IA sont des achats uniques et n'expirent pas.
            Vous pouvez annuler une extension a tout moment et elle restera active jusqu'a la fin de la periode payee.
          </p>
        </div>
      </div>

      {/* Modal modifier/ajouter */}
      {showModifyModal && selectedAddOn && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="addon-modal-title"
        >
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] p-6 max-w-md w-full mx-4">
            <h3 id="addon-modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
              {selectedAddOn.active ? 'Modifier' : 'Ajouter'} {selectedAddOn.name}
            </h3>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-6">
              La gestion des extensions sera disponible via l'integration Stripe.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowModifyModal(false)}
                className="flex-1 h-10 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#FAFAFA] dark:hover:bg-[#0D1117] transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={() => setShowModifyModal(false)}
                className="flex-1 h-10 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors"
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
