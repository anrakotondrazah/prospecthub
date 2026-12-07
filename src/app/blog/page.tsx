import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'
import { Clock, Calendar, ArrowRight, Mail } from 'lucide-react'

export const metadata = {
  title: 'Blog | urcrm',
  description: 'Conseils, stratégies et actualités pour optimiser votre prospection B2B. Découvrez nos guides pratiques pour qualifier vos leads et améliorer votre CRM.',
}

const articles = [
  {
    title: 'Comment qualifier vos leads efficacement',
    excerpt: 'Les 5 critères essentiels pour identifier vos meilleurs prospects et ne plus perdre de temps sur des pistes froides.',
    readTime: '5 min',
    date: '12 Nov 2026',
    gradient: 'from-[#7C3AED] to-[#6D28D9]',
  },
  {
    title: 'Les 10 erreurs de prospection à éviter',
    excerpt: 'Découvrez les pièges les plus courants qui ruinent votre taux de conversion et comment les contourner.',
    readTime: '8 min',
    date: '5 Nov 2026',
    gradient: 'from-[#EC4899] to-[#DB2777]',
  },
  {
    title: 'Automatiser son CRM sans perdre le contact humain',
    excerpt: 'Trouvez le juste équilibre entre automatisation et personnalisation pour maximiser vos résultats commerciaux.',
    readTime: '6 min',
    date: '28 Oct 2026',
    gradient: 'from-[#10B981] to-[#059669]',
  },
  {
    title: 'RGPD et prospection: guide pratique',
    excerpt: 'Tout ce que vous devez savoir pour prospecter en conformité avec le RGPD sans sacrifier votre performance.',
    readTime: '10 min',
    date: '21 Oct 2026',
    gradient: 'from-[#F59E0B] to-[#D97706]',
  },
  {
    title: 'Enrichissement de données: les meilleures pratiques',
    excerpt: 'Comment compléter vos fichiers prospects avec des données fiables pour augmenter votre taux de conversion.',
    readTime: '7 min',
    date: '14 Oct 2026',
    gradient: 'from-[#3B82F6] to-[#2563EB]',
  },
  {
    title: 'De lead froid à client: le tunnel parfait',
    excerpt: 'Construisez un parcours de conversion optimisé étape par étape avec des exemples concrets et des templates.',
    readTime: '12 min',
    date: '7 Oct 2026',
    gradient: 'from-[#8B5CF6] to-[#7C3AED]',
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 h-[72px] border-b border-border bg-background/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group" aria-label="urcrm - Accueil">
            <div className="w-10 h-10 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] flex items-center justify-center shadow-lg shadow-[#7C3AED]/20 group-hover:shadow-xl group-hover:shadow-[#7C3AED]/30 transition-all duration-300">
              <Logo size="sm" color="white" animated />
            </div>
            <div className="flex flex-col">
              <LogoText className="text-xl" />
              <span className="text-[9px] text-muted-foreground/70 tracking-wide hidden sm:block">Our CRM is Your CRM.</span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden sm:flex px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/auth/login"
              className="hidden sm:flex px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Connexion
            </Link>
            <Link
              href="/auth/register"
              className="relative px-4 py-2 text-sm font-medium text-white bg-[#17191F] rounded-[10px] overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-[#7C3AED] before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full active:scale-95"
            >
              Commencer
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-[48px] md:text-[56px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
                Blog urcrm
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                Conseils, stratégies et actualités pour optimiser votre prospection
              </p>
            </div>
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="blog" size="2xl" animate={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, i) => (
              <article
                key={i}
                className="group bg-card/80 backdrop-blur-sm border border-border rounded-[14px] overflow-hidden transition-all"
              >
                {/* Image placeholder avec gradient */}
                <div className={`h-48 bg-gradient-to-br ${article.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
                  {/* Badge "Bientot" */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1.5 text-xs font-medium bg-white/95 backdrop-blur-sm text-[#4E525A] rounded-full border border-white/40">
                      Bientot
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {article.excerpt}
                  </p>

                  {/* Read more link - disabled */}
                  <div className="flex items-center gap-2 text-muted-foreground/50 font-medium">
                    <span>Lire l&apos;article</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-[20px] border border-border bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] p-12 text-center">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
            <div className="relative">
              <div className="w-16 h-16 mx-auto mb-6 rounded-[14px] bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Recevez nos conseils chaque semaine
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Inscrivez-vous à notre newsletter pour recevoir nos meilleurs articles, études de cas et ressources gratuites directement dans votre boîte mail.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 rounded-[10px] text-gray-900 bg-white border-0 focus:outline-none focus:ring-2 focus:ring-white/50"
                  aria-label="Adresse email"
                />
                <button
                  type="button"
                  disabled
                  className="w-full sm:w-auto px-6 py-3 text-base font-semibold text-white/70 bg-white/50 rounded-[10px] cursor-not-allowed whitespace-nowrap"
                >
                  Bientôt disponible
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] flex items-center justify-center shadow-sm">
                <Logo size="sm" color="white" />
              </div>
              <LogoText className="text-base" />
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/about" className="hover:text-foreground">À propos</Link>
              <Link href="/blog" className="text-foreground font-medium">Blog</Link>
              <Link href="/guides" className="hover:text-foreground">Guides</Link>
              <Link href="/contact" className="hover:text-foreground">Contact</Link>
            </div>

            <p className="text-sm text-muted-foreground/70">
              2026 urcrm. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
