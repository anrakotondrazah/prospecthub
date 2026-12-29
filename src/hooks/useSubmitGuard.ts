import { useState, useCallback, useRef } from 'react'

/**
 * Hook pour prevenir les double-clics sur les boutons de soumission.
 * Uses useRef as synchronous lock to prevent race conditions.
 *
 * Usage:
 * ```tsx
 * const { isPending, submitGuard } = useSubmitGuard()
 *
 * const handleSave = submitGuard(async () => {
 *   await saveData()
 * })
 *
 * <Button onClick={handleSave} isLoading={isPending}>
 *   Enregistrer
 * </Button>
 * ```
 */
export function useSubmitGuard() {
  const [isPending, setIsPending] = useState(false)
  const lockRef = useRef(false)

  const submitGuard = useCallback(
    <T>(action: () => Promise<T>) => {
      return async () => {
        if (lockRef.current) return
        lockRef.current = true
        setIsPending(true)
        try {
          return await action()
        } finally {
          lockRef.current = false
          setIsPending(false)
        }
      }
    },
    []
  )

  return { isPending, submitGuard }
}

/**
 * Version avec gestion d'erreur integree.
 *
 * Usage:
 * ```tsx
 * const { isPending, error, submitGuard } = useSubmitGuardWithError()
 *
 * const handleSave = submitGuard(async () => {
 *   await saveData()
 * })
 *
 * {error && <p className="text-error">{error}</p>}
 * <Button onClick={handleSave} isLoading={isPending}>
 *   Enregistrer
 * </Button>
 * ```
 */
export function useSubmitGuardWithError() {
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const lockRef = useRef(false)

  const submitGuard = useCallback(
    <T>(action: () => Promise<T>) => {
      return async () => {
        if (lockRef.current) return
        lockRef.current = true
        setIsPending(true)
        setError(null)
        try {
          return await action()
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Une erreur est survenue'
          setError(message)
        } finally {
          lockRef.current = false
          setIsPending(false)
        }
      }
    },
    []
  )

  const clearError = useCallback(() => setError(null), [])

  return { isPending, error, submitGuard, clearError }
}
