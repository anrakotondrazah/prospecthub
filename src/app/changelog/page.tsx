import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Changelog | urcrm',
  description: 'Decouvrez les dernieres mises a jour et ameliorations de urcrm.',
}

const releases = [
  {
    version: '2.4.0',
    date: '5 decembre 2026',
    type: 'feature',
    title: 'Systeme de rendez-vous integre',
    changes: [
      'Nouveau module de prise de rendez-vous avec calendrier',
      'Synchronisation Google Calendar et Outlook',
      'Pages de reservation publiques personnalisables',
      'Rappels automatiques par email',
    ],
  },
  {
    version: '2.3.0',
    date: '28 novembre 2026',
    type: 'feature',
    title: 'Formulaires personnalises',
    changes: [
      'Createur de formulaires drag-and-drop',
      'Integration avec le pipeline de leads',
      'Validation et logique conditionnelle',
      'Export des reponses en CSV',
    ],
  },
  {
    version: '2.2.1',
    date: '20 novembre 2026',
    type: 'fix',
    title: 'Corrections et ameliorations',
    changes: [
      'Correction du bug d\'export CSV sur gros volumes',
      'Amelioration des performances du tableau de bord',
      'Fix du dark mode sur les graphiques',
    ],
  },
]

export default function ChangelogPage() {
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
          <Mascot type="changelog" size="xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">Changelog</h1>
          <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto leading-relaxed">Suivez les evolutions de urcrm.</p>
        </div>
      </section>

      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          {releases.map((release, i) => (
            <div key={i} className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <div className="flex items-center gap-4 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${release.type === 'feature' ? 'bg-[#7C3AED]/10 text-[#7C3AED]' : 'bg-[#147A3A]/10 text-[#147A3A]'}`}>
                  {release.type === 'feature' ? 'Nouveaute' : 'Correction'}
                </span>
                <span className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">v{release.version} - {release.date}</span>
              </div>
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">{release.title}</h2>
              <ul className="space-y-2">
                {release.changes.map((change, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" className="flex-shrink-0 mt-0.5"><polyline points="20 6 9 17 4 12" /></svg>
                    <span className="text-[#4E525A] dark:text-[#9BA0A6]">{change}</span>
                  </li>
                ))}
              </ul>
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
