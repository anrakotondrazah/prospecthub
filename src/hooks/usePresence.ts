'use client'

import { useEffect, useRef, useCallback, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { StatusVariant } from '@/components/ui/Avatar'

// Detect device type from user agent
function detectDeviceType(): string {
  if (typeof navigator === 'undefined') return 'desktop'
  const ua = navigator.userAgent
  if (/Mobile|Android|iPhone/i.test(ua)) return 'mobile'
  if (/Tablet|iPad/i.test(ua)) return 'tablet'
  return 'desktop'
}

// WFM Logging - Fire-and-forget (non-blocking)
const startSession = async (sessionIdRef: React.MutableRefObject<string | null>) => {
  try {
    const response = await fetch('/api/wfm/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        device_type: detectDeviceType(),
      }),
    })
    const data = await response.json()
    if (data.session_id) {
      sessionIdRef.current = data.session_id
    }
  } catch {
    // Silent fail - non-blocking
  }
}

const endSession = (sessionId: string | null) => {
  if (!sessionId) return

  // Use sendBeacon for reliable delivery on page unload
  if (typeof navigator !== 'undefined' && navigator.sendBeacon) {
    // Send PATCH with session_id via query param (sendBeacon only supports POST)
    navigator.sendBeacon(`/api/wfm/sessions?session_id=${sessionId}&_method=PATCH`)
  } else {
    fetch('/api/wfm/sessions', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: sessionId }),
    }).catch(() => {})
  }
}

const logPresenceChange = (status: StatusVariant) => {
  fetch('/api/wfm/presence', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  }).catch(() => {
    // Silent fail - non-blocking
  })
}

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
  const statusRef = useRef<StatusVariant>(initialStatus)
  const sessionIdRef = useRef<string | null>(null)
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null)
  const offlineTimerRef = useRef<NodeJS.Timeout | null>(null)
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const cleanupRanRef = useRef(false)
  const hasManualSelectionRef = useRef(false)
  const prevUserIdRef = useRef<string | null>(null)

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

  // Keep statusRef in sync with currentStatus for use in callbacks
  // Also broadcast status changes to the presence channel
  useEffect(() => {
    statusRef.current = currentStatus
    // Broadcast status change to presence channel if connected
    if (channelRef.current) {
      channelRef.current.track({ status: currentStatus })
    }
  }, [currentStatus])

  // Setup idle timers (without resetting status)
  const setupIdleTimers = useCallback(() => {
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

  // Reset idle timers on activity
  const resetIdleTimers = useCallback(() => {
    setIdleStatus('active')
    setupIdleTimers()
  }, [setupIdleTimers])

  // Track activity events
  useEffect(() => {
    const handleActivity = () => {
      resetIdleTimers()
    }

    // Standard events - passive for performance
    const standardEvents = ['mousedown', 'mousemove', 'keydown', 'touchstart']
    standardEvents.forEach(event => {
      window.addEventListener(event, handleActivity, { passive: true })
    })

    // Scroll needs capture mode to detect scrolling within overflow elements
    window.addEventListener('scroll', handleActivity, { passive: true, capture: true })

    // Initial timer setup (don't reset status on mount)
    setupIdleTimers()

    return () => {
      standardEvents.forEach(event => {
        window.removeEventListener(event, handleActivity)
      })
      // Must match capture setting for proper cleanup
      window.removeEventListener('scroll', handleActivity, { capture: true })
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
      if (offlineTimerRef.current) clearTimeout(offlineTimerRef.current)
    }
  }, [resetIdleTimers, setupIdleTimers])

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
          // Use statusRef to always get the current value on reconnect
          await channel.track({ status: statusRef.current })
        }
      })

    return () => {
      supabase.removeChannel(channel)
      channelRef.current = null
    }
  }, [organizationId, userId])

  // Reset manual selection state when userId changes
  useEffect(() => {
    if (prevUserIdRef.current !== userId) {
      // Clear manual selection when user changes
      hasManualSelectionRef.current = false
      prevUserIdRef.current = userId
    }
  }, [userId])

  // Load initial manual status from profile settings
  useEffect(() => {
    if (!userId) return

    let isCurrent = true  // Track if this effect run is still active

    const loadSavedStatus = async () => {
      try {
        const supabase = createClient()
        const { data: profile } = await supabase
          .from('profiles')
          .select('settings')
          .eq('id', userId)
          .single()

        // Only apply if this effect run is still current AND no manual selection
        if (isCurrent && !hasManualSelectionRef.current) {
          const settings = (profile?.settings as Record<string, unknown>) || {}
          const savedStatus = settings.presence_status as StatusVariant
          if (savedStatus && MANUAL_STATUSES.includes(savedStatus)) {
            setManualStatusState(savedStatus)
          }
        }
      } catch {
        // Silent fail - use default initialStatus
      }
    }

    loadSavedStatus()

    // Cleanup: invalidate this request
    return () => {
      isCurrent = false
    }
  }, [userId])

  // WFM Session lifecycle - start on mount, end on unmount/beforeunload
  useEffect(() => {
    if (!userId) return
    cleanupRanRef.current = false

    // Start session on mount
    startSession(sessionIdRef).then(() => {
      // If cleanup already ran before session started, end it now
      if (cleanupRanRef.current && sessionIdRef.current) {
        endSession(sessionIdRef.current)
      }
    })

    // Handle page unload with sendBeacon (more reliable than fetch in unload)
    const handleBeforeUnload = () => {
      endSession(sessionIdRef.current)
    }

    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => {
      cleanupRanRef.current = true
      window.removeEventListener('beforeunload', handleBeforeUnload)
      // End session on component unmount (SPA navigation)
      if (sessionIdRef.current) {
        endSession(sessionIdRef.current)
      }
    }
  }, [userId])

  // Update presence when status changes
  useEffect(() => {
    if (channelRef.current) {
      channelRef.current.track({ status: currentStatus })
    }

    // Log presence change to WFM (fire-and-forget)
    if (userId) {
      logPresenceChange(currentStatus)
    }

    // Also persist manual status to database (preserve other settings)
    if (MANUAL_STATUSES.includes(currentStatus) && userId) {
      const currentUserId = userId  // Capture userId for this effect run
      const supabase = createClient()
      // Fetch current settings first to avoid overwriting them
      supabase
        .from('profiles')
        .select('settings')
        .eq('id', currentUserId)
        .single()
        .then(({ data: profile }) => {
          // Only persist if userId hasn't changed
          if (currentUserId !== prevUserIdRef.current) return

          const currentSettings = (profile?.settings as Record<string, unknown>) || {}
          return supabase
            .from('profiles')
            .update({
              settings: {
                ...currentSettings,
                presence_status: currentStatus,
              },
            })
            .eq('id', currentUserId)
        })
        .then(() => {})
    }
  }, [currentStatus, userId])

  // Manual status setter
  const setManualStatus = useCallback((status: StatusVariant) => {
    if (MANUAL_STATUSES.includes(status)) {
      hasManualSelectionRef.current = true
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
