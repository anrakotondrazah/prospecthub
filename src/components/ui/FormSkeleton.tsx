import { Skeleton } from './Skeleton'

interface FormSkeletonProps {
  fields?: number
  showTitle?: boolean
  showButtons?: boolean
  className?: string
}

export function FormSkeleton({
  fields = 4,
  showTitle = true,
  showButtons = true,
  className,
}: FormSkeletonProps) {
  return (
    <div
      className={`bg-card border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-6 ${className || ''}`}
      role="status"
      aria-live="polite"
      aria-label="Chargement du formulaire..."
    >
      {showTitle && (
        <Skeleton variant="line" className="h-7 w-48 mb-6" />
      )}
      <div className="space-y-5">
        {Array.from({ length: fields }).map((_, i) => (
          <FormFieldSkeleton key={i} />
        ))}
      </div>
      {showButtons && (
        <div className="flex gap-3 mt-6 pt-6 border-t border-[#E2E4E6] dark:border-[#30363D]">
          <Skeleton variant="rectangle" className="h-10 w-32" />
          <Skeleton variant="rectangle" className="h-10 w-24" />
        </div>
      )}
    </div>
  )
}

export function FormFieldSkeleton({ wide = false }: { wide?: boolean }) {
  return (
    <div className="space-y-2">
      <Skeleton variant="line" className="h-4 w-24" />
      <Skeleton
        variant="rectangle"
        className={`h-10 ${wide ? 'w-full' : 'w-full max-w-md'}`}
      />
    </div>
  )
}

const formGridColsClasses: Record<number, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
}

export function FormRowSkeleton({ columns = 2 }: { columns?: 1 | 2 | 3 | 4 }) {
  const colClass = formGridColsClasses[columns] || 'md:grid-cols-2'
  return (
    <div className={`grid grid-cols-1 ${colClass} gap-4`}>
      {Array.from({ length: columns }).map((_, i) => (
        <FormFieldSkeleton key={i} />
      ))}
    </div>
  )
}

export function SettingsFormSkeleton() {
  return (
    <div
      className="space-y-8"
      role="status"
      aria-live="polite"
    >
      <div className="space-y-2">
        <Skeleton variant="line" className="h-8 w-64" />
        <Skeleton variant="line" className="h-4 w-96" />
      </div>
      <div className="bg-card border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-6">
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0">
              <div className="space-y-1">
                <Skeleton variant="line" className="h-5 w-32" />
                <Skeleton variant="line" className="h-4 w-48" />
              </div>
              <Skeleton variant="rectangle" className="h-6 w-12 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
