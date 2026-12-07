import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Nouveautés | urcrm',
  description: 'Suivez toutes les nouveautés et améliorations de urcrm. Nouvelles fonctionnalités, corrections de bugs et améliorations de performance.',
}

type ReleaseType = 'major' | 'minor' | 'patch'
type ItemType = 'feature' | 'improvement' | 'fix'

interface ReleaseItem {
  type: ItemType
  title: string
  description: string
}

interface Release {
  version: string
  date: string
  type: ReleaseType
  title: string
  description: string
  items: ReleaseItem[]
}

const releases: Release[] = [
  {
    version: 'v1.5.0',
    date: '2026-12-01',
    type: 'major',
    title: 'Workflows visuels et automatisation avancée',
    description: 'Créez vos propres automatisations sans code avec notre nouvel éditeur visuel de workflows.',
    items: [
      {
        type: 'feature',
        title: 'Éditeur de workflows no-code',
        description: 'Interface drag-and-drop pour créer des automatisations complexes : déclencheurs, conditions, actions multiples.',
      },
      {
        type: 'feature',
        title: 'Email sequences personnalisées',
        description: 'Campagnes de relance automatiques avec A/B testing et tracking détaillé des performances.',
      },
      {
        type: 'feature',
        title: '50+ templates de workflows',
        description: 'Bibliothèque de workflows prêts à l\'emploi : qualification lead, suivi prospect, renouvellement contrat.',
      },
      {
        type: 'improvement',
        title: 'Performances API améliorées',
        description: 'Réduction de 40% du temps de réponse moyen des endpoints d\'enrichissement.',
      },
      {
        type: 'fix',
        title: 'Correction détection doublons',
        description: 'Fix du bug de détection de doublons sur les numéros de téléphone avec indicatifs internationaux.',
      },
    ],
  },
  {
    version: 'v1.4.2',
    date: '2026-11-15',
    type: 'minor',
    title: 'Améliorations dashboard et exports',
    description: 'Nouveaux widgets de dashboard et exports planifiés pour vos rapports.',
    items: [
      {
        type: 'feature',
        title: 'Exports planifiés',
        description: 'Programmez vos exports CSV/Excel/PDF en récurrence : quotidien, hebdomadaire, mensuel.',
      },
      {
        type: 'feature',
        title: 'Widget prévisions IA',
        description: 'Nouveau widget de prévisions de closing basé sur machine learning de votre historique.',
      },
      {
        type: 'improvement',
        title: 'Dashboard mobile optimisé',
        description: 'Interface mobile repensée pour une meilleure navigation sur smartphone et tablette.',
      },
      {
        type: 'improvement',
        title: 'Filtres avancés sauvegardables',
        description: 'Sauvegardez vos combinaisons de filtres complexes pour réutilisation rapide.',
      },
      {
        type: 'fix',
        title: 'Correction graphiques dark mode',
        description: 'Fix des couleurs de graphiques illisibles en mode sombre.',
      },
    ],
  },
  {
    version: 'v1.4.0',
    date: '2026-10-30',
    type: 'major',
    title: 'Intégration Pappers et veille entreprise',
    description: 'Données financières enrichies et alertes sur les événements entreprises.',
    items: [
      {
        type: 'feature',
        title: 'API Pappers intégrée',
        description: 'Récupération automatique : CA, résultat net, capital social, historique financier sur 3 ans.',
      },
      {
        type: 'feature',
        title: 'Veille entreprise temps réel',
        description: 'Alertes automatiques : levées de fonds, nominations dirigeants, déménagements, procédures collectives.',
      },
      {
        type: 'feature',
        title: 'Scoring financier',
        description: 'Score de santé financière calculé automatiquement pour prioriser vos prospects.',
      },
      {
        type: 'improvement',
        title: 'Enrichissement 2x plus rapide',
        description: 'Optimisation de la récupération parallèle des données SIRENE et Pappers.',
      },
    ],
  },
  {
    version: 'v1.3.5',
    date: '2026-10-10',
    type: 'minor',
    title: 'SSO et gestion des permissions',
    description: 'Authentification SSO pour les entreprises et contrôle granulaire des permissions.',
    items: [
      {
        type: 'feature',
        title: 'SSO SAML/OAuth2',
        description: 'Connexion unique avec Azure AD, Google Workspace, Okta (plan Business).',
      },
      {
        type: 'feature',
        title: 'Permissions par pipeline',
        description: 'Contrôle granulaire : autoriser/interdire l\'accès à certains pipelines par utilisateur ou rôle.',
      },
      {
        type: 'feature',
        title: 'Logs d\'audit détaillés',
        description: 'Traçabilité complète des actions : qui a modifié quoi, quand, avec rollback possible.',
      },
      {
        type: 'improvement',
        title: 'Interface de gestion utilisateurs',
        description: 'Nouvelle interface simplifiée pour gérer les membres de l\'équipe et leurs permissions.',
      },
      {
        type: 'fix',
        title: 'Correction 2FA par email',
        description: 'Fix des emails de code 2FA bloqués par certains filtres anti-spam.',
      },
    ],
  },
  {
    version: 'v1.3.0',
    date: '2026-09-20',
    type: 'major',
    title: 'Dashboard Analytics temps réel',
    description: 'Nouveaux tableaux de bord avec KPIs live et rapports personnalisables.',
    items: [
      {
        type: 'feature',
        title: 'Dashboard temps réel',
        description: 'KPIs live : taux de conversion, vélocité pipeline, revenue prévisionnel, activité équipe.',
      },
      {
        type: 'feature',
        title: 'Rapports personnalisables',
        description: 'Créez vos propres vues avec filtres avancés et 15+ types de graphiques.',
      },
      {
        type: 'feature',
        title: 'Comparaison périodes',
        description: 'Comparez facilement : mois en cours vs précédent, trimestre N vs N-1.',
      },
      {
        type: 'improvement',
        title: 'Graphiques interactifs',
        description: 'Nouveaux graphiques interactifs avec drill-down et export PNG/SVG.',
      },
    ],
  },
  {
    version: 'v1.2.0',
    date: '2026-09-01',
    type: 'major',
    title: 'API SIRENE et enrichissement automatique',
    description: 'Récupération automatique des données officielles des entreprises françaises.',
    items: [
      {
        type: 'feature',
        title: 'Enrichissement automatique SIRENE',
        description: 'Dès qu\'un SIRET est renseigné : raison sociale, adresse, forme juridique, effectif, NAF/APE.',
      },
      {
        type: 'feature',
        title: 'Identification des dirigeants',
        description: 'Récupération automatique des noms et fonctions des dirigeants principaux.',
      },
      {
        type: 'feature',
        title: 'Détection doublons intelligente',
        description: 'IA de déduplication basée sur email, SIRET, nom entreprise et téléphone.',
      },
      {
        type: 'improvement',
        title: 'Import CSV amélioré',
        description: 'Mapping automatique des colonnes et validation des données lors de l\'import.',
      },
    ],
  },
  {
    version: 'v1.1.0',
    date: '2026-08-15',
    type: 'minor',
    title: 'Collaboration équipe et mentions',
    description: 'Travaillez ensemble avec commentaires, mentions et affectation automatique.',
    items: [
      {
        type: 'feature',
        title: 'Commentaires et mentions',
        description: 'Discussions contextuelles sur chaque lead avec notifications @mention temps réel.',
      },
      {
        type: 'feature',
        title: 'Affectation automatique',
        description: 'Répartition intelligente des leads : round-robin, par zone géographique, par score.',
      },
      {
        type: 'feature',
        title: 'Notifications temps réel',
        description: 'Alertes push et email pour les événements importants de votre équipe.',
      },
      {
        type: 'improvement',
        title: 'Interface de collaboration',
        description: 'Sidebar de commentaires toujours accessible pour chaque fiche lead.',
      },
    ],
  },
  {
    version: 'v1.0.0',
    date: '2026-08-01',
    type: 'major',
    title: 'Lancement officiel de urcrm',
    description: 'Premier release public avec toutes les fonctionnalités essentielles d\'un CRM moderne.',
    items: [
      {
        type: 'feature',
        title: 'Gestion des leads et contacts',
        description: 'Interface complète de gestion avec scoring automatique et pipeline personnalisable.',
      },
      {
        type: 'feature',
        title: 'Multi-tenant sécurisé',
        description: 'Row-Level Security PostgreSQL pour isolation stricte des données par organisation.',
      },
      {
        type: 'feature',
        title: 'API REST complète',
        description: 'API REST documentée pour intégrations avec vos outils existants.',
      },
      {
        type: 'feature',
        title: 'Conformité RGPD',
        description: 'Consentement tracé, droit à l\'oubli, portabilité des données, registre des traitements.',
      },
      {
        type: 'feature',
        title: 'Dark mode',
        description: 'Interface claire et sombre pour s\'adapter à vos préférences.',
      },
    ],
  },
]

