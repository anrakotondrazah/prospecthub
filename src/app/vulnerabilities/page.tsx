import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'

export const metadata = {
  title: 'Signalement de Vulnérabilités | urcrm',
  description: 'Programme de divulgation responsable des vulnérabilités de sécurité pour urcrm.',
}

export default function VulnerabilitiesPage() {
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

      {/* Hero */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
            Signalement de Vulnérabilités
          </h1>
          <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto leading-relaxed">
            Dernière mise à jour : 5 décembre 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                1. Programme de divulgation responsable
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                urcrm prend la sécurité très au sérieux. Nous encourageons les chercheurs en sécurité et les utilisateurs à nous signaler toute vulnérabilité découverte de manière responsable.
              </p>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                Ce programme définit les règles d&apos;engagement pour la divulgation coordonnée des vulnérabilités de sécurité.
              </p>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                2. Comment signaler une vulnérabilité
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Si vous découvrez une vulnérabilité de sécurité dans urcrm, merci de nous la signaler en suivant ces étapes :
              </p>
              <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039] mb-4">
                <p className="text-[#0D0F14] dark:text-white font-medium mb-3">Contact sécurité</p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm mb-2">Email : <span className="text-[#0D0F14] dark:text-white font-mono">security@prospecthub.fr</span></p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Objet du mail : <span className="text-[#0D0F14] dark:text-white">[SECURITY] Titre de la vulnérabilité</span></p>
              </div>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Votre rapport doit inclure :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Description détaillée de la vulnérabilité</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Étapes de reproduction (Proof of Concept)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Impact potentiel de la vulnérabilité</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Version ou environnement affecté</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Vos coordonnées (nom, email) si vous souhaitez être crédité</span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                3. Délais de réponse
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Accusé de réception :</strong> sous 72 heures maximum
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Évaluation initiale :</strong> sous 7 jours (classification de sévérité)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Correction :</strong> variable selon la sévérité (critique : 7-14 jours, haute : 30 jours, moyenne : 60 jours, basse : 90 jours)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Divulgation publique :</strong> après correction et accord mutuel (maximum 90 jours)
                  </span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                4. Scope (périmètre couvert)
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Les domaines et systèmes suivants sont dans le scope de ce programme :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#147A3A]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <span className="font-mono text-sm text-[#0D0F14] dark:text-white">app.prospecthub.fr</span> (application web principale)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#147A3A]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <span className="font-mono text-sm text-[#0D0F14] dark:text-white">api.prospecthub.fr</span> (API REST publique)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#147A3A]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    Applications mobiles urcrm (iOS et Android)
                  </span>
                </li>
              </ul>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mt-6 mb-4">
                Les domaines et systèmes suivants sont <strong className="text-[#B42318]">hors scope</strong> :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#B42318]">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    Vulnérabilités nécessitant un accès physique aux infrastructures
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#B42318]">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    Attaques de déni de service (DoS / DDoS)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#B42318]">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    Phishing ou ingénierie sociale contre nos employés ou clients
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#B42318]">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    Vulnérabilités dans les services tiers (Vercel, Supabase, Stripe)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#B42318]">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    Rapports générés par des scanners automatisés sans validation manuelle
                  </span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                5. Types de vulnérabilités acceptées
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Nous sommes particulièrement intéressés par les vulnérabilités suivantes :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Injection SQL, NoSQL, XSS (Cross-Site Scripting)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">CSRF (Cross-Site Request Forgery)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Contournement d&apos;authentification ou élévation de privilèges</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Fuite de données sensibles (tokens, clés API, données utilisateurs)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">IDOR (Insecure Direct Object Reference)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">RCE (Remote Code Execution)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">SSRF (Server-Side Request Forgery)</span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                6. Règles d&apos;engagement (Safe Harbor)
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Si vous respectez les règles suivantes, nous nous engageons à ne pas intenter de poursuites légales :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Ne pas accéder, modifier ou supprimer les données d&apos;autres utilisateurs sans leur consentement explicite</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Ne pas compromettre la disponibilité du service (pas d&apos;attaques DoS, pas de spam)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Ne pas divulguer publiquement la vulnérabilité avant correction et accord mutuel</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Utiliser un compte de test que vous contrôlez (ne pas tester sur des comptes réels de clients)</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">Fournir suffisamment de détails pour que nous puissions reproduire et corriger la vulnérabilité</span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                7. Récompenses
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                En reconnaissance de votre aide, nous offrons les récompenses suivantes pour les rapports de qualité :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Reconnaissance publique :</strong> mention dans notre Hall of Fame (avec votre accord)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Swag urcrm :</strong> goodies exclusifs (t-shirt, stickers) pour les contributions significatives
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    <strong className="text-[#0D0F14] dark:text-white">Abonnement gratuit :</strong> 1 an d&apos;abonnement Pro pour les vulnérabilités critiques
                  </span>
                </li>
              </ul>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mt-4">
                Note : urcrm est une jeune entreprise. Nous n&apos;offrons pas encore de récompenses financières (bug bounty), mais nous valorisons énormément votre contribution à la sécurité de nos utilisateurs.
              </p>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                8. Hall of Fame
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Nous remercions les chercheurs en sécurité suivants pour leurs contributions responsables :
              </p>
              <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039] text-center">
                <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm italic">Aucun rapport validé pour le moment. Soyez le premier !</p>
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
                Trouvé une vulnérabilité ?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Signalez-la de manière responsable et aidez-nous à protéger nos utilisateurs.
              </p>
              <a
                href="mailto:security@prospecthub.fr"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] dark:text-[#A78BFA] bg-white dark:bg-[#161B22] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-all shadow-lg"
              >
                Signaler une vulnérabilité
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
                  <Link href="/vulnerabilities" className="text-sm text-[#7C3AED] dark:text-[#A78BFA] font-medium">
                    Signalement vulnérabilités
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
