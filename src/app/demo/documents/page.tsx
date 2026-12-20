import { DemoPlaceholder } from '@/components/demo/DemoPlaceholder'

export default function DemoDocumentsPage() {
  return (
    <DemoPlaceholder
      title="Documents"
      description="Stockez et partagez vos fichiers"
      icon="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
      features={[
        "Stockage cloud securise",
        "Partage avec tracking",
        "Versioning automatique",
        "Integration e-signature",
      ]}
    />
  )
}
