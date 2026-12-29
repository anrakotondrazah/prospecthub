import { Skeleton } from './Skeleton'

interface TableSkeletonProps {
  columns?: number
  rows?: number
  showHeader?: boolean
  className?: string
}

export function TableSkeleton({
  columns = 5,
  rows = 8,
  showHeader = true,
  className,
}: TableSkeletonProps) {
  return (
    <div
      className={className}
      role="status"
      aria-live="polite"
      aria-label="Chargement du tableau..."
    >
      <div className="bg-card border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] overflow-hidden">
        {showHeader && (
          <div className="bg-muted/50 border-b border-[#E2E4E6] dark:border-[#30363D] px-4 py-3">
            <div className="flex items-center gap-4">
              {Array.from({ length: columns }).map((_, i) => (
                <Skeleton
                  key={i}
                  variant="line"
                  className="h-4"
                  width={i === 0 ? '30%' : `${Math.floor(70 / (columns - 1))}%`}
                />
              ))}
            </div>
          </div>
        )}
        <div className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={rowIndex} className="px-4 py-3">
              <div className="flex items-center gap-4">
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <Skeleton
                    key={colIndex}
                    variant="line"
                    className="h-5"
                    width={colIndex === 0 ? '30%' : `${Math.floor(70 / (columns - 1))}%`}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function TableRowSkeleton({ columns = 5 }: { columns?: number }) {
  return (
    <div className="px-4 py-3 flex items-center gap-4" role="status">
      {Array.from({ length: columns }).map((_, i) => (
        <Skeleton
          key={i}
          variant="line"
          className="h-5"
          width={i === 0 ? '30%' : `${Math.floor(70 / (columns - 1))}%`}
        />
      ))}
    </div>
  )
}

interface TableSkeletonWithFiltersProps extends TableSkeletonProps {
  showFilters?: boolean
  showSearch?: boolean
}

export function TableSkeletonWithFilters({
  columns = 5,
  rows = 10,
  showFilters = true,
  showSearch = true,
}: TableSkeletonWithFiltersProps) {
  return (
    <div className="space-y-4" role="status" aria-live="polite">
      {(showFilters || showSearch) && (
        <div className="flex items-center justify-between gap-4">
          {showSearch && (
            <Skeleton variant="rectangle" className="w-64 h-10" />
          )}
          {showFilters && (
            <div className="flex gap-2">
              <Skeleton variant="rectangle" className="w-24 h-10" />
              <Skeleton variant="rectangle" className="w-24 h-10" />
            </div>
          )}
        </div>
      )}
      <TableSkeleton columns={columns} rows={rows} />
    </div>
  )
}
