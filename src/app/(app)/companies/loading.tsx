import { TableSkeletonWithFilters } from '@/components/ui/TableSkeleton'
import { Skeleton } from '@/components/ui/Skeleton'

export default function CompaniesLoading() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <Skeleton variant="line" className="w-40 h-8" />
        <Skeleton variant="rectangle" className="w-44 h-10" />
      </div>
      <TableSkeletonWithFilters columns={5} rows={10} />
    </div>
  )
}
