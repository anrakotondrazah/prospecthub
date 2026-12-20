'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useDemo } from './DemoProvider'

type TourStep = {
  id: string
  pose: 'coucou' | 'pointe' | 'celebration'
  title: string
  message: string
  position: 'center' | 'bottom-right' | 'bottom-left'
  delay?: number
  trigger?: string
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    pose: 'coucou',
    title: 'Bienvenue dans ProspectHub!',
    message: 'Je suis Max, ton assistant. Tu es en mode demo - toutes les donnees ici sont fictives. Explore librement: clique partout, teste les filtres, decouvre les fonctionnalites... tu ne peux rien casser!',
    position: 'center',
    delay: 30000,
  },
  {
    id: 'leads-hot',
    pose: 'pointe',
    title: 'Astuce: Leads chauds',
    message: 'Les leads marques "Chaud" ont un score eleve et sont prets a etre contactes. Dans la vraie app, tu peux les filtrer en un clic et lancer des sequences email automatiques.',
    position: 'bottom-right',
    trigger: 'view-hot-leads',
  },
  {
    id: 'success',
    pose: 'celebration',
    title: 'Tu as explore ProspectHub!',
    message: 'Tu as decouvert les principales fonctionnalites. En mode production, tu pourras creer tes leads, automatiser tes sequences et bien plus. Pret a commencer?',
    position: 'center',
  },
]

const MASCOT_POSES = {
  coucou: 'https://res.cloudinary.com/kd5ujryr/image/upload/f_auto,q_auto,w_150/v1796484479/Max_a_voici_une_photo___j_12_qffpu2.webp',
  pointe: 'https://res.cloudinary.com/kd5ujryr/image/upload/f_auto,q_auto,w_150/v1796484479/Max_a_voici_une_photo___j_12_qffpu2.webp',
  celebration: 'https://res.cloudinary.com/kd5ujryr/image/upload/f_auto,q_auto,w_150/v1796484479/Max_a_voici_une_photo___j_12_qffpu2.webp',
}

