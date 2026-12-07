import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Accessibilité | urcrm',
  description: 'Déclaration d\'accessibilité urcrm - Conformité WCAG 2.1 AA et engagement inclusif.',
}

export default function AccessibilityPage() {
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
            Déclaration d&apos;Accessibilité
          </h1>
          <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto leading-relaxed">
            Dernière mise à jour : 5 décembre 2026
          </p>
        </div>
      </section>

      {/* Content - with mascot */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Mascot + intro - asymmetric layout (mascot right for this page) */}
          <div className="flex flex-col-reverse md:flex-row items-start gap-8 mb-12">
            <div className="flex-1">
              <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                Nous nous engageons à rendre urcrm accessible à tous. Voici notre politique d&apos;accessibilité et les mesures que nous prenons.
              </p>
            </div>
            {/* Mascot - right side */}
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="accessibility" size="2xl" animate={false} />
            </div>
          </div>
          <div className="space-y-8">
            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                1. Engagement d&apos;accessibilité
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                urcrm s&apos;engage à rendre son service accessible à tous, conformément aux standards internationaux d&apos;accessibilité numérique.
              </p>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                Nous croyons que l&apos;accessibilité est un droit fondamental, et nous travaillons continuellement à améliorer l&apos;expérience de tous nos utilisateurs, quelles que soient leurs capacités.
              </p>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                2. Niveau de conformité
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                urcrm vise la conformité au niveau AA des Web Content Accessibility Guidelines (WCAG) 2.1.
              </p>
              <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039]">
                <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Référentiel appliqué</p>
                <ul className="space-y-1">
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">WCAG 2.1 niveau AA (W3C)</li>
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">RGAA 4.1 (Référentiel Général d&apos;Amélioration de l&apos;Accessibilité - France)</li>
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Section 508 (États-Unis)</li>
                </ul>
              </div>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                3. Technologies utilisées
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                urcrm est construit avec les technologies web standard suivantes :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">HTML5 sémantique (balises appropriées pour la structure)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">CSS3 (design responsive et mode sombre natif)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">JavaScript (React 19 avec Next.js 15)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">ARIA (Accessible Rich Internet Applications) pour les composants interactifs</span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                4. Fonctionnalités d&apos;accessibilité
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Navigation au clavier :</strong> tous les éléments interactifs sont accessibles sans souris (Tab, Entrée, Échap)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Lecteurs d&apos;écran :</strong> compatibilité testée avec NVDA, JAWS et VoiceOver
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Contrastes :</strong> ratio de contraste minimum 4.5:1 pour le texte, 3:1 pour les éléments graphiques
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Zoom texte :</strong> agrandissement jusqu&apos;à 200 % sans perte de fonctionnalité
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Focus visible :</strong> indicateur clair de l&apos;élément actuellement sélectionné au clavier
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Mode sombre :</strong> réduit la fatigue visuelle pour les utilisateurs photosensibles
                  </span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                5. Limitations connues
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Malgré nos efforts, certaines limitations persistent et font l&apos;objet d&apos;améliorations continues :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Certains graphiques statistiques peuvent être difficiles à interpréter avec un lecteur d&apos;écran (alternative en tableau disponible)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Documents PDF importés par les utilisateurs peuvent ne pas être accessibles (non contrôlables par urcrm)</span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                6. Compatibilité navigateurs et technologies d&apos;assistance
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                urcrm est compatible avec les combinaisons suivantes :
              </p>
              <div className="space-y-3">
                <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-4 border border-[#E2E4E6] dark:border-[#2D3039]">
                  <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Windows</p>
                  <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Chrome, Firefox, Edge + NVDA ou JAWS</p>
                </div>
                <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-4 border border-[#E2E4E6] dark:border-[#2D3039]">
                  <p className="text-[#0D0F14] dark:text-white font-medium mb-2">macOS</p>
                  <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Safari, Chrome, Firefox + VoiceOver</p>
                </div>
                <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-4 border border-[#E2E4E6] dark:border-[#2D3039]">
                  <p className="text-[#0D0F14] dark:text-white font-medium mb-2">iOS</p>
                  <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Safari + VoiceOver</p>
                </div>
                <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-4 border border-[#E2E4E6] dark:border-[#2D3039]">
                  <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Android</p>
                  <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Chrome + TalkBack</p>
                </div>
              </div>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                7. Signaler un problème d&apos;accessibilité
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Si vous rencontrez un obstacle à l&apos;accessibilité sur urcrm, merci de nous le signaler :
              </p>
              <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039]">
                <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Email accessibilité</p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm mb-3">accessibility@prospecthub.fr</p>
                <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Informations à fournir</p>
                <ul className="space-y-1">
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Page concernée (URL)</li>
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Nature du problème rencontré</li>
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Navigateur et technologie d&apos;assistance utilisés</li>
                </ul>
                <p className="text-[#0D0F14] dark:text-white font-medium mb-2 mt-4">Délai de réponse</p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Nous nous engageons à répondre sous 72 heures et à corriger les problèmes critiques sous 15 jours.</p>
              </div>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                8. Amélioration continue
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                L&apos;accessibilité est un processus continu. Nos actions en cours :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Audits trimestriels avec des utilisateurs en situation de handicap</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Tests automatisés à chaque déploiement (axe-core, Lighthouse)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Formation continue de l&apos;équipe de développement</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Priorisation des corrections selon leur impact utilisateur</span>
                </li>
              </ul>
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
                Un problème d&apos;accessibilité ?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Signalez-le nous pour que nous puissions l&apos;améliorer rapidement.
              </p>
              <a
                href="mailto:accessibility@prospecthub.fr"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] dark:text-[#A78BFA] bg-white dark:bg-[#161B22] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-all shadow-lg"
              >
                Signaler un problème
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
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
                  <Link href="/accessibility" className="text-sm text-[#7C3AED] dark:text-[#A78BFA] font-medium">
                    Accessibilité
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
