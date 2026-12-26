'use client'

import { useCallback, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

interface UseInactivityLogoutOptions {
  timeoutMinutes: number
  enabled?: boolean
  onLogout?: () => void
  warningMinutes?: number
  onWarning?: (remainingSeconds: number) => void
  onWarningDismiss?: () => void
}

export function useInactivityLogout({
  timeoutMinutes,
  enabled = true,
  onLogout,
  warningMinutes = 1,
  onWarning,
  onWarningDismiss,
}: UseInactivityLogoutOptions) {
  const router = useRouter()
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const warningRef = useRef<NodeJS.Timeout | null>(null)
  const warningIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const clearAllTimers = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
    if (warningRef.current) {
      clearTimeout(warningRef.current)
      warningRef.current = null
    }
    if (warningIntervalRef.current) {
      clearInterval(warningIntervalRef.current)
      warningIntervalRef.current = null
    }
  }, [])

  const handleLogout = useCallback(async () => {
    clearAllTimers()

    const supabase = createClient()
    const { error } = await supabase.auth.signOut()

    if (error) {
      await supabase.auth.signOut({ scope: 'local' })
    }

    if (onLogout) {
      onLogout()
    }

    router.push('/auth/login?reason=inactivity')
  }, [clearAllTimers, onLogout, router])

  const startWarningCountdown = useCallback(() => {
    if (!onWarning) return

    let remainingSeconds = warningMinutes * 60

    onWarning(remainingSeconds)

    warningIntervalRef.current = setInterval(() => {
      remainingSeconds -= 1
      if (remainingSeconds > 0) {
        onWarning(remainingSeconds)
      }
    }, 1000)
  }, [onWarning, warningMinutes])

  const resetTimer = useCallback(() => {
    if (!enabled || timeoutMinutes <= 0) return

    clearAllTimers()

    if (onWarningDismiss) {
      onWarningDismiss()
    }

    const timeoutMs = timeoutMinutes * 60 * 1000
    const warningMs = warningMinutes * 60 * 1000

    if (onWarning && warningMinutes > 0 && timeoutMinutes > warningMinutes) {
      warningRef.current = setTimeout(() => {
        startWarningCountdown()
      }, timeoutMs - warningMs)
    }

    timeoutRef.current = setTimeout(() => {
      handleLogout()
    }, timeoutMs)
  }, [
    enabled,
    timeoutMinutes,
    warningMinutes,
    clearAllTimers,
    handleLogout,
    onWarning,
    onWarningDismiss,
    startWarningCountdown,
  ])

  useEffect(() => {
    if (!enabled || timeoutMinutes <= 0) {
      clearAllTimers()
      return
    }

    const activityEvents = [
      'mousedown',
      'mousemove',
      'keydown',
      'scroll',
      'touchstart',
      'click',
    ]

    const handleActivity = () => {
      resetTimer()
    }

    activityEvents.forEach((event) => {
      document.addEventListener(event, handleActivity, { passive: true })
    })

    resetTimer()

    return () => {
      activityEvents.forEach((event) => {
        document.removeEventListener(event, handleActivity)
      })
      clearAllTimers()
    }
  }, [enabled, timeoutMinutes, resetTimer, clearAllTimers])

  return {
    resetTimer,
    clearTimers: clearAllTimers,
  }
}
