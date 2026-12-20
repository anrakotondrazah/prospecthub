import { DemoPlaceholder } from '@/components/demo/DemoPlaceholder'

export default function DemoTemplatesPage() {
  return (
    <DemoPlaceholder
      title="Templates"
      description="Creez des modeles reutilisables"
      icon="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      features={[
        "Templates email personnalisables",
        "Variables dynamiques",
        "Bibliotheque partagee",
        "Statistiques par template",
      ]}
    />
  )
}
