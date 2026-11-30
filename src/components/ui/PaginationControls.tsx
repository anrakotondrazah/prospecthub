'use client'

import { cn } from '@/lib/utils/cn'

interface PaginationControlsProps {
  page: number
  totalPages: number
  totalCount: number
  startIndex: number
  endIndex: number
  hasPreviousPage: boolean
  hasNextPage: boolean
  onPageChange: (page: number) => void
  onPreviousPage: () => void
  onNextPage: () => void
  className?: string
}

/**
 * Generates visible page numbers with ellipses
 * Shows max 5 pages at a time: [1] ... [4] [5] [6] ... [10]
 */
function getVisiblePages(currentPage: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const pages: (number | 'ellipsis')[] = []

  // Always show first page
  pages.push(1)

  if (currentPage <= 3) {
    // Near start: [1] [2] [3] [4] ... [10]
    pages.push(2, 3, 4)
    pages.push('ellipsis')
    pages.push(totalPages)
  } else if (currentPage >= totalPages - 2) {
    // Near end: [1] ... [7] [8] [9] [10]
    pages.push('ellipsis')
    pages.push(totalPages - 3, totalPages - 2, totalPages - 1, totalPages)
  } else {
    // Middle: [1] ... [4] [5] [6] ... [10]
    pages.push('ellipsis')
    pages.push(currentPage - 1, currentPage, currentPage + 1)
    pages.push('ellipsis')
    pages.push(totalPages)
  }

  return pages
}

export function PaginationControls({
  page,
  totalPages,
  totalCount,
  startIndex,
  endIndex,
  hasPreviousPage,
  hasNextPage,
  onPageChange,
  onPreviousPage,
  onNextPage,
  className,
}: PaginationControlsProps) {
  const visiblePages = getVisiblePages(page, totalPages)

  if (totalCount === 0) {
    return null
  }

  return (
    <div className={cn('flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6', className)}>
      {/* Results info */}
      <p className="text-sm text-muted-foreground">
        {startIndex}-{endIndex} sur {totalCount.toLocaleString('fr-FR')} resultats
      </p>

      {/* Pagination controls */}
      <div className="flex items-center gap-1">
        {/* Previous button */}
        <button
          onClick={onPreviousPage}
          disabled={!hasPreviousPage}
          aria-label="Page precedente"
          className={cn(
            'inline-flex items-center justify-center h-9 px-3 rounded-[10px] text-sm font-medium transition-all duration-200',
            'border border-black/[0.08] dark:border-white/[0.08]',
            hasPreviousPage
              ? 'text-[#4E525A] dark:text-[#A8B1BD] hover:bg-black/[0.04] dark:hover:bg-white/[0.04] cursor-pointer'
              : 'text-[#A8B1BD] dark:text-[#4E525A] cursor-not-allowed opacity-50'
          )}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          <span className="hidden sm:inline ml-1">Precedent</span>
        </button>

        {/* Page numbers */}
        <div className="hidden sm:flex items-center gap-1 mx-2">
          {visiblePages.map((item, index) => {
            if (item === 'ellipsis') {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="w-9 h-9 flex items-center justify-center text-sm text-muted-foreground"
                >
                  ...
                </span>
              )
            }

            const isCurrentPage = item === page

            return (
              <button
                key={item}
                onClick={() => onPageChange(item)}
                aria-label={`Page ${item}`}
                aria-current={isCurrentPage ? 'page' : undefined}
                className={cn(
                  'w-9 h-9 rounded-[10px] text-sm font-medium transition-all duration-200',
                  isCurrentPage
                    ? 'bg-[#0066FF] text-white shadow-sm'
                    : 'text-[#4E525A] dark:text-[#A8B1BD] hover:bg-black/[0.04] dark:hover:bg-white/[0.04] border border-transparent hover:border-black/[0.08] dark:hover:border-white/[0.08]'
                )}
              >
                {item}
              </button>
            )
          })}
        </div>

        {/* Mobile page indicator */}
        <span className="sm:hidden px-3 text-sm text-muted-foreground">
          Page {page} sur {totalPages}
        </span>

        {/* Next button */}
        <button
          onClick={onNextPage}
          disabled={!hasNextPage}
          aria-label="Page suivante"
          className={cn(
            'inline-flex items-center justify-center h-9 px-3 rounded-[10px] text-sm font-medium transition-all duration-200',
            'border border-black/[0.08] dark:border-white/[0.08]',
            hasNextPage
              ? 'text-[#4E525A] dark:text-[#A8B1BD] hover:bg-black/[0.04] dark:hover:bg-white/[0.04] cursor-pointer'
              : 'text-[#A8B1BD] dark:text-[#4E525A] cursor-not-allowed opacity-50'
          )}
        >
          <span className="hidden sm:inline mr-1">Suivant</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  )
}
