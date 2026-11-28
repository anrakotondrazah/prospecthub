'use client'

import { useEffect, useRef, useCallback, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { StatusVariant } from '@/components/ui/Avatar'

interface UsePresenceOptions {
  organizationId: number | null
  userId: string | null
  initialStatus?: StatusVariant
}

interface UsePresenceReturn {
  currentStatus: StatusVariant
  setManualStatus: (status: StatusVariant) => void
  setTyping: (isTyping: boolean) => void
  setInCall: (inCall: boolean) => void
  setRecording: (recording: boolean) => void
}

// Statuts que l'utilisateur peut changer manuellement
const MANUAL_STATUSES: StatusVariant[] = ['online', 'busy', 'away', 'do-not-disturb', 'offline']

// Statuts automatiques (priorite haute -> basse)
const AUTO_STATUS_PRIORITY: StatusVariant[] = ['recording', 'in-call', 'typing']

export function usePresence({
  organizationId,
  userId,
  initialStatus = 'online',
}: UsePresenceOptions): UsePresenceReturn {
  const [manualStatus, setManualStatusState] = useState<StatusVariant>(initialStatus)
  const [isTyping, setIsTyping] = useState(false)
  const [isInCall, setIsInCall] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [idleStatus, setIdleStatus] = useState<'active' | 'away' | 'offline'>('active')

  const channelRef = useRef<ReturnType<ReturnType<typeof createClient>['channel']> | null>(null)
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null)
  const offlineTimerRef = useRef<NodeJS.Timeout | null>(null)
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Calcule le statut effectif selon priorite
  const computeEffectiveStatus = useCallback((): StatusVariant => {
    // Statuts automatiques prioritaires
    if (isRecording) return 'recording'
    if (isInCall) return 'in-call'
    if (isTyping) return 'typing'

    // Si idle, override le statut manuel
    if (idleStatus === 'offline') return 'offline'
    if (idleStatus === 'away' && manualStatus === 'online') return 'away'

    // Sinon, statut manuel
    return manualStatus
  }, [isRecording, isInCall, isTyping, idleStatus, manualStatus])

  const currentStatus = computeEffectiveStatus()

  // Reset idle timers on activity
  const resetIdleTimers = useCallback(() => {
    setIdleStatus('active')

    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    if (offlineTimerRef.current) clearTimeout(offlineTimerRef.current)

    // 5 minutes -> away
    idleTimerRef.current = setTimeout(() => {
      setIdleStatus('away')
    }, 5 * 60 * 1000)

    // 30 minutes -> offline
    offlineTimerRef.current = setTimeout(() => {
      setIdleStatus('offline')
    }, 30 * 60 * 1000)
  }, [])

  // Track activity events
  useEffect(() => {
    const events = ['mousedown', 'mousemove', 'keydown', 'scroll', 'touchstart']

    const handleActivity = () => {
      resetIdleTimers()
    }

    events.forEach(event => {
      window.addEventListener(event, handleActivity, { passive: true })
    })

    // Initial timer
    resetIdleTimers()

    return () => {
      events.forEach(event => {
        window.removeEventListener(event, handleActivity)
      })
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
      if (offlineTimerRef.current) clearTimeout(offlineTimerRef.current)
    }
  }, [resetIdleTimers])

  // Publish presence to Supabase channel
  useEffect(() => {
    if (!organizationId || !userId) return

    const supabase = createClient()
    const channel = supabase.channel(`team-presence-${organizationId}`, {
      config: { presence: { key: userId } },
    })

    channelRef.current = channel

    channel
      .on('presence', { event: 'sync' }, () => {
        // Sync handled by TeamPresence component
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED') {
          await channel.track({ status: currentStatus })
        }
      })

    return () => {
      supabase.removeChannel(channel)
      channelRef.current = null
    }
  }, [organizationId, userId])

  // Update presence when status changes
  useEffect(() => {
    if (channelRef.current) {
      channelRef.current.track({ status: currentStatus })
    }

    // Also persist manual status to database
    if (MANUAL_STATUSES.includes(currentStatus) && userId) {
      const supabase = createClient()
      supabase
        .from('profiles')
        .update({
          settings: {
            presence_status: currentStatus,
          },
        })
        .eq('id', userId)
        .then(() => {})
    }
  }, [currentStatus, userId])

  // Manual status setter
  const setManualStatus = useCallback((status: StatusVariant) => {
    if (MANUAL_STATUSES.includes(status)) {
      setManualStatusState(status)
      resetIdleTimers()
    }
  }, [resetIdleTimers])

  // Typing setter with auto-reset
  const setTyping = useCallback((typing: boolean) => {
    setIsTyping(typing)

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }

    if (typing) {
      // Auto-reset typing after 3 seconds of no input
      typingTimeoutRef.current = setTimeout(() => {
        setIsTyping(false)
      }, 3000)
    }
  }, [])

  // In-call setter
  const setInCall = useCallback((inCall: boolean) => {
    setIsInCall(inCall)
  }, [])

  // Recording setter
  const setRecording = useCallback((recording: boolean) => {
    setIsRecording(recording)
  }, [])

  return {
    currentStatus,
    setManualStatus,
    setTyping,
    setInCall,
    setRecording,
  }
}
