import { DemoPlaceholder } from '@/components/demo/DemoPlaceholder'

export default function DemoSequencesPage() {
  return (
    <DemoPlaceholder
      title="Sequences"
      description="Automatisez vos follow-ups"
      icon="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      features={[
        "Sequences email automatiques",
        "Conditions et branchements",
        "A/B testing integre",
        "Statistiques detaillees",
      ]}
    />
  )
}
