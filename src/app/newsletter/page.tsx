import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'
import { Mail, Lightbulb, Sparkles, FileText, ShieldCheck, Clock, X } from 'lucide-react'

export const metadata = {
  title: 'Newsletter | urcrm',
  description: 'Recevez nos conseils de prospection, actualités produit et ressources gratuites chaque semaine.',
}

export default function NewsletterPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] flex items-center justify-center shadow-lg shadow-[#7C3AED]/20 group-hover:shadow-xl group-hover:shadow-[#7C3AED]/30 transition-all duration-300">
              <Logo size="sm" color="white" animated />
            </div>
            <div className="flex flex-col">
              <LogoText className="text-xl" />
              <span className="text-[9px] text-[#6B7280] dark:text-[#8B949E] tracking-wide">Our CRM is Your CRM.</span>
            </div>
          </Link>

          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/auth/login"
              className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors"
            >
              Connexion
            </Link>
            <Link
              href="/auth/register"
              className="px-4 py-2 text-sm font-medium text-white bg-[#17191F] dark:bg-white dark:text-[#17191F] rounded-[10px] hover:bg-[#2D3039] dark:hover:bg-[#E2E4E6] transition-colors"
            >
              Commencer
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero avec mascotte */}
      <section className="pt-20 pb-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-start gap-8">
            {/* Mascotte - left side */}
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="newsletter" size="2xl" animate={false} />
            </div>
            {/* Contenu - right side */}
            <div className="flex-1">
              <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
                Restez informé
              </h1>
              <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl leading-relaxed">
                Recevez nos conseils de prospection, actualités produit et ressources gratuites chaque semaine
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire d'inscription */}
      <section className="pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-[20px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-[14px] bg-[#7C3AED]/10 text-[#7C3AED] mb-4">
                <Mail className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-4">
                Inscrivez-vous à notre newsletter
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6]">
                Rejoignez +2000 professionnels qui améliorent leur prospection
              </p>
            </div>

            <form className="max-w-md mx-auto space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#0D0F14] dark:text-white mb-2">
                  Adresse email professionnelle
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 text-[#0D0F14] dark:text-white bg-white dark:bg-[#0D0F14] border border-[#E2E4E6] dark:border-[#2D3039] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-all"
                  placeholder="vous@entreprise.fr"
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 text-base font-semibold text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-all shadow-lg shadow-[#7C3AED]/30"
              >
                S&apos;inscrire
              </button>

              <p className="text-xs text-center text-[#4E525A] dark:text-[#9BA0A6]">
                En vous inscrivant, vous acceptez de recevoir nos emails. Vous pouvez vous désabonner à tout moment.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Ce que vous recevrez */}
      <section className="pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-4">
              Ce que vous recevrez
            </h2>
            <p className="text-[#4E525A] dark:text-[#9BA0A6]">
              Du contenu de qualité, directement dans votre boîte mail
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Conseils pratiques */}
            <div className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-[10px] bg-[#7C3AED]/10 text-[#7C3AED] mb-4">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-2">
                  Conseils pratiques
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                  Stratégies de prospection testées et approuvées par nos clients
                </p>
              </div>
            </div>

            {/* Nouveautés produit */}
            <div className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-[10px] bg-[#7C3AED]/10 text-[#7C3AED] mb-4">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-2">
                  Nouveautés produit
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                  Soyez les premiers informés des nouvelles fonctionnalités
                </p>
              </div>
            </div>

            {/* Ressources gratuites */}
            <div className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-[10px] bg-[#7C3AED]/10 text-[#7C3AED] mb-4">
                  <FileText className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-2">
                  Ressources gratuites
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                  Templates, guides et checklists exclusives
                </p>
              </div>
            </div>

            {/* Pas de spam */}
            <div className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-[10px] bg-[#7C3AED]/10 text-[#7C3AED] mb-4">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-2">
                  Pas de spam
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                  1 email par semaine maximum, désabonnement en 1 clic
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Derniers articles */}
      <section className="pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-2">
                Derniers articles
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6]">
                Découvrez nos publications récentes
              </p>
            </div>
            <Link
              href="/blog"
              className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED] hover:underline"
            >
              Voir tous les articles
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Comment automatiser votre prospection B2B',
                excerpt: 'Découvrez les meilleures pratiques pour gagner du temps tout en augmentant vos taux de conversion.',
                date: '5 décembre 2026',
                slug: 'automatiser-prospection-b2b',
              },
              {
                title: 'Les 10 erreurs à éviter en prospection commerciale',
                excerpt: 'Évitez ces pièges courants qui nuisent à vos performances et apprenez comment les corriger.',
                date: '28 novembre 2026',
                slug: 'erreurs-prospection-commerciale',
              },
              {
                title: 'Prospection multicanal : le guide complet',
                excerpt: 'Email, téléphone, LinkedIn... Comment orchestrer une stratégie multicanal efficace.',
                date: '21 novembre 2026',
                slug: 'guide-prospection-multicanal',
              },
            ].map((article, idx) => (
              <Link
                key={idx}
                href={`/blog/${article.slug}`}
                className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="relative">
                  <div className="flex items-center gap-2 text-xs text-[#4E525A] dark:text-[#9BA0A6] mb-3">
                    <Clock className="w-4 h-4" />
                    {article.date}
                  </div>
                  <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-3 group-hover:text-[#7C3AED] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] mb-4">
                    {article.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED]">
                    Lire l&apos;article
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED] hover:underline"
            >
              Voir tous les articles
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Garanties */}
      <section className="pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-[20px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 md:p-12">
            <h2 className="text-2xl font-bold text-[#0D0F14] dark:text-white mb-8 text-center">
              Nos garanties
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-[10px] bg-[#7C3AED]/10 text-[#7C3AED] mb-4">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
                  RGPD
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                  Vos données ne sont jamais vendues ni partagées avec des tiers
                </p>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-[10px] bg-[#7C3AED]/10 text-[#7C3AED] mb-4">
                  <Clock className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
                  Fréquence
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                  1 email par semaine maximum. Pas de harcèlement commercial
                </p>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-[10px] bg-[#7C3AED]/10 text-[#7C3AED] mb-4">
                  <X className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
                  Désabonnement
                </h3>
                <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                  En 1 clic à tout moment, sans justification ni relance
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-[20px] border border-[#E2E4E6] dark:border-[#2D3039] bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] p-12 text-center">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Prêt à transformer votre prospection ?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Essayez urcrm gratuitement pendant 14 jours. Aucune carte bancaire requise.
              </p>
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] bg-white rounded-[10px] hover:bg-[#F5F7F9] transition-all shadow-lg"
              >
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
                <li>
                  <Link href="/#features" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Fonctionnalités
                  </Link>
                </li>
                <li>
                  <Link href="/#pricing" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Tarifs
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Ressources</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/blog" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/newsletter" className="text-sm text-[#7C3AED] font-medium">
                    Newsletter
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Légal</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/terms" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    CGU
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Confidentialité
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">urcrm</h4>
              <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                La solution de prospection commerciale B2B pour PME françaises.
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-[#E2E4E6] dark:border-[#2D3039]">
            <p className="text-sm text-[#9BA0A6] dark:text-[#4E525A] text-center">
              © 2026 urcrm. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
