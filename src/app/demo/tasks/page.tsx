import { DemoPlaceholder } from '@/components/demo/DemoPlaceholder'

export default function DemoTasksPage() {
  return (
    <DemoPlaceholder
      title="Taches"
      description="Suivez vos actions commerciales"
      icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
      features={[
        "Gestion des rappels",
        "Attribution aux membres",
        "Priorites et deadlines",
        "Synchronisation calendrier",
      ]}
    />
  )
}
