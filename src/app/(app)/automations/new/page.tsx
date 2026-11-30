import { redirect } from 'next/navigation'

/**
 * Page /automations/new
 * Redirige vers la liste des automations avec le parametre ?create=true
 * qui ouvre automatiquement le modal de creation.
 */
export default function NewAutomationPage() {
  redirect('/automations?create=true')
}
