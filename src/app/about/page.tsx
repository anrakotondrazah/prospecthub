import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'A propos | urcrm',
  description: 'Decouvrez urcrm, la solution de prospection B2B pour PME francaises. Notre mission, notre equipe et nos valeurs.',
}

export default function AboutPage() {
  const team = [
    {
      name: 'Andry Eudes RAHARISON',
      role: 'Fondateur & CEO',
      description: 'Ingenieur en automatisation IA avec 10+ ans d\'experience en developpement full-stack.',
    },
  ]

  const values = [
    {
      icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      title: 'Transparence',
      description: 'Donnees sourcees et verifiees. Vous savez toujours d\'ou viennent vos leads.',
    },
    {
      icon: 'M13 10V3L4 14h7v7l9-11h-7z',
      title: 'Simplicite',
      description: 'Interface intuitive, prise en main immediate. Pas de formation necessaire.',
    },
    {
      icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
      title: 'Securite',
      description: 'Donnees hebergees en France, conformite RGPD native.',
    },
    {
      icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
      title: 'Proximite',
      description: 'Support reactif et personnalise. Nous sommes la quand vous avez besoin.',
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-[#0D0F14]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo size="md" />
            <span className="text-xl font-semibold text-[#0D0F14] dark:text-white">urcrm</span>
          </Link>
          <div className="hidden sm:flex items-center gap-3">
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
          <Mascot type="about" size="xl" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative">
          <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
            A propos de urcrm
          </h1>
          <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto leading-relaxed">
            La prospection B2B simplifiee pour les PME francaises.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                Notre mission
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                urcrm est ne d&apos;un constat simple : les PME francaises perdent un temps precieux a chercher des leads fiables dans des fichiers obsoletes.
              </p>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                Notre mission est de fournir aux commerciaux des donnees fraiches, verifiees et enrichies automatiquement - pour qu&apos;ils puissent se concentrer sur ce qu&apos;ils font de mieux : vendre.
              </p>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 text-center">
                <p className="text-[48px] font-bold text-[#7C3AED]">50K+</p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6]">Entreprises verifiees</p>
              </div>
              <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 text-center">
                <p className="text-[48px] font-bold text-[#7C3AED]">150+</p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6]">Commerciaux actifs</p>
              </div>
              <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 text-center">
                <p className="text-[48px] font-bold text-[#7C3AED]">99.9%</p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6]">Uptime</p>
              </div>
            </div>

            {/* Values */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-6">
                Nos valeurs
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {values.map((value, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center flex-shrink-0">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={value.icon} />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0D0F14] dark:text-white mb-1">{value.title}</h3>
                      <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Team */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-6">
                L&apos;equipe
              </h2>
              <div className="space-y-6">
                {team.map((member, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center text-white text-xl font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0D0F14] dark:text-white">{member.name}</h3>
                      <p className="text-sm text-[#7C3AED]">{member.role}</p>
                      <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] mt-1">{member.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
                Rejoignez l&apos;aventure
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Essayez urcrm gratuitement et decouvrez une nouvelle facon de prospecter.
              </p>
              <Link href="/auth/register" className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] bg-white rounded-[10px] hover:bg-[#F5F7F9] transition-all shadow-lg">
                Commencer gratuitement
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
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Produit</h4>
              <ul className="space-y-2">
                <li><Link href="/#features" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Fonctionnalites</Link></li>
                <li><Link href="/#pricing" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Tarifs</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Entreprise</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-sm text-[#7C3AED] font-medium">A propos</Link></li>
                <li><Link href="/contact" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/careers" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">Carrieres</Link></li>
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
