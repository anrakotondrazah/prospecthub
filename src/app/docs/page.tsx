import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Documentation | urcrm',
  description: 'Guides et tutoriels pour maîtriser urcrm. Apprenez à gérer vos leads, automatiser vos campagnes et optimiser votre prospection B2B.',
}

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background">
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

      {/* Hero with mascot */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row-reverse items-center gap-8">
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="docs" size="2xl" animate={false} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
                Documentation
              </h1>
              <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl leading-relaxed">
                Tout ce dont vous avez besoin pour maîtriser urcrm
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <section className="pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#4E525A] dark:text-[#9BA0A6]">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Rechercher dans la documentation..."
              disabled
              className="w-full pl-12 pr-4 py-4 text-base text-[#0D0F14] dark:text-white bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm border border-[#E2E4E6] dark:border-[#2D3039] rounded-[14px] focus:outline-none focus:border-[#7C3AED] focus:ring-2 focus:ring-[#7C3AED]/20 transition-all placeholder:text-[#9BA0A6] cursor-not-allowed opacity-75"
            />
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
              <span className="text-xs font-medium text-[#9BA0A6] bg-[#F5F7F9] dark:bg-[#2D3039] px-2 py-1 rounded-[6px]">
                Bientôt disponible
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-3">
              Démarrage rapide
            </h2>
            <p className="text-[#4E525A] dark:text-[#9BA0A6]">
              Lancez-vous en 5 minutes avec ces guides essentiels
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Créer votre compte',
                description: 'Inscrivez-vous et configurez votre espace de travail en quelques clics.',
                duration: '2 min',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                ),
              },
              {
                title: 'Importer vos leads',
                description: 'Importez vos contacts depuis un fichier CSV ou connectez vos outils existants.',
                duration: '5 min',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                ),
              },
              {
                title: 'Créer votre pipeline',
                description: 'Configurez vos étapes de vente et organisez votre processus commercial.',
                duration: '3 min',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="2" x2="12" y2="22" />
                    <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                  </svg>
                ),
              },
              {
                title: 'Lancer une campagne',
                description: 'Créez votre première campagne email et automatisez votre prospection.',
                duration: '10 min',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                ),
              },
              {
                title: 'Configurer les intégrations',
                description: 'Connectez Gmail, Calendar, LinkedIn et vos outils préférés.',
                duration: '5 min',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" />
                  </svg>
                ),
              },
              {
                title: 'Analyser vos performances',
                description: 'Créez vos premiers rapports et suivez vos KPIs en temps réel.',
                duration: '4 min',
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                ),
              },
            ].map((guide, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10 cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-[#7C3AED]">{guide.icon}</div>
                    <span className="text-xs font-medium text-[#7C3AED] bg-[#7C3AED]/10 px-2 py-1 rounded-[6px]">
                      {guide.duration}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
                    {guide.title}
                  </h3>

                  <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                    {guide.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guides by Category */}
      <section className="pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-3">
              Guides par catégorie
            </h2>
            <p className="text-[#4E525A] dark:text-[#9BA0A6]">
              Explorez nos ressources par thématique
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                category: 'Gestion des leads',
                items: [
                  'Importer et enrichir vos contacts',
                  'Segmenter votre base de prospects',
                  'Scorer vos leads automatiquement',
                  'Gérer les doublons et nettoyer votre base',
                ],
              },
              {
                category: 'Automatisation',
                items: [
                  'Créer des workflows personnalisés',
                  'Configurer des déclencheurs et actions',
                  'Automatiser vos emails de suivi',
                  'Programmer des tâches récurrentes',
                ],
              },
              {
                category: 'Campagnes marketing',
                items: [
                  'Concevoir des templates d\'emails',
                  'Personnaliser vos messages avec des variables',
                  'A/B tester vos campagnes',
                  'Analyser vos taux d\'ouverture et de clic',
                ],
              },
              {
                category: 'Pipeline commercial',
                items: [
                  'Créer et personnaliser vos étapes',
                  'Gérer vos opportunités',
                  'Prévoir vos revenus avec les prévisions',
                  'Collaborer en équipe sur les deals',
                ],
              },
            ].map((section, index) => (
              <div
                key={index}
                className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8"
              >
                <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-6">
                  {section.category}
                </h3>

                <div className="grid md:grid-cols-2 gap-4">
                  {section.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="flex items-start gap-3 p-4 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#0D0F14] transition-colors cursor-pointer"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="flex-shrink-0 mt-0.5 text-[#7C3AED]"
                      >
                        <path d="M9 18l6-6-6-6" />
                      </svg>
                      <span className="text-sm text-[#0D0F14] dark:text-white font-medium">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Documentation */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[14px] flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-3">
                  Documentation API
                </h3>
                <p className="text-[#4E525A] dark:text-[#9BA0A6] mb-6 leading-relaxed">
                  Intégrez urcrm dans vos applications avec notre API REST complète. Accédez à toutes les fonctionnalités par programmation.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button className="px-5 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors">
                    Accéder à l&apos;API
                  </button>
                  <button className="px-5 py-2.5 text-sm font-medium text-[#0D0F14] dark:text-white bg-[#F5F7F9] dark:bg-[#2D3039] hover:bg-[#E2E4E6] dark:hover:bg-[#30363D] rounded-[10px] transition-colors">
                    Voir les exemples
                  </button>
                </div>
              </div>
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
                  <Link href="/docs" className="text-sm text-[#7C3AED] font-medium">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/help" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Centre d&apos;aide
                  </Link>
                </li>
                <li>
                  <Link href="/status" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Statut des services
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
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/contact" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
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
