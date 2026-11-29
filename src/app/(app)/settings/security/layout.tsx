'use client'

/**
 * Layout simple pour les pages Security Settings
 * Les pages enfants sont wrappees dans une section dediee
 */
export default function SecuritySettingsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <section className="security-settings">
      {children}
    </section>
  )
}
