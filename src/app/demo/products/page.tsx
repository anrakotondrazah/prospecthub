import { DemoPlaceholder } from '@/components/demo/DemoPlaceholder'

export default function DemoProductsPage() {
  return (
    <DemoPlaceholder
      title="Produits"
      description="Gerez votre catalogue produits et services"
      icon="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
      features={[
        "Catalogue produits/services",
        "Prix et remises",
        "Categories et tags",
        "Integration devis automatique",
      ]}
    />
  )
}
