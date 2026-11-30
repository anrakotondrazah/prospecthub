'use client'

import { useCallback, useMemo } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'

export interface UsePaginationOptions {
  defaultLimit?: number
  totalCount: number
}

export interface UsePaginationReturn {
  /** Current page (1-indexed) */
  page: number
  /** Items per page */
  limit: number
  /** Total number of items */
  totalCount: number
  /** Total number of pages */
  totalPages: number
  /** Whether there's a previous page */
  hasPreviousPage: boolean
  /** Whether there's a next page */
  hasNextPage: boolean
  /** Start index (1-indexed) for display */
  startIndex: number
  /** End index for display */
  endIndex: number
  /** Offset for database query */
  offset: number
  /** Go to specific page */
  goToPage: (page: number) => void
  /** Go to next page */
  nextPage: () => void
  /** Go to previous page */
  previousPage: () => void
  /** Change items per page */
  setLimit: (limit: number) => void
}

export function usePagination({
  defaultLimit = 50,
  totalCount,
}: UsePaginationOptions): UsePaginationReturn {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Read from URL params (limit capped at 100 for security)
  // Fix: Handle NaN from parseInt (e.g., "?page=abc")
  const parsedPage = parseInt(searchParams.get('page') || '1', 10)
  const page = Number.isFinite(parsedPage) ? Math.max(1, parsedPage) : 1
  const parsedLimit = parseInt(searchParams.get('limit') || String(defaultLimit), 10)
  const limit = Number.isFinite(parsedLimit) ? Math.max(1, Math.min(100, parsedLimit)) : defaultLimit

  // Calculate derived values
  const totalPages = Math.max(1, Math.ceil(totalCount / limit))
  const validPage = Math.min(page, totalPages)
  const offset = (validPage - 1) * limit
  const startIndex = totalCount === 0 ? 0 : offset + 1
  const endIndex = Math.min(offset + limit, totalCount)
  const hasPreviousPage = validPage > 1
  const hasNextPage = validPage < totalPages

  // Update URL params
  const updateParams = useCallback(
    (newPage: number, newLimit: number) => {
      const params = new URLSearchParams(searchParams.toString())
      params.set('page', String(newPage))
      params.set('limit', String(newLimit))
      router.push(`${pathname}?${params.toString()}`)
    },
    [router, pathname, searchParams]
  )

  const goToPage = useCallback(
    (newPage: number) => {
      const clampedPage = Math.max(1, Math.min(newPage, totalPages))
      updateParams(clampedPage, limit)
    },
    [updateParams, totalPages, limit]
  )

  const nextPage = useCallback(() => {
    if (hasNextPage) {
      goToPage(validPage + 1)
    }
  }, [hasNextPage, validPage, goToPage])

  const previousPage = useCallback(() => {
    if (hasPreviousPage) {
      goToPage(validPage - 1)
    }
  }, [hasPreviousPage, validPage, goToPage])

  const setLimit = useCallback(
    (newLimit: number) => {
      // When changing limit, go back to page 1
      updateParams(1, newLimit)
    },
    [updateParams]
  )

  return useMemo(
    () => ({
      page: validPage,
      limit,
      totalCount,
      totalPages,
      hasPreviousPage,
      hasNextPage,
      startIndex,
      endIndex,
      offset,
      goToPage,
      nextPage,
      previousPage,
      setLimit,
    }),
    [
      validPage,
      limit,
      totalCount,
      totalPages,
      hasPreviousPage,
      hasNextPage,
      startIndex,
      endIndex,
      offset,
      goToPage,
      nextPage,
      previousPage,
      setLimit,
    ]
  )
}
