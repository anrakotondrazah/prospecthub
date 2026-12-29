import { Skeleton } from './Skeleton'

interface CardSkeletonProps {
  showImage?: boolean
  showActions?: boolean
  className?: string
}

export function CardSkeleton({
  showImage = false,
  showActions = true,
  className,
}: CardSkeletonProps) {
  return (
    <div
      className={`bg-card border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-4 ${className || ''}`}
      role="status"
      aria-live="polite"
      aria-label="Chargement de la carte..."
    >
      {showImage && (
        <Skeleton
          variant="rectangle"
          className="w-full h-40 mb-4"
        />
      )}
      <div className="space-y-3">
        <Skeleton variant="line" className="h-6 w-3/4" />
        <Skeleton variant="line" className="h-4 w-full" />
        <Skeleton variant="line" className="h-4 w-5/6" />
      </div>
      {showActions && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-[#E2E4E6] dark:border-[#30363D]">
          <Skeleton variant="rectangle" className="h-9 w-24" />
          <Skeleton variant="rectangle" className="h-9 w-24" />
        </div>
      )}
    </div>
  )
}

const gridColsClasses: Record<number, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
}

export function CardGridSkeleton({
  count = 6,
  columns = 3,
  showImage = false,
}: {
  count?: number
  columns?: 1 | 2 | 3 | 4
  showImage?: boolean
}) {
  const colClass = gridColsClasses[columns] || 'lg:grid-cols-3'
  return (
    <div
      className={`grid gap-4 grid-cols-1 md:grid-cols-2 ${colClass}`}
      role="status"
      aria-live="polite"
    >
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} showImage={showImage} />
      ))}
    </div>
  )
}

export function DetailCardSkeleton() {
  return (
    <div
      className="bg-card border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-6 space-y-6"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-4">
        <Skeleton variant="circle" width={48} height={48} />
        <div className="flex-1 space-y-2">
          <Skeleton variant="line" className="h-6 w-48" />
          <Skeleton variant="line" className="h-4 w-32" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="space-y-1">
            <Skeleton variant="line" className="h-3 w-20" />
            <Skeleton variant="line" className="h-5 w-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
