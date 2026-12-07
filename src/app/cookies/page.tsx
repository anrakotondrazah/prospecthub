import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Politique Cookies | urcrm',
  description: 'Comment urcrm utilise les cookies et comment gérer vos préférences.',
}

export default function CookiesPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo size="md" />
            <span className="text-xl font-semibold text-[#0D0F14] dark:text-white">urcrm</span>
          </Link>

          <div className="flex items-center gap-3">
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

      {/* Hero - clean, no mascot */}
      <section className="pt-20 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
            Politique Cookies
          </h1>
          <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto leading-relaxed">
            Dernière mise à jour : 5 décembre 2026
          </p>
        </div>
      </section>

      {/* Content - with mascot */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Mascot + intro - asymmetric layout (mascot left) */}
          <div className="flex flex-col md:flex-row items-start gap-8 mb-12">
            {/* Mascot - left side */}
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="cookies" size="2xl" animate={false} />
            </div>
            <div className="flex-1">
              <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                Cette page explique comment urcrm utilise les cookies et technologies similaires pour améliorer votre expérience.
              </p>
            </div>
          </div>
          <div className="space-y-8">
            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                1. Qu&apos;est-ce qu&apos;un cookie ?
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, smartphone, tablette) lors de la visite d&apos;un site web.
              </p>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                Il permet au site de reconnaître votre navigateur et de mémoriser certaines informations (préférences, langue, session).
              </p>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                2. Types de cookies utilisés
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                urcrm utilise uniquement des cookies essentiels au fonctionnement du service :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Cookies d&apos;authentification :</strong> maintiennent votre connexion (conserves jusqu&apos;a 400 jours ou jusqu&apos;a deconnexion)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Cookies de préférences :</strong> mémorisent votre langue et thème (clair/sombre) pour 1 an
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Cookies de sécurité :</strong> protègent contre les attaques CSRF et garantissent l&apos;intégrité des formulaires
                  </span>
                </li>
              </ul>
              <div className="mt-6 bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039]">
                <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Ce que nous n&apos;utilisons PAS :</p>
                <ul className="space-y-1">
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Cookies publicitaires (Google Ads, Facebook Pixel, etc.)</li>
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Cookies de tracking tiers (réseaux sociaux, analytics)</li>
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Cookies de profilage comportemental</li>
                </ul>
              </div>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                3. Finalités des cookies
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Maintenir votre session de connexion sécurisée</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Mémoriser vos préférences (langue, thème)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Prévenir les attaques de type CSRF (Cross-Site Request Forgery)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Garantir le bon fonctionnement de l&apos;application</span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                4. Durée de conservation
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Cookies de session :</strong> supprimés automatiquement à la fermeture du navigateur
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Cookies de préférences :</strong> conservés pendant 12 mois maximum
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Cookies de sécurité :</strong> expiration après 30 jours d&apos;inactivité
                  </span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                5. Comment gérer vos cookies ?
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Vous pouvez gérer les cookies directement depuis votre navigateur :
              </p>
              <div className="space-y-3">
                <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-4 border border-[#E2E4E6] dark:border-[#2D3039]">
                  <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Google Chrome</p>
                  <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Paramètres &gt; Confidentialité et sécurité &gt; Cookies et autres données de sites</p>
                </div>
                <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-4 border border-[#E2E4E6] dark:border-[#2D3039]">
                  <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Firefox</p>
                  <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Options &gt; Vie privée et sécurité &gt; Cookies et données de sites</p>
                </div>
                <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-4 border border-[#E2E4E6] dark:border-[#2D3039]">
                  <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Safari</p>
                  <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Préférences &gt; Confidentialité &gt; Gérer les données de sites web</p>
                </div>
                <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-4 border border-[#E2E4E6] dark:border-[#2D3039]">
                  <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Microsoft Edge</p>
                  <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Paramètres &gt; Cookies et autorisations de site &gt; Gérer et supprimer les cookies</p>
                </div>
              </div>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mt-4">
                <strong className="text-[#0D0F14] dark:text-white">Attention :</strong> Le blocage des cookies essentiels empêchera le bon fonctionnement d&apos;urcrm (impossibilité de se connecter).
              </p>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                6. Cookies tiers
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                urcrm n&apos;utilise actuellement aucun cookie tiers (pas de Google Analytics, Facebook Pixel, publicités, etc.).
              </p>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mt-4">
                Si nous décidons d&apos;intégrer des services tiers à l&apos;avenir, cette politique sera mise à jour et vous serez informé par email 30 jours avant la mise en œuvre.
              </p>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                7. Modifications
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                Nous nous réservons le droit de modifier cette politique cookies. Toute modification sera communiquée par email et entrera en vigueur 30 jours après notification.
              </p>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                8. Contact
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Pour toute question concernant notre utilisation des cookies :
              </p>
              <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039]">
                <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Email</p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">dpo@prospecthub.fr</p>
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
                Questions sur les cookies ?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Notre équipe est disponible pour répondre à vos questions.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] dark:text-[#A78BFA] bg-white dark:bg-[#161B22] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-all shadow-lg"
              >
                Nous contacter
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
                <li>
                  <Link href="/cookies" className="text-sm text-[#7C3AED] dark:text-[#A78BFA] font-medium">
                    Cookies
                  </Link>
                </li>
                <li>
                  <Link href="/legal" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Mentions légales
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/contact" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Contact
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