export function ProductTour() {
  const router = useRouter()
  const { data, setTourStep, completeTour } = useDemo()
  const [currentStep, setCurrentStep] = useState<TourStep | null>(null)
  const [isMinimized, setIsMinimized] = useState(false)
  const [hasShownWelcome, setHasShownWelcome] = useState(false)

  const showStep = useCallback((step: TourStep) => {
    setCurrentStep(step)
    setIsMinimized(false)
  }, [])

  const hideStep = useCallback(() => {
    setCurrentStep(null)
  }, [])

  const nextStep = useCallback(() => {
    if (!currentStep) return
    const currentIndex = TOUR_STEPS.findIndex(s => s.id === currentStep.id)
    if (currentIndex < TOUR_STEPS.length - 1) {
      const next = TOUR_STEPS[currentIndex + 1]
      if (!next.trigger) {
        showStep(next)
        setTourStep(currentIndex + 1)
      } else {
        hideStep()
      }
    } else {
      completeTour()
      hideStep()
    }
  }, [currentStep, showStep, hideStep, setTourStep, completeTour])

  useEffect(() => {
    if (data.tourCompleted || hasShownWelcome) return

    const welcomeStep = TOUR_STEPS.find(s => s.id === 'welcome')
    if (welcomeStep && welcomeStep.delay) {
      const timer = setTimeout(() => {
        showStep(welcomeStep)
        setHasShownWelcome(true)
      }, welcomeStep.delay)
      return () => clearTimeout(timer)
    }
  }, [data.tourCompleted, hasShownWelcome, showStep])

  useEffect(() => {
    const handleTourTrigger = (event: CustomEvent<{ trigger: string }>) => {
      if (data.tourCompleted) return
      const step = TOUR_STEPS.find(s => s.trigger === event.detail.trigger)
      if (step) {
        setHasShownWelcome(true)
        showStep(step)
      }
    }

    window.addEventListener('demo-tour-trigger', handleTourTrigger as EventListener)
    return () => window.removeEventListener('demo-tour-trigger', handleTourTrigger as EventListener)
  }, [data.tourCompleted, showStep])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && currentStep) {
        const otherModals = document.querySelectorAll('[role="dialog"][aria-modal="true"]')
        const hasOtherModal = Array.from(otherModals).some(el => !el.closest('[data-tour-dialog]'))
        if (!hasOtherModal) {
          setIsMinimized(true)
        }
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [currentStep])

  if (!currentStep) {
    return (
      <button
        onClick={() => {
          const welcomeStep = TOUR_STEPS.find(s => s.id === 'welcome')
          if (welcomeStep) showStep(welcomeStep)
        }}
        className="fixed bottom-4 right-4 z-40 w-14 h-14 rounded-full bg-[#7C3AED] shadow-lg hover:bg-[#6D28D9] transition-all hover:scale-105 flex items-center justify-center"
        aria-label="Ouvrir l'aide"
        title="Besoin d'aide?"
      >
        <Image
          src={MASCOT_POSES.coucou}
          alt="Max"
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
      </button>
    )
  }

  if (isMinimized) {
    return (
      <button
        onClick={() => setIsMinimized(false)}
        className="fixed bottom-4 right-4 z-40 w-14 h-14 rounded-full bg-[#7C3AED] shadow-lg hover:bg-[#6D28D9] transition-all hover:scale-105 flex items-center justify-center animate-bounce motion-reduce:animate-none"
        aria-label="Afficher Max"
      >
        <Image
          src={MASCOT_POSES[currentStep.pose]}
          alt="Max"
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
      </button>
    )
  }

  const positionClasses = {
    center: 'fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm',
    'bottom-right': 'fixed bottom-4 right-4',
    'bottom-left': 'fixed bottom-4 left-4',
  }

  return (
    <div
      className={`z-50 ${positionClasses[currentStep.position]}`}
      data-tour-dialog
      role="dialog"
      aria-modal={currentStep.position === 'center'}
      aria-labelledby="tour-title"
    >
      <div className={`bg-white dark:bg-[#161B22] rounded-[14px] shadow-xl border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden ${currentStep.position === 'center' ? 'max-w-md w-full mx-4' : 'w-80'}`}>
        <div className="flex items-start gap-4 p-4">
          <div className="flex-shrink-0">
            <Image
              src={MASCOT_POSES[currentStep.pose]}
              alt="Max"
              width={64}
              height={64}
              className="rounded-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <h3 id="tour-title" className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                {currentStep.title}
              </h3>
              <button
                onClick={() => setIsMinimized(true)}
                className="p-1 rounded hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] text-[#9BA0A6]"
                aria-label="Reduire"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
              {currentStep.message}
            </p>
          </div>
        </div>

        <div className="flex gap-2 p-4 pt-0">
          {currentStep.id === 'success' ? (
            <>
              <button
                onClick={() => {
                  completeTour()
                  hideStep()
                  router.push('/auth/register')
                }}
                className="flex-1 px-3 py-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-medium rounded-[10px] transition-colors"
              >
                Creer mon compte
              </button>
              <button
                onClick={() => {
                  completeTour()
                  hideStep()
                }}
                className="px-3 py-2 text-sm text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
              >
                Continuer
              </button>
            </>
          ) : (
            <>
              <button
                onClick={nextStep}
                className="flex-1 px-3 py-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-medium rounded-[10px] transition-colors"
              >
                {currentStep.id === 'welcome' ? 'Commencer la visite' : 'Suivant'}
              </button>
              <button
                onClick={() => {
                  completeTour()
                  hideStep()
                }}
                className="px-3 py-2 text-sm text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
              >
                {currentStep.id === 'welcome' ? 'Explorer seul' : 'Passer'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export function triggerTourStep(trigger: string) {
  window.dispatchEvent(new CustomEvent('demo-tour-trigger', { detail: { trigger } }))
}
