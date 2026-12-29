import { SkeletonSettingsSection } from '@/components/ui/SkeletonForm'
import { Skeleton } from '@/components/ui/Skeleton'

export default function SettingsLoading() {
  return (
    <div className="p-6 space-y-6">
      <Skeleton variant="line" className="w-40 h-8" />
      <SkeletonSettingsSection />
      <SkeletonSettingsSection />
    </div>
  )
}
