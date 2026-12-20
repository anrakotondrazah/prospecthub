import { DemoPlaceholder } from '@/components/demo/DemoPlaceholder'

export default function DemoInboxPage() {
  return (
    <DemoPlaceholder
      title="Inbox"
      description="Centralisez toutes vos conversations clients"
      icon="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"
      features={[
        "Boite de reception unifiee",
        "Emails, SMS et chat en un seul endroit",
        "Reponses automatiques intelligentes",
        "Attribution automatique aux agents",
      ]}
    />
  )
}
