import { DemoPlaceholder } from '@/components/demo/DemoPlaceholder'

export default function DemoTicketsPage() {
  return (
    <DemoPlaceholder
      title="Tickets"
      description="Gerez le support client"
      icon="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
      features={[
        "Systeme de ticketing integre",
        "Priorites et SLA",
        "Attribution automatique",
        "Base de connaissances",
      ]}
    />
  )
}
