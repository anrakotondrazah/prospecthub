import { DemoPlaceholder } from '@/components/demo/DemoPlaceholder'

export default function DemoAutomationsPage() {
  return (
    <DemoPlaceholder
      title="Automations"
      description="Automatisez vos workflows"
      icon="M13 10V3L4 14h7v7l9-11h-7z"
      features={[
        "Workflows visuels",
        "Declencheurs personnalises",
        "Actions conditionnelles",
        "Integrations tierces",
      ]}
    />
  )
}
