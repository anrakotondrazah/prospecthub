'use client'

import { useEffect, useRef, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

interface InactivitySettings {
  inactivityLogoutEnabled: boolean
  inactivityTimeoutMinutes: number
}

const DEFAULT_SETTINGS: InactivitySettings = {
  inactivityLogoutEnabled: true,
  inactivityTimeoutMinutes: 30,
}

export function useInactivitySettings() {
  const [settings, setSettings] = useState<InactivitySettings>(DEFAULT_SETTINGS)
  const [isLoading, setIsLoading] = useState(true)
  const isMountedRef = useRef(true)

  useEffect(() => {
    isMountedRef.current = true

    async function fetchSettings() {
      try {
        const supabase = createClient()
        const { data, error } = await supabase.rpc('get_inactivity_settings')

        if (!error && data && isMountedRef.current) {
          setSettings({
            inactivityLogoutEnabled: data.inactivityLogoutEnabled ?? DEFAULT_SETTINGS.inactivityLogoutEnabled,
            inactivityTimeoutMinutes: data.inactivityTimeoutMinutes ?? DEFAULT_SETTINGS.inactivityTimeoutMinutes,
          })
        }
      } catch {
        // Keep defaults on error
      } finally {
        if (isMountedRef.current) {
          setIsLoading(false)
        }
      }
    }

    fetchSettings()

    return () => {
      isMountedRef.current = false
    }
  }, [])

  return {
    settings,
    isLoading,
  }
}
