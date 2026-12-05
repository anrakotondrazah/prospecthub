import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Documentation | urcrm',
  description: 'Documentation technique de l\'API urcrm.',
}

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0D0F14]">
      <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo size="md" />
            <span className="text-xl font-semibold text-[#0D0F14] dark:text-white">urcrm</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Connexion</Link>
            <Link href="/auth/register" className="px-4 py-2 text-sm font-medium text-white bg-[#17191F] dark:bg-white dark:text-[#17191F] rounded-[10px] hover:bg-[#2D3039] dark:hover:bg-[#E2E4E6] transition-colors">Commencer</Link>
          </div>
        </div>
      </nav>

      <section className="pt-20 pb-16 px-6 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block opacity-80">
          <Mascot type="docs" size="xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <h1 className="text-[36px] sm:text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">Documentation</h1>
          <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto leading-relaxed">Tout ce dont vous avez besoin pour integrer urcrm.</p>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
            <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-6">Demarrage rapide</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-[#0D0F14] dark:text-white mb-2">1. Obtenez votre cle API</h3>
                <p className="text-[#4E525A] dark:text-[#9BA0A6]">La generation de cles API sera disponible prochainement. <Link href="/contact" className="text-[#7C3AED] hover:underline">Contactez-nous</Link> pour un acces anticipe.</p>
              </div>
              <div>
                <h3 className="font-semibold text-[#0D0F14] dark:text-white mb-2">2. Premier appel</h3>
                <div className="bg-[#0D0F14] rounded-[10px] p-4 overflow-x-auto">
                  <pre className="text-sm text-[#E6EDF3]">{`curl -X GET "https://api.urcrm.fr/v1/leads" \\
  -H "Authorization: Bearer YOUR_API_KEY"`}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-6">Endpoints</h2>
          <div className="space-y-4">
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-1 rounded text-xs font-mono font-medium bg-[#147A3A]/10 text-[#147A3A]">GET</span>
                <code className="text-sm font-mono text-[#0D0F14] dark:text-white">/v1/leads</code>
              </div>
              <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">Liste tous les leads.</p>
            </div>
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="px-2 py-1 rounded text-xs font-mono font-medium bg-[#1565C0]/10 text-[#1565C0]">POST</span>
                <code className="text-sm font-mono text-[#0D0F14] dark:text-white">/v1/leads/:id/reveal</code>
              </div>
              <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">Revele les coordonnees (1 credit).</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E2E4E6] dark:border-[#2D3039] py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-[#9BA0A6]">© 2026 urcrm. Tous droits reserves.</p>
        </div>
      </footer>
    </div>
  )
}
