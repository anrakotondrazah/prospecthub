import { Skeleton } from './Skeleton'

interface TableSkeletonProps {
  columns?: number
  rows?: number
  showHeader?: boolean
}

export function TableSkeleton({ columns = 5, rows = 10, showHeader = true }: TableSkeletonProps) {
  return (
    <div className="w-full overflow-hidden" role="status" aria-label="Chargement du tableau...">
      {showHeader && (
        <div className="flex gap-4 p-4 border-b border-border bg-muted/30">
          {Array.from({ length: columns }).map((_, i) => (
            <Skeleton key={`header-${i}`} variant="line" className="h-4 flex-1" />
          ))}
        </div>
      )}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={`row-${rowIndex}`} className="flex gap-4 p-4 border-b border-border">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton
              key={`cell-${rowIndex}-${colIndex}`}
              variant="line"
              className="h-4 flex-1"
              style={{ maxWidth: `${60 + (colIndex * 10) % 40}%` }}
            />
          ))}
        </div>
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
      <div className="rounded-[14px] border border-border overflow-hidden">
        <TableSkeleton columns={columns} rows={rows} />
      </div>
    </div>
  )
}
