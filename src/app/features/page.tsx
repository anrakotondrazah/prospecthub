import Link from 'next/link'
import Image from 'next/image'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Fonctionnalités | urcrm',
  description: 'Découvrez toutes les fonctionnalités de urcrm : gestion des leads, enrichissement automatique, tableaux de bord, intégrations et bien plus.',
}

const featureCategories = [
  {
    title: 'Gestion des Leads',
    description: 'Centralisez et qualifiez tous vos prospects en un seul endroit',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    features: [
      {
        name: 'Scoring automatique',
        description: 'Algorithme de qualification basé sur 15+ critères (taille entreprise, secteur, engagement, budget estimé)',
      },
      {
        name: 'Statuts personnalisables',
        description: 'Créez votre propre pipeline de qualification adapté à votre cycle de vente',
      },
      {
        name: 'Historique complet',
        description: 'Chaque interaction est tracée : emails, appels, notes, documents partagés',
      },
      {
        name: 'Détection des doublons',
        description: 'IA de déduplication basée sur email, SIRET, nom entreprise et téléphone',
      },
    ],
  },
  {
    title: 'Base Entreprises Française',
    description: 'Enrichissement automatique des données entreprises',
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    features: [
      {
        name: 'API SIRENE intégrée',
        description: 'Récupération automatique : raison sociale, adresse siège, forme juridique, effectif, NAF/APE',
      },
      {
        name: 'Données financières',
        description: 'Chiffre d\'affaires, résultat net, capital social via Pappers API (plan Pro)',
      },
      {
        name: 'Contacts dirigeants',
        description: 'Identification automatique des décideurs : PDG, DAF, directeurs commerciaux',
      },
      {
        name: 'Veille entreprise',
        description: 'Alertes sur les événements : levées de fonds, nominations, déménagements',
      },
    ],
  },
  {
    title: 'Tableaux de Bord & Analytics',
    description: 'Visualisez vos performances en temps réel',
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    features: [
      {
        name: 'Dashboard temps réel',
        description: 'KPIs live : taux de conversion, vélocité pipeline, revenue prévisionnel, activité équipe',
      },
      {
        name: 'Rapports personnalisables',
        description: 'Créez vos propres vues avec filtres avancés et exports planifiés (CSV, Excel, PDF)',
      },
      {
        name: 'Prévisions IA',
        description: 'Probabilité de closing calculée par machine learning sur votre historique',
      },
      {
        name: 'Comparaison périodes',
        description: 'Comparez vos performances : mois en cours vs précédent, trimestre N vs N-1',
      },
    ],
  },
  {
    title: 'Automatisation & Workflows',
    description: 'Gagnez du temps avec des processus automatisés',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    features: [
      {
        name: 'Workflows visuels',
        description: 'Interface no-code : déclencheurs, conditions, actions multiples (email, webhook, mise à jour champs)',
      },
      {
        name: 'Email sequences',
        description: 'Campagnes de relance automatiques avec A/B testing et tracking ouvertures/clics',
      },
      {
        name: 'Rappels intelligents',
        description: 'Notifications contextuelles : lead inactif depuis X jours, contrat à renouveler',
      },
      {
        name: 'Webhooks temps réel',
        description: 'Synchronisez avec vos outils tiers : Zapier, n8n, Make, API REST custom',
      },
    ],
  },
  {
    title: 'Collaboration Équipe',
    description: 'Travaillez ensemble efficacement',
    icon: 'M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z',
    features: [
      {
        name: 'Affectation automatique',
        description: 'Round-robin, par secteur géographique, par expertise commercial, ou score lead',
      },
      {
        name: 'Commentaires & mentions',
        description: 'Discussions contextuelles sur chaque lead avec notifications @mention temps réel',
      },
      {
        name: 'Rôles & permissions',
        description: 'Contrôle granulaire : admin, manager, commercial, lecture seule + permissions par pipeline',
      },
      {
        name: 'Logs d\'activité',
        description: 'Audit trail complet : qui a modifié quoi, quand, avec rollback possible',
      },
    ],
  },
  {
    title: 'Sécurité & Conformité',
    description: 'Vos données protégées selon les standards européens',
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
    features: [
      {
        name: 'Multi-tenant RLS',
        description: 'Row-Level Security PostgreSQL : isolation stricte des données par organisation',
      },
      {
        name: 'RGPD natif',
        description: 'Consentement tracé, droit à l\'oubli en 1 clic, portabilité des données, registre des traitements',
      },
      {
        name: 'Chiffrement en transit et au repos',
        description: 'TLS 1.3 en transit, AES-256 au repos, clés gérées par AWS KMS',
      },
      {
        name: 'Authentification forte',
        description: 'SSO SAML/OAuth2, 2FA recommandé, rotation des tokens, sessions à durée limitée',
      },
    ],
  },
]