const typeColors = {
  feature: { bg: 'bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20', text: 'text-[#7C3AED]', label: 'Nouveau' },
  improvement: { bg: 'bg-[#147A3A]/10 dark:bg-[#147A3A]/20', text: 'text-[#147A3A]', label: 'Amélioration' },
  fix: { bg: 'bg-[#B42318]/10 dark:bg-[#B42318]/20', text: 'text-[#B42318]', label: 'Correction' },
} as const

const releaseTypes = {
  major: { badge: 'Majeure', color: 'bg-[#7C3AED]' },
  minor: { badge: 'Mineure', color: 'bg-[#147A3A]' },
  patch: { badge: 'Patch', color: 'bg-[#4E525A]' },
} as const

export default function ChangelogPage() {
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
              href="/features"
              className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors"
            >
              Fonctionnalités
            </Link>
            <Link
              href="/pricing"
              className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors"
            >
              Tarifs
            </Link>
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

      {/* Hero with Mascot */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12">
            {/* Mascot - right side */}
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="changelog" size="2xl" animate={false} />
            </div>

            {/* Text content - left side */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
                Nouveautés & Mises à jour
              </h1>
              <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl leading-relaxed">
                Suivez l&apos;évolution de urcrm. Nouvelles fonctionnalités, améliorations et corrections de bugs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Releases Timeline */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-16">
            {releases.map((release, idx) => (
              <div key={idx} className="relative">
                {/* Timeline line */}
                {idx < releases.length - 1 && (
                  <div className="absolute left-6 top-16 bottom-0 w-[2px] bg-[#E2E4E6] dark:bg-[#2D3039]" />
                )}

                <div className="flex gap-6">
                  {/* Timeline dot */}
                  <div className="relative flex-shrink-0">
                    <div className={`w-12 h-12 rounded-full ${releaseTypes[release.type].color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                      {release.version.replace('v', '')}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-8">
                    <div className="mb-4">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-[6px] ${releaseTypes[release.type].color} text-white text-xs font-semibold`}>
                          {releaseTypes[release.type].badge}
                        </span>
                        <span className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                          {new Date(release.date + 'T00:00:00Z').toLocaleDateString('fr-FR', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            timeZone: 'UTC',
                          })}
                        </span>
                      </div>
                      <h2 className="text-2xl md:text-3xl font-bold text-[#0D0F14] dark:text-white mb-2">
                        {release.title}
                      </h2>
                      <p className="text-[#4E525A] dark:text-[#9BA0A6]">
                        {release.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      {release.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-4 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10"
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                          <div className="relative flex gap-4">
                            <div className={`flex-shrink-0 w-8 h-8 rounded-[8px] ${typeColors[item.type].bg} flex items-center justify-center`}>
                              {item.type === 'feature' && (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={typeColors[item.type].text}>
                                  <path d="M12 5v14m7-7H5" />
                                </svg>
                              )}
                              {item.type === 'improvement' && (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={typeColors[item.type].text}>
                                  <polyline points="18 15 12 9 6 15" />
                                </svg>
                              )}
                              {item.type === 'fix' && (
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={typeColors[item.type].text}>
                                  <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
                                </svg>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-1">
                                <h3 className="font-semibold text-[#0D0F14] dark:text-white">
                                  {item.title}
                                </h3>
                                <span className={`flex-shrink-0 text-xs font-medium ${typeColors[item.type].text}`}>
                                  {typeColors[item.type].label}
                                </span>
                              </div>
                              <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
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
                  <Link href="/features" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Fonctionnalités
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Tarifs
                  </Link>
                </li>
                <li>
                  <Link href="/changelog" className="text-sm text-[#7C3AED] font-medium">
                    Nouveautés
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
                  <Link href="/securite" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Sécurité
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
