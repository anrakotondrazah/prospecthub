import { Metadata } from 'next'
import { SettingsLayout, SettingsSidebar } from '@/components/settings'

export const metadata: Metadata = {
  title: 'Parametres | ProspectHub',
}

/**
 * Layout principal des pages Settings
 * Wrap toutes les pages avec SettingsLayout + SettingsSidebar
 */
export default function SettingsRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SettingsLayout sidebar={<SettingsSidebar />}>
      {children}
    </SettingsLayout>
  )
}
