import { DemoPlaceholder } from '@/components/demo/DemoPlaceholder'

export default function DemoBaseEntreprisesPage() {
  return (
    <DemoPlaceholder
      title="Base B2B"
      description="Accedez a des millions d'entreprises francaises"
      icon="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
      features={[
        "Base INSEE complete",
        "Filtres par secteur, taille, CA",
        "Enrichissement automatique",
        "Export vers vos campagnes",
      ]}
    />
  )
}
