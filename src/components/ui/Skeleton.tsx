import { cn } from '@/lib/utils/cn'

interface SkeletonProps {
  className?: string
  variant?: 'line' | 'circle' | 'rectangle'
  width?: string | number
  height?: string | number
}

export function Skeleton({
  className,
  variant = 'line',
  width,
  height,
}: SkeletonProps) {
  const baseClasses = 'animate-pulse bg-foreground/5 dark:bg-foreground/10'

  const variantClasses = {
    line: 'h-4 rounded-[10px]',
    circle: 'rounded-full',
    rectangle: 'rounded-[14px]',
  }

  const style: React.CSSProperties = {}
  if (width) style.width = typeof width === 'number' ? `${width}px` : width
  if (height) style.height = typeof height === 'number' ? `${height}px` : height

  return (
    <div
      className={cn(baseClasses, variantClasses[variant], className)}
      style={style}
      role="status"
      aria-label="Chargement..."
    />
  )
}

export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn('space-y-2', className)} role="status" aria-live="polite">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant="line"
          className={i === lines - 1 ? 'w-3/4' : 'w-full'}
        />
      ))}
    </div>
  )
}
