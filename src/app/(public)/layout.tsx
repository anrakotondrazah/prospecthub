import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Réserver un créneau',
  description: 'Réservez un créneau de rendez-vous',
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#F5F7F9] dark:bg-[#0D1117]">
      {/* Header */}
      <header className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border-b border-black/[0.08] dark:border-[#30363D]">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <h1 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            ProspectHub
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="mt-16 py-6 border-t border-black/[0.08] dark:border-[#30363D]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
            Propulsé par <span className="font-medium text-[#7C3AED]">ProspectHub</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
