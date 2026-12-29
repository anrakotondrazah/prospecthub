import { Skeleton, SkeletonText } from './Skeleton'

export function SkeletonCard() {
  return (
    <div
      className="rounded-[14px] border border-border p-4 space-y-3"
      role="status"
      aria-label="Chargement de la carte..."
    >
      <Skeleton variant="line" className="w-1/3 h-5" />
      <SkeletonText lines={2} />
      <div className="flex gap-2 pt-2">
        <Skeleton variant="rectangle" className="w-20 h-8" />
        <Skeleton variant="rectangle" className="w-20 h-8" />
      </div>
    </div>
  )
}

interface SkeletonCardGridProps {
  count?: number
  cols?: 2 | 3 | 4
}

export function SkeletonCardGrid({ count = 6, cols = 3 }: SkeletonCardGridProps) {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  }

  return (
    <div className={`grid ${gridCols[cols]} gap-4`} role="status" aria-live="polite">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}
