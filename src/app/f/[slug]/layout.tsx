import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Formulaire | ProspectHub',
  description: 'Remplissez ce formulaire',
}

export default function FormPublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F6F8FA] dark:bg-[#0D1117]">
      <main className="container mx-auto">{children}</main>
    </div>
  )
}
