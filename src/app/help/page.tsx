import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Centre d\'aide | urcrm',
  description: 'Trouvez de l\'aide pour utiliser urcrm. Guides, tutoriels et support.',
}

const categories = [
  {
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'Demarrage rapide',
    description: 'Premiers pas avec urcrm',
    articles: ['Creer votre compte', 'Configurer votre organisation', 'Importer vos premiers leads'],
  },
  {
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    title: 'Gestion des leads',
    description: 'Rechercher, filtrer et organiser',
    articles: ['Recherche avancee', 'Systeme de credits', 'Exporter vos donnees'],
  },
  {
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    title: 'Tableaux de bord',
    description: 'Analyser vos performances',
    articles: ['KPIs et metriques', 'Rapports personnalises', 'Objectifs d\'equipe'],
  },
  {
    icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
    title: 'Parametres',
    description: 'Configurer votre compte',
    articles: ['Profil utilisateur', 'Securite et 2FA', 'Notifications'],
  },
  {
    icon: 'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    title: 'API & Integrations',
    description: 'Connecter vos outils',
    articles: ['Introduction a l\'API', 'Webhooks', 'Integrations Zapier/n8n'],
  },
  {
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
    title: 'Securite & Confidentialite',
    description: 'Proteger vos donnees',
    articles: ['Chiffrement des donnees', 'Conformite RGPD', 'Supprimer mon compte'],
  },
]

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0D0F14]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo size="md" />
            <span className="text-xl font-semibold text-[#0D0F14] dark:text-white">urcrm</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
              Connexion
            </Link>
            <Link href="/auth/register" className="px-4 py-2 text-sm font-medium text-white bg-[#17191F] dark:bg-white dark:text-[#17191F] rounded-[10px] hover:bg-[#2D3039] dark:hover:bg-[#E2E4E6] transition-colors">
              Commencer
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-6 relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block opacity-80">
          <Mascot type="help" size="xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
            Centre d&apos;aide
          </h1>
          <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto leading-relaxed mb-8">
            Comment pouvons-nous vous aider aujourd&apos;hui ?
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto">
            <div className="relative">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9BA0A6]">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Recherche bientot disponible..."
                disabled
                className="w-full pl-12 pr-4 py-4 rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white dark:bg-[#17191F] text-[#0D0F14] dark:text-white placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, i) => (
              <div key={i} className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] hover:shadow-lg transition-all group">
                <div className="w-12 h-12 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={cat.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2 group-hover:text-[#7C3AED] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] mb-4">
                  {cat.description}
                </p>
                <ul className="space-y-2">
                  {cat.articles.map((article, j) => (
                    <li key={j}>
                      <Link href="/faq" className="text-sm text-[#7C3AED] hover:underline flex items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M9 18l6-6-6-6" />
                        </svg>
                        {article}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <Link href="/faq" className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] hover:shadow-lg transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-[#0D0F14] dark:text-white">FAQ</h3>
                <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">Questions frequemment posees</p>
              </div>
            </Link>
            <Link href="/contact" className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] hover:shadow-lg transition-all flex items-center gap-4">
              <div className="w-12 h-12 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center flex-shrink-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2">
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-[#0D0F14] dark:text-white">Contacter le support</h3>
                <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">Notre equipe repond sous 24h</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-[20px] border border-[#E2E4E6] dark:border-[#2D3039] bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] p-12 text-center">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Besoin d&apos;aide personnalisee ?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Notre equipe support est disponible du lundi au vendredi, 9h-18h.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] bg-white rounded-[10px] hover:bg-[#F5F7F9] transition-all shadow-lg">
                Ouvrir un ticket
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E2E4E6] dark:border-[#2D3039] py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Ressources</h4>
              <ul className="space-y-2">
                <li><Link href="/help" className="text-sm text-[#7C3AED] font-medium">Centre d&apos;aide</Link></li>
                <li><Link href="/docs" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Documentation</Link></li>
                <li><Link href="/faq" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Entreprise</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">A propos</Link></li>
                <li><Link href="/contact" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="/legal" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Mentions legales</Link></li>
                <li><Link href="/privacy" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Confidentialite</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">urcrm</h4>
              <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">La solution de prospection B2B pour PME francaises.</p>
            </div>
          </div>
          <div className="pt-8 border-t border-[#E2E4E6] dark:border-[#2D3039]">
            <p className="text-sm text-[#9BA0A6] text-center">© 2026 urcrm. Tous droits reserves.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
