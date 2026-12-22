'use client'

import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react'

export type DemoLead = {
  id: number
  first_name: string
  last_name: string
  email: string
  company: string
  status: 'new' | 'contacted' | 'qualified' | 'nurturing'
  score: number
  is_hot: boolean
  source: string
}

export type DemoDeal = {
  id: number
  name: string
  value: number
  stage: 'discovery' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost'
  lead_id: number
}

export type DemoTask = {
  id: number
  title: string
  due_date: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'todo' | 'in_progress' | 'done'
  lead_id: number | null
}

type DemoData = {
  readonly leads: readonly DemoLead[]
  readonly deals: readonly DemoDeal[]
  readonly tasks: readonly DemoTask[]
  readonly tourCompleted: boolean
  readonly tourStep: number
}

// Mutable version for internal hydration from localStorage
type MutableDemoData = {
  -readonly [K in keyof DemoData]: DemoData[K] extends readonly (infer U)[] ? U[] : DemoData[K]
}

export type DemoAction =
  | 'create_automation'
  | 'edit_automation'
  | 'unlock_lead'
  | 'upload'
  | 'view_document'
  | 'create_form'
  | 'edit_form'
  | 'create_article'
  | 'view_article'
  | 'export'
  | 'create_list'
  | 'view_list'
  | 'view_meeting'
  | 'create'
  | 'edit'
  | 'create_ticket'
  | 'view_ticket'
  | 'create_workflow'
  | 'edit_workflow'
  | 'create_account'
  | 'demo_tour'
  | 'search'

const DEMO_INITIAL_DATA: DemoData = {
  leads: [
    { id: 1, first_name: 'Marie', last_name: 'Dupont', email: 'marie.dupont@techcorp.fr', company: 'TechCorp SAS', status: 'qualified', score: 9, is_hot: true, source: 'LinkedIn' },
    { id: 2, first_name: 'Pierre', last_name: 'Martin', email: 'p.martin@conseilpro.com', company: 'ConseilPro', status: 'new', score: 7, is_hot: false, source: 'Site web' },
    { id: 3, first_name: 'Sophie', last_name: 'Bernard', email: 'sophie.b@agencedigitale.fr', company: 'AgenceDigitale', status: 'contacted', score: 8, is_hot: true, source: 'Referral' },
    { id: 4, first_name: 'Jean', last_name: 'Leroy', email: 'j.leroy@innovcorp.com', company: 'InnovCorp', status: 'new', score: 5, is_hot: false, source: 'Google Ads' },
    { id: 5, first_name: 'Claire', last_name: 'Moreau', email: 'claire.moreau@startuplab.io', company: 'StartupLab', status: 'qualified', score: 9, is_hot: true, source: 'Salon' },
    { id: 6, first_name: 'Thomas', last_name: 'Garcia', email: 't.garcia@buildtech.fr', company: 'BuildTech', status: 'nurturing', score: 6, is_hot: false, source: 'Site web' },
    { id: 7, first_name: 'Emma', last_name: 'Petit', email: 'emma.petit@dataflow.com', company: 'DataFlow', status: 'new', score: 4, is_hot: false, source: 'LinkedIn' },
    { id: 8, first_name: 'Lucas', last_name: 'Roux', email: 'l.roux@greenenergie.fr', company: 'GreenEnergie', status: 'contacted', score: 7, is_hot: false, source: 'Pappers' },
  ],
  deals: [
    { id: 1, name: 'Contrat TechCorp', value: 15000, stage: 'proposal', lead_id: 1 },
    { id: 2, name: 'Projet AgenceDigitale', value: 8500, stage: 'discovery', lead_id: 3 },
    { id: 3, name: 'StartupLab SaaS', value: 24000, stage: 'negotiation', lead_id: 5 },
  ],
  tasks: [
    { id: 1, title: 'Appeler Marie Dupont', due_date: new Date().toISOString(), priority: 'high', status: 'todo', lead_id: 1 },
    { id: 2, title: 'Envoyer proposition TechCorp', due_date: new Date(Date.now() + 86400000).toISOString(), priority: 'urgent', status: 'todo', lead_id: 1 },
    { id: 3, title: 'Follow-up Pierre Martin', due_date: new Date(Date.now() + 172800000).toISOString(), priority: 'medium', status: 'todo', lead_id: 2 },
  ],
  tourCompleted: false,
  tourStep: 0,
}

