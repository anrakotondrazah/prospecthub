import { cn } from '@/lib/utils/cn'

interface SkeletonProps {
  className?: string
  variant?: 'line' | 'rectangle' | 'circle'
  style?: React.CSSProperties
}

export function Skeleton({ className, variant = 'line', style }: SkeletonProps) {
  const variantStyles = {
    line: 'h-4 rounded',
    rectangle: 'rounded-[10px]',
    circle: 'rounded-full',
  }

  return (
    <div
      className={cn(
        'bg-foreground/5 dark:bg-foreground/10 animate-pulse',
        variantStyles[variant],
        className
      )}
      style={style}
    />
  )
}

interface SkeletonTextProps {
  lines?: number
  className?: string
}

export function SkeletonText({ lines = 3, className }: SkeletonTextProps) {
  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant="line"
          className={cn(
            'h-4',
            i === lines - 1 ? 'w-3/4' : 'w-full'
          )}
        />
      ))}
    </div>
  )
}
