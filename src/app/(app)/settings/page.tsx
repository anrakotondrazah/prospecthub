import { redirect } from 'next/navigation'

/**
 * Page de redirection Settings
 * Redirige automatiquement vers /settings/account/profile
 */
export default function SettingsPage() {
  redirect('/settings/account/profile')
}