type DemoContextType = {
  data: DemoData
  updateLeads: (leads: DemoLead[]) => void
  updateDeals: (deals: DemoDeal[]) => void
  updateTasks: (tasks: DemoTask[]) => void
  addLead: (lead: Omit<DemoLead, 'id'>) => void
  deleteLead: (id: number) => void
  resetData: () => void
  setTourStep: (step: number) => void
  completeTour: () => void
  triggerAction: (action: DemoAction) => void
  pendingAction: DemoAction | null
  clearPendingAction: () => void
}

const DemoContext = createContext<DemoContextType | null>(null)

const STORAGE_KEY = 'prospecthub_demo_data'
const EXPIRATION_MS = 7 * 24 * 60 * 60 * 1000 // 7 days

type StoredData = {
  data: DemoData
  timestamp: number
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DemoData>(DEMO_INITIAL_DATA)
  const [isHydrated, setIsHydrated] = useState(false)
  const [pendingAction, setPendingAction] = useState<DemoAction | null>(null)

  useEffect(() => {
    const hydrate = () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
          const parsed: unknown = JSON.parse(stored)
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            const wrapper = parsed as { data?: unknown; timestamp?: number }

            // Check expiration (7 days)
            if (typeof wrapper.timestamp === 'number' && Date.now() - wrapper.timestamp > EXPIRATION_MS) {
              localStorage.removeItem(STORAGE_KEY)
              setData(DEMO_INITIAL_DATA)
              setIsHydrated(true)
              return
            }

            // Extract data from wrapper (or use parsed directly for legacy format)
            const raw = (wrapper.data && typeof wrapper.data === 'object' ? wrapper.data : parsed) as Record<string, unknown>
            const validData: Partial<MutableDemoData> = {}
            if (Array.isArray(raw.leads)) validData.leads = raw.leads.filter((l): l is DemoLead => l != null && typeof l === 'object')
            if (Array.isArray(raw.deals)) validData.deals = raw.deals.filter((d): d is DemoDeal => d != null && typeof d === 'object')
            if (Array.isArray(raw.tasks)) validData.tasks = raw.tasks.filter((t): t is DemoTask => t != null && typeof t === 'object')
            if (typeof raw.tourCompleted === 'boolean') validData.tourCompleted = raw.tourCompleted
            if (typeof raw.tourStep === 'number') validData.tourStep = raw.tourStep
            setData(prev => ({ ...prev, ...validData }))
          }
        } else {
          // Storage was cleared (reset) - restore initial data
          setData(DEMO_INITIAL_DATA)
        }
      } catch {
        // Ignore parse errors - corrupted localStorage
      }
      setIsHydrated(true)
    }
    hydrate()

    // Sync state across browser tabs when storage changes
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key !== null && event.key !== STORAGE_KEY) return

      // Re-read current storage to get the most up-to-date value
      // This avoids race conditions with deferred notifications
      let currentValue: string | null
      try {
        currentValue = localStorage.getItem(STORAGE_KEY)
      } catch {
        return
      }

      if (currentValue === null) {
        // Storage was cleared in another tab - reset to initial data
        setData(DEMO_INITIAL_DATA)
        return
      }

      try {
        const parsed: unknown = JSON.parse(currentValue)
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const wrapper = parsed as { data?: unknown; timestamp?: number }

          // Check expiration (7 days)
          if (typeof wrapper.timestamp === 'number' && Date.now() - wrapper.timestamp > EXPIRATION_MS) {
            localStorage.removeItem(STORAGE_KEY)
            setData(DEMO_INITIAL_DATA)
            return
          }

          // Extract data from wrapper (or use parsed directly for legacy format)
          const raw = (wrapper.data && typeof wrapper.data === 'object' ? wrapper.data : parsed) as Record<string, unknown>
          const validData: Partial<MutableDemoData> = {}
          if (Array.isArray(raw.leads)) validData.leads = raw.leads.filter((l): l is DemoLead => l != null && typeof l === 'object')
          if (Array.isArray(raw.deals)) validData.deals = raw.deals.filter((d): d is DemoDeal => d != null && typeof d === 'object')
          if (Array.isArray(raw.tasks)) validData.tasks = raw.tasks.filter((t): t is DemoTask => t != null && typeof t === 'object')
          if (typeof raw.tourCompleted === 'boolean') validData.tourCompleted = raw.tourCompleted
          if (typeof raw.tourStep === 'number') validData.tourStep = raw.tourStep
          setData(prev => ({ ...prev, ...validData }))
        }
      } catch {
        // Ignore parse errors from other tabs
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const saveData = useCallback((updater: (prev: DemoData) => DemoData) => {
    setData(prev => updater(prev))
  }, [])

  // Persist data to localStorage after hydration (pure effect, not in setState updater)
  useEffect(() => {
    if (isHydrated) {
      try {
        const wrapper: StoredData = { data, timestamp: Date.now() }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(wrapper))
      } catch {
        // Ignore storage errors
      }
    }
  }, [data, isHydrated])

  const updateLeads = useCallback((leads: DemoLead[]) => {
    saveData(prev => ({ ...prev, leads }))
  }, [saveData])

  const updateDeals = useCallback((deals: DemoDeal[]) => {
    saveData(prev => ({ ...prev, deals }))
  }, [saveData])

  const updateTasks = useCallback((tasks: DemoTask[]) => {
    saveData(prev => ({ ...prev, tasks }))
  }, [saveData])

  const addLead = useCallback((lead: Omit<DemoLead, 'id'>) => {
    saveData(prev => {
      const newId = Math.max(0, ...prev.leads.map(l => typeof l.id === 'number' && !Number.isNaN(l.id) ? l.id : 0)) + 1
      return { ...prev, leads: [...prev.leads, { ...lead, id: newId }] }
    })
  }, [saveData])

  const deleteLead = useCallback((id: number) => {
    saveData(prev => ({ ...prev, leads: prev.leads.filter(l => l.id !== id) }))
  }, [saveData])

  const resetData = useCallback(() => {
    setData(DEMO_INITIAL_DATA)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage errors
    }
  }, [])

  const setTourStep = useCallback((step: number) => {
    saveData(prev => ({ ...prev, tourStep: step }))
  }, [saveData])

  const completeTour = useCallback(() => {
    saveData(prev => ({ ...prev, tourCompleted: true }))
  }, [saveData])

  const triggerAction = useCallback((action: DemoAction) => {
    setPendingAction(action)
  }, [])

  const clearPendingAction = useCallback(() => {
    setPendingAction(null)
  }, [])

  const contextValue = useMemo(() => ({
    data,
    updateLeads,
    updateDeals,
    updateTasks,
    addLead,
    deleteLead,
    resetData,
    setTourStep,
    completeTour,
    triggerAction,
    pendingAction,
    clearPendingAction,
  }), [data, updateLeads, updateDeals, updateTasks, addLead, deleteLead, resetData, setTourStep, completeTour, triggerAction, pendingAction, clearPendingAction])

  if (!isHydrated) {
    return null
  }

  return (
    <DemoContext.Provider value={contextValue}>
      {children}
    </DemoContext.Provider>
  )
}

export function useDemo() {
  const context = useContext(DemoContext)
  if (!context) {
    throw new Error('useDemo must be used within a DemoProvider')
  }
  return context
}
