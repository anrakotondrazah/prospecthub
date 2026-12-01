'use client'

import { useState, useEffect } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'

interface PlanLimit {
  name: string
  current: number
  max: number
  unit: string
}

interface Plan {
  id: string
  name: string
  price: number
  features: string[]
  current: boolean
}

interface CurrentPlan {
  name: string
  price: number
  renewalDate: string
  billingCycle: string
}

// Default values used when API is not available
const DEFAULT_PLAN: CurrentPlan = {
  name: 'Free',
  price: 0,
  renewalDate: '-',
  billingCycle: 'mensuel',
}

const DEFAULT_LIMITS: PlanLimit[] = [
  { name: 'Utilisateurs', current: 0, max: 5, unit: 'utilisateurs' },
  { name: 'Contacts', current: 0, max: 1000, unit: 'contacts' },
  { name: 'Emails/mois', current: 0, max: 500, unit: 'emails' },
  { name: 'Stockage', current: 0, max: 1, unit: 'Go' },
]

export default function SubscriptionPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [showCancelModal, setShowCancelModal] = useState(false)
  const [currentPlan, setCurrentPlan] = useState<CurrentPlan>(DEFAULT_PLAN)
  const [limits, setLimits] = useState<PlanLimit[]>(DEFAULT_LIMITS)

  useEffect(() => {
    async function loadSubscription() {
      setIsLoading(true)
      try {
        const response = await fetch('/api/settings/billing')
        if (response.ok) {
          const data = await response.json()
          if (data.success) {
            if (data.plan) {
              setCurrentPlan(data.plan)
            }
            if (data.limits) {
              setLimits(data.limits)
            }
          }
        }
      } catch (err) {
        console.error('Failed to load billing:', err)
        // Keep default values on error
      } finally {
        setIsLoading(false)
      }
    }
    loadSubscription()
  }, [])

  const plans: Plan[] = [
    {
      id: 'starter',
      name: 'Starter',
      price: 29,
      features: ['5 utilisateurs', '5,000 contacts', '1,000 emails/mois', '2 Go stockage'],
      current: false,
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 79,
      features: ['15 utilisateurs', '25,000 contacts', '10,000 emails/mois', '10 Go stockage'],
      current: true,
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 199,
      features: ['Utilisateurs illimites', '100,000 contacts', '50,000 emails/mois', '50 Go stockage'],
      current: false,
    },
  ]

  const getProgressColor = (percentage: number) => {
    if (percentage < 50) return 'bg-[#147A3A] dark:bg-[#3FB950]'
    if (percentage < 80) return 'bg-[#B88217] dark:bg-[#D29922]'
    return 'bg-[#B42318] dark:bg-[#F85149]'
  }

  if (isLoading) {
    return (
      <>
        <SettingsHeader
          title="Abonnement"
          description="Gerez votre plan et vos limites d'utilisation"
          breadcrumbs={[{ label: 'Facturation', href: '/settings/billing/subscription' }]}
        />
        <div className="flex items-center justify-center min-h-[400px]">
          <div
            className="animate-spin w-8 h-8 border-2 border-[#0066FF] border-t-transparent rounded-full"
            role="status"
            aria-label="Chargement en cours"
          />
        </div>
      </>
    )
  }

  return (
    <div>
      <SettingsHeader
        title="Abonnement"
        description="Gerez votre plan et vos limites d'utilisation"
        breadcrumbs={[{ label: 'Facturation', href: '/settings/billing/subscription' }]}
      />

      <div className="space-y-6">
        {/* Plan actif */}
        <div className="rounded-[14px] border-2 border-[#0066FF] bg-[#0066FF]/5 dark:bg-[#0066FF]/10 p-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Plan {currentPlan.name}
                </h2>
                <span className="inline-flex px-2 py-0.5 text-xs font-medium bg-[#0066FF] text-white rounded-full">
                  Actif
                </span>
              </div>
              <div className="mt-2">
                <span className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                  {currentPlan.price} EUR
                </span>
                <span className="text-sm text-[#4E525A] dark:text-[#8B949E]"> / mois</span>
              </div>
              <p className="mt-2 text-sm text-[#4E525A] dark:text-[#8B949E]">
                Renouvellement {currentPlan.billingCycle} le {currentPlan.renewalDate}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {}}
                className="h-9 px-4 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] hover:bg-[#0052CC] transition-colors"
              >
                Changer de plan
              </button>
              <button
                onClick={() => setShowCancelModal(true)}
                className="h-9 px-4 text-sm font-medium text-[#B42318] border border-[#B42318] rounded-[10px] hover:bg-[#B42318]/10 transition-colors"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>

        {/* Limites */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Utilisation
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {limits.map((limit) => {
              const percentage = (limit.current / limit.max) * 100
              return (
                <div key={limit.name} className="p-4 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {limit.name}
                    </span>
                    <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                      {typeof limit.current === 'number' && limit.current % 1 !== 0
                        ? limit.current.toFixed(1)
                        : limit.current.toLocaleString('fr-FR')} / {limit.max.toLocaleString('fr-FR')} {limit.unit}
                    </span>
                  </div>
                  <div className="h-2 bg-[#E2E4E6] dark:bg-[#30363D] rounded-full overflow-hidden">
                    <div
                      className={`h-full ${getProgressColor(percentage)} rounded-full transition-all`}
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Comparaison plans */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Comparer les plans
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`p-4 rounded-[10px] border ${
                  plan.current
                    ? 'border-[#0066FF] bg-[#0066FF]/5 dark:bg-[#0066FF]/10'
                    : 'border-[#E2E4E6] dark:border-[#30363D]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                    {plan.name}
                  </h3>
                  {plan.current && (
                    <span className="inline-flex px-1.5 py-0.5 text-[10px] font-medium bg-[#0066FF] text-white rounded">
                      Actuel
                    </span>
                  )}
                </div>
                <div className="mb-3">
                  <span className="text-xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">
                    {plan.price} EUR
                  </span>
                  <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">/mois</span>
                </div>
                <ul className="space-y-1">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="text-xs text-[#4E525A] dark:text-[#8B949E] flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[#0066FF]" />
                      {feature}
                    </li>
                  ))}
                </ul>
                {!plan.current && (
                  <button className="mt-4 w-full h-8 text-xs font-medium text-[#0066FF] border border-[#0066FF] rounded-[10px] hover:bg-[#0066FF]/10 transition-colors">
                    {plan.price < currentPlan.price ? 'Passer a ce plan' : 'Mettre a niveau'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal annulation */}
      {showCancelModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-modal-title"
        >
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] p-6 max-w-md w-full mx-4">
            <h3 id="cancel-modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
              Annuler l'abonnement
            </h3>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-6">
              Etes-vous sur de vouloir annuler votre abonnement? Vous perdrez l'acces a toutes les fonctionnalites Premium a la fin de la periode de facturation actuelle.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 h-10 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#FAFAFA] dark:hover:bg-[#0D1117] transition-colors"
              >
                Garder mon abonnement
              </button>
              <button
                onClick={() => setShowCancelModal(false)}
                className="flex-1 h-10 text-sm font-medium text-white bg-[#B42318] rounded-[10px] hover:bg-[#991B1B] transition-colors"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