const integrations = [
  { name: 'Zapier', logo: '/logos/zapier.svg' },
  { name: 'n8n', logo: '/logos/n8n-light.svg', logoDark: '/logos/n8n-dark.svg' },
  { name: 'Make', logo: '/logos/make.svg' },
  { name: 'Slack', logo: '/logos/slack.svg' },
  { name: 'Gmail', logo: '/logos/gmail.svg' },
  { name: 'Outlook', logo: '/logos/outlook.svg' },
  { name: 'Google Sheets', logo: '/logos/google-sheets.svg' },
  { name: 'Airtable', logo: '/logos/airtable.svg' },
  { name: 'HubSpot', logo: '/logos/hubspot.svg' },
  { name: 'Salesforce', logo: '/logos/salesforce.svg' },
  { name: 'Pipedrive', logo: '/logos/pipedrive.svg' },
  { name: 'Calendly', logo: '/logos/calendly.svg' },
]

export default function FeaturesPage() {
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
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Mascot - left side */}
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="features" size="2xl" animate={false} />
            </div>

            {/* Text content - right side */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
                Toutes les fonctionnalités
                <br />
                <span className="text-[#7C3AED]">pour votre croissance</span>
              </h1>
              <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl leading-relaxed">
                Un CRM complet pensé pour les PME françaises. Enrichissement automatique, workflows intelligents, sécurité RGPD native.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Categories */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-24">
          {featureCategories.map((category, idx) => (
            <div
              key={idx}
              id={category.title.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}
              className="scroll-mt-24"
            >
              <div className="mb-12 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-[14px] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 mb-6">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#7C3AED]">
                    <path d={category.icon} />
                  </svg>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0D0F14] dark:text-white mb-4">
                  {category.title}
                </h2>
                <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto">
                  {category.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {category.features.map((feature, featureIdx) => (
                  <div
                    key={featureIdx}
                    className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                    <div className="relative">
                      <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-3">
                        {feature.name}
                      </h3>
                      <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Integrations */}
      <section className="py-24 px-6 bg-[#F5F7F9] dark:bg-[#17191F]/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0D0F14] dark:text-white mb-4">
              Intégrations natives
            </h2>
            <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto">
              Connectez urcrm à vos outils existants en quelques clics. Plus de 500 intégrations disponibles via Zapier, n8n et Make.
            </p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {integrations.map((integration, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10 flex flex-col items-center justify-center gap-3"
              >
                <div className="w-12 h-12 rounded-[10px] flex items-center justify-center overflow-hidden bg-white dark:bg-[#17191F]">
                  {integration.logoDark ? (
                    <>
                      <Image
                        src={integration.logo}
                        alt={integration.name}
                        width={40}
                        height={40}
                        className="object-contain dark:hidden"
                      />
                      <Image
                        src={integration.logoDark}
                        alt={integration.name}
                        width={40}
                        height={40}
                        className="object-contain hidden dark:block"
                      />
                    </>
                  ) : (
                    <Image
                      src={integration.logo}
                      alt={integration.name}
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  )}
                </div>
                <span className="text-xs font-medium text-[#4E525A] dark:text-[#9BA0A6] text-center">
                  {integration.name}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] mb-4">
              Vous ne trouvez pas votre outil ? Utilisez notre API REST ou créez des webhooks personnalisés.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED] hover:underline"
            >
              Demander une intégration
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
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
                  <Link href="/features" className="text-sm text-[#7C3AED] font-medium">
                    Fonctionnalités
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Tarifs
                  </Link>
                </li>
                <li>
                  <Link href="/changelog" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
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
