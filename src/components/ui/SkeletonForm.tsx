import { Skeleton } from './Skeleton'

interface SkeletonFormProps {
  fields?: number
  hasSubmitButton?: boolean
}

export function SkeletonForm({ fields = 4, hasSubmitButton = true }: SkeletonFormProps) {
  return (
    <div className="space-y-6" role="status" aria-label="Chargement du formulaire...">
      {Array.from({ length: fields }).map((_, i) => (
        <div key={i} className="space-y-2">
          <Skeleton variant="line" className="w-24 h-4" />
          <Skeleton variant="rectangle" className="w-full h-10" />
        </div>
      ))}
      {hasSubmitButton && <Skeleton variant="rectangle" className="w-32 h-10" />}
    </div>
  )
}

export function SkeletonSettingsSection() {
  return (
    <div className="space-y-6" role="status" aria-live="polite">
      <div className="space-y-2">
        <Skeleton variant="line" className="w-48 h-6" />
        <Skeleton variant="line" className="w-96 max-w-full h-4" />
      </div>
      <div className="rounded-[14px] border border-border p-6">
        <SkeletonForm fields={3} />
      </div>
    </div>
  )
}
