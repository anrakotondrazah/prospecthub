import { SkeletonCardGrid } from '@/components/ui/SkeletonCard'
import { Skeleton } from '@/components/ui/Skeleton'

export default function TemplatesLoading() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <Skeleton variant="line" className="w-36 h-8" />
        <Skeleton variant="rectangle" className="w-44 h-10" />
      </div>
      <SkeletonCardGrid count={6} cols={3} />
    </div>
  )
}
