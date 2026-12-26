'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

interface SecuritySettings {
  inactivityLogoutEnabled: boolean
  inactivityTimeoutMinutes: number
  twoFactorRequired: boolean
  sessionMaxAge: number
  passwordMinLength: number
  passwordRequireUppercase: boolean
  passwordRequireNumbers: boolean
  passwordRequireSymbols: boolean
}

const DEFAULT_SETTINGS: SecuritySettings = {
  inactivityLogoutEnabled: true,
  inactivityTimeoutMinutes: 30,
  twoFactorRequired: false,
  sessionMaxAge: 7,
  passwordMinLength: 8,
  passwordRequireUppercase: true,
  passwordRequireNumbers: true,
  passwordRequireSymbols: false,
}

export function useSecuritySettings() {
  const [settings, setSettings] = useState<SecuritySettings>(DEFAULT_SETTINGS)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const isMountedRef = useRef(true)
  const updateControllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    isMountedRef.current = true

    async function fetchSettings() {
      try {
        const response = await fetch('/api/settings/organization/security', {
          signal: controller.signal,
        })
        const data = await response.json()

        if (data.success && data.settings && isMountedRef.current) {
          setSettings({
            inactivityLogoutEnabled:
              data.settings.inactivityLogoutEnabled ?? DEFAULT_SETTINGS.inactivityLogoutEnabled,
            inactivityTimeoutMinutes:
              data.settings.inactivityTimeoutMinutes ?? DEFAULT_SETTINGS.inactivityTimeoutMinutes,
            twoFactorRequired:
              data.settings.twoFactorRequired ?? DEFAULT_SETTINGS.twoFactorRequired,
            sessionMaxAge: data.settings.sessionMaxAge ?? DEFAULT_SETTINGS.sessionMaxAge,
            passwordMinLength:
              data.settings.passwordMinLength ?? DEFAULT_SETTINGS.passwordMinLength,
            passwordRequireUppercase:
              data.settings.passwordRequireUppercase ?? DEFAULT_SETTINGS.passwordRequireUppercase,
            passwordRequireNumbers:
              data.settings.passwordRequireNumbers ?? DEFAULT_SETTINGS.passwordRequireNumbers,
            passwordRequireSymbols:
              data.settings.passwordRequireSymbols ?? DEFAULT_SETTINGS.passwordRequireSymbols,
          })
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return
        if (!isMountedRef.current) return
        console.error('Failed to fetch security settings:', err)
        setError('Failed to load security settings')
      } finally {
        if (isMountedRef.current) {
          setIsLoading(false)
        }
      }
    }

    fetchSettings()

    return () => {
      isMountedRef.current = false
      controller.abort()
    }
  }, [])

  const updateSettings = useCallback(
    async (newSettings: Partial<SecuritySettings>) => {
      updateControllerRef.current?.abort()
      updateControllerRef.current = new AbortController()

      try {
        const response = await fetch('/api/settings/organization/security', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...settings, ...newSettings }),
          signal: updateControllerRef.current.signal,
        })
        const data = await response.json()

        if (data.success && isMountedRef.current) {
          setSettings((prev) => ({ ...prev, ...newSettings }))
          return true
        }
        return false
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return false
        console.error('Failed to update security settings:', err)
        return false
      }
    },
    [settings]
  )

  return {
    settings,
    isLoading,
    error,
    updateSettings,
  }
}
