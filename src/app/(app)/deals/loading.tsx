import { TableSkeletonWithFilters } from '@/components/ui/TableSkeleton'
import { Skeleton } from '@/components/ui/Skeleton'

export default function DealsLoading() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <Skeleton variant="line" className="w-28 h-8" />
        <Skeleton variant="rectangle" className="w-36 h-10" />
      </div>
      <TableSkeletonWithFilters columns={6} rows={10} />
    </div>
  )
}
