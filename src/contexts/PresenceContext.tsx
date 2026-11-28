'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { usePresence } from '@/hooks/usePresence'
import type { StatusVariant } from '@/components/ui/Avatar'

// Roles avec acces a la presence de l'equipe (manager et au-dessus)
const TEAM_PRESENCE_ROLES = ['super_admin', 'admin', 'manager', 'owner']

interface PresenceContextValue {
  currentStatus: StatusVariant
  setManualStatus: (status: StatusVariant) => void
  setTyping: (isTyping: boolean) => void
  setInCall: (inCall: boolean) => void
  setRecording: (recording: boolean) => void
  canViewTeamPresence: boolean
}

interface PresenceProviderProps {
  children: ReactNode
  organizationId: number | null
  userId: string | null
  userRole: string
}

const PresenceContext = createContext<PresenceContextValue | null>(null)

export function PresenceProvider({
  children,
  organizationId,
  userId,
  userRole,
}: PresenceProviderProps) {
  const {
    currentStatus,
    setManualStatus,
    setTyping,
    setInCall,
    setRecording,
  } = usePresence({
    organizationId,
    userId,
  })

  const canViewTeamPresence = TEAM_PRESENCE_ROLES.includes(userRole.toLowerCase())

  return (
    <PresenceContext.Provider
      value={{
        currentStatus,
        setManualStatus,
        setTyping,
        setInCall,
        setRecording,
        canViewTeamPresence,
      }}
    >
      {children}
    </PresenceContext.Provider>
  )
}

export function usePresenceContext(): PresenceContextValue {
  const context = useContext(PresenceContext)
  if (!context) {
    throw new Error('usePresenceContext must be used within a PresenceProvider')
  }
  return context
}
