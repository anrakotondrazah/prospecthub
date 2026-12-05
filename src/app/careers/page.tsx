import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Carrieres | urcrm',
  description: 'Rejoignez l\'equipe urcrm. Decouvrez nos offres d\'emploi.',
}

const openings = [
  { title: 'Developpeur Full-Stack Senior', type: 'CDI', location: 'Remote' },
  { title: 'Customer Success Manager', type: 'CDI', location: 'Paris / Remote' },
  { title: 'Growth Marketing Manager', type: 'CDI', location: 'Remote' },
]

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0D0F14]">
      <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo size="md" />
            <span className="text-xl font-semibold text-[#0D0F14] dark:text-white">urcrm</span>
          </Link>
          <div className="hidden sm:flex items-center gap-3">
            <Link href="/auth/login" className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Connexion</Link>
            <Link href="/auth/register" className="px-4 py-2 text-sm font-medium text-white bg-[#17191F] dark:bg-white dark:text-[#17191F] rounded-[10px] hover:bg-[#2D3039] dark:hover:bg-[#E2E4E6] transition-colors">Commencer</Link>
          </div>
        </div>
      </nav>

      <section className="pt-20 pb-16 px-6 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block opacity-80">
          <Mascot type="careers" size="xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">Rejoignez l&apos;aventure</h1>
          <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto leading-relaxed">Construisez avec nous le futur de la prospection B2B.</p>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {openings.map((job, i) => (
            <div key={i} className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] hover:shadow-lg transition-all">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h3 className="font-semibold text-[#0D0F14] dark:text-white">{job.title}</h3>
                <span className="px-2 py-1 rounded text-xs font-medium bg-[#7C3AED]/10 text-[#7C3AED]">{job.type}</span>
                <span className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">{job.location}</span>
              </div>
              <Link href="/contact" className="inline-flex items-center gap-2 text-[#7C3AED] font-medium hover:underline">
                Postuler
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Link>
            </div>
          ))}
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
