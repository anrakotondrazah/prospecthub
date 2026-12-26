'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Clock } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useInactivityLogout, useInactivitySettings } from '@/hooks'

interface InactivityProviderProps {
  children: React.ReactNode
}

export function InactivityProvider({ children }: InactivityProviderProps) {
  const router = useRouter()
  const { settings, isLoading } = useInactivitySettings()
  const [showWarning, setShowWarning] = useState(false)
  const [remainingSeconds, setRemainingSeconds] = useState(0)
  const stayButtonRef = useRef<HTMLButtonElement>(null)

  const handleWarning = useCallback((seconds: number) => {
    setShowWarning(true)
    setRemainingSeconds(seconds)
  }, [])

  const handleWarningDismiss = useCallback(() => {
    setShowWarning(false)
  }, [])

  const handleLogout = useCallback(() => {
    setShowWarning(false)
  }, [])

  const { resetTimer } = useInactivityLogout({
    timeoutMinutes: settings.inactivityTimeoutMinutes,
    enabled: !isLoading && settings.inactivityLogoutEnabled,
    onWarning: handleWarning,
    onWarningDismiss: handleWarningDismiss,
    onLogout: handleLogout,
    warningMinutes: 1,
  })

  useEffect(() => {
    if (showWarning && stayButtonRef.current) {
      stayButtonRef.current.focus()
    }
  }, [showWarning])

  const handleStayLoggedIn = useCallback(() => {
    setShowWarning(false)
    resetTimer()
  }, [resetTimer])

  const handleManualLogout = useCallback(async () => {
    setShowWarning(false)
    const supabase = createClient()
    const { error } = await supabase.auth.signOut()

    if (error) {
      await supabase.auth.signOut({ scope: 'local' })
    }

    router.push('/auth/login')
  }, [router])

  return (
    <>
      {children}
      {showWarning && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="inactivity-dialog-title"
          aria-describedby="inactivity-dialog-desc"
        >
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] p-6 max-w-md mx-4 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              </div>
              <div>
                <h3
                  id="inactivity-dialog-title"
                  className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]"
                >
                  Session bientot expiree
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                  Vous serez deconnecte dans {remainingSeconds} secondes
                </p>
              </div>
            </div>
            <p id="inactivity-dialog-desc" className="text-[#4E525A] dark:text-[#8B949E] mb-6">
              Votre session va expirer pour des raisons de securite due a une inactivite prolongee.
            </p>
            <div className="flex gap-3">
              <button
                ref={stayButtonRef}
                onClick={handleStayLoggedIn}
                className="flex-1 px-4 py-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-medium rounded-[10px] transition-colors"
              >
                Rester connecte
              </button>
              <button
                onClick={handleManualLogout}
                className="px-4 py-2.5 border border-[#E2E4E6] dark:border-[#30363D] text-[#0D0F14] dark:text-[#E6EDF3] font-medium rounded-[10px] hover:bg-gray-50 dark:hover:bg-[#21262D] transition-colors"
              >
                Me deconnecter
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
