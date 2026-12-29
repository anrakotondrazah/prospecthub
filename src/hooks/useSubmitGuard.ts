import { useState, useCallback } from 'react'

/**
 * Hook pour prevenir les double-clics sur les boutons de soumission.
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

  const submitGuard = useCallback(
    <T>(action: () => Promise<T>) => {
      return async () => {
        if (isPending) return
        setIsPending(true)
        try {
          return await action()
        } finally {
          setIsPending(false)
        }
      }
    },
    [isPending]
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

  const submitGuard = useCallback(
    <T>(action: () => Promise<T>) => {
      return async () => {
        if (isPending) return
        setIsPending(true)
        setError(null)
        try {
          return await action()
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Une erreur est survenue'
          setError(message)
        } finally {
          setIsPending(false)
        }
      }
    },
    [isPending]
  )

  const clearError = useCallback(() => setError(null), [])

  return { isPending, error, submitGuard, clearError }
}
