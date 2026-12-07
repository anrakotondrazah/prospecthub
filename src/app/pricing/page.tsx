import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Tarifs | urcrm',
  description: 'Découvrez nos offres : Free, Pro et Business. Essai gratuit 14 jours sans carte bancaire.',
}

const plans = [
  {
    name: 'Free',
    price: '0',
    period: 'mois',
    description: 'Pour démarrer et tester',
    features: [
      { name: '50 leads/mois', included: true },
      { name: '1 utilisateur', included: true },
      { name: 'Dashboard basique', included: true },
      { name: 'Export CSV', included: true },
      { name: 'Enrichissement auto', included: false },
      { name: 'Intégrations API', included: false },
      { name: 'Support prioritaire', included: false },
      { name: 'SSO & SAML', included: false },
    ],
    cta: 'Commencer gratuitement',
    ctaLink: '/auth/register',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '29',
    period: 'mois',
    description: 'Pour les équipes en croissance',
    badge: 'Le plus populaire',
    features: [
      { name: '1,000 leads/mois', included: true },
      { name: '5 utilisateurs', included: true },
      { name: 'Dashboard avancé', included: true },
      { name: 'Export CSV, Excel, PDF', included: true },
      { name: 'Enrichissement auto (SIRENE, Pappers)', included: true },
      { name: 'Intégrations API illimitées', included: true },
      { name: 'Support prioritaire (< 4h)', included: true },
      { name: 'SSO & SAML', included: false },
    ],
    cta: 'Essai gratuit 14 jours',
    ctaLink: '/auth/register?plan=pro',
    highlighted: true,
  },
  {
    name: 'Business',
    price: '79',
    period: 'mois',
    description: 'Pour les entreprises établies',
    features: [
      { name: 'Leads illimités', included: true },
      { name: 'Utilisateurs illimités', included: true },
      { name: 'Dashboard personnalisable', included: true },
      { name: 'Export multi-formats', included: true },
      { name: 'Enrichissement premium + veille', included: true },
      { name: 'API dédiée + webhooks', included: true },
      { name: 'Account manager dédié', included: true },
      { name: 'SSO & SAML', included: true },
    ],
    cta: 'Contacter les ventes',
    ctaLink: '/contact',
    highlighted: false,
  },
]

const faqs = [
  {
    question: 'Puis-je changer de plan à tout moment ?',
    answer: 'Oui, vous pouvez upgrader ou downgrader à tout moment. Les changements prennent effet immédiatement et la facturation est ajustée au prorata.',
  },
  {
    question: 'Que se passe-t-il à la fin de l\'essai gratuit ?',
    answer: 'Après 14 jours, si vous n\'avez pas souscrit à un plan payant, votre compte passe automatiquement en plan Free (50 leads/mois). Vos données sont conservées.',
  },
  {
    question: 'Quels moyens de paiement acceptez-vous ?',
    answer: 'Nous acceptons les cartes bancaires (Visa, Mastercard, Amex) et les virements bancaires pour les plans annuels Business. Paiement sécurisé via Stripe.',
  },
  {
    question: 'Comment fonctionne l\'enrichissement automatique ?',
    answer: 'En plan Pro et Business, dès que vous ajoutez un SIRET, nous récupérons automatiquement les données officielles (SIRENE) et financières (Pappers). Pas de crédit consommé, tout est inclus.',
  },
  {
    question: 'Puis-je annuler mon abonnement ?',
    answer: 'Oui, sans engagement. Vous pouvez annuler à tout moment depuis les paramètres. Votre accès reste actif jusqu\'à la fin de la période payée.',
  },
  {
    question: 'Proposez-vous des réductions pour les paiements annuels ?',
    answer: 'Oui, 20% de réduction sur tous les plans si vous payez annuellement. Soit 278€/an pour Pro (au lieu de 348€) et 758€/an pour Business (au lieu de 948€).',
  },
  {
    question: 'Les données sont-elles sécurisées ?',
    answer: 'Absolument. Chiffrement TLS 1.3, hébergement Supabase (certification SOC 2 Type II), sauvegardes quotidiennes chiffrées, conformité RGPD stricte.',
  },
  {
    question: 'Puis-je importer mes données depuis un autre CRM ?',
    answer: 'Oui, nous supportons l\'import CSV de HubSpot, Salesforce, Pipedrive et tout CRM exportant en CSV. Notre équipe peut vous assister gratuitement pour la migration.',
  },
]

const comparisonFeatures = [
  {
    category: 'Leads & Contacts',
    items: [
      { name: 'Nombre de leads/mois', free: '50', pro: '1,000', business: 'Illimité' },
      { name: 'Nombre d\'utilisateurs', free: '1', pro: '5', business: 'Illimité' },
      { name: 'Scoring automatique', free: true, pro: true, business: true },
      { name: 'Détection doublons', free: true, pro: true, business: true },
      { name: 'Historique des interactions', free: '30 jours', pro: '1 an', business: 'Illimité' },
    ],
  },
  {
    category: 'Enrichissement',
    items: [
      { name: 'API SIRENE (données officielles)', free: false, pro: true, business: true },
      { name: 'Pappers (données financières)', free: false, pro: true, business: true },
      { name: 'Identification dirigeants', free: false, pro: true, business: true },
      { name: 'Veille entreprise (alertes)', free: false, pro: false, business: true },
    ],
  },
  {
    category: 'Automatisation',
    items: [
      { name: 'Workflows visuels', free: false, pro: '10 actifs', business: 'Illimité' },
      { name: 'Email sequences', free: false, pro: true, business: true },
      { name: 'Webhooks', free: false, pro: '5 endpoints', business: 'Illimité' },
      { name: 'API REST', free: 'Lecture seule', pro: 'Complète', business: 'Dédiée' },
    ],
  },
  {
    category: 'Support & Sécurité',
    items: [
      { name: 'Support email', free: '48h', pro: '4h', business: '1h' },
      { name: 'Account manager', free: false, pro: false, business: true },
      { name: 'SSO & SAML', free: false, pro: false, business: true },
      { name: 'SLA uptime', free: '99%', pro: '99.5%', business: '99.9%' },
    ],
  },
]

export default function PricingPage() {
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
              <Mascot type="pricing" size="2xl" animate={false} />
            </div>

            {/* Text content - left side */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
                Choisissez votre plan
              </h1>
              <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl leading-relaxed">
                Essai gratuit 14 jours sur tous les plans. Aucune carte bancaire requise. Annulation en 1 clic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`relative overflow-hidden rounded-[20px] border ${
                  plan.highlighted
                    ? 'border-[#7C3AED] shadow-xl shadow-[#7C3AED]/20 scale-105'
                    : 'border-[#E2E4E6] dark:border-[#2D3039]'
                } bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8`}
              >
                {plan.badge && (
                  <div className="absolute top-6 right-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-[6px] bg-[#7C3AED] text-white text-xs font-semibold">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-[#0D0F14] dark:text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                    {plan.description}
                  </p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-[#0D0F14] dark:text-white">
                      {plan.price}€
                    </span>
                    <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                      /{plan.period}
                    </span>
                  </div>
                </div>

                <Link
                  href={plan.ctaLink}
                  className={`block w-full text-center px-6 py-3 rounded-[10px] font-semibold mb-8 transition-all ${
                    plan.highlighted
                      ? 'bg-[#7C3AED] text-white hover:bg-[#6D28D9] shadow-lg shadow-[#7C3AED]/30'
                      : 'bg-[#17191F] dark:bg-white text-white dark:text-[#17191F] hover:bg-[#2D3039] dark:hover:bg-[#E2E4E6]'
                  }`}
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-4">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      {feature.included ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#147A3A]">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#9BA0A6]">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      )}
                      <span className={`text-sm ${feature.included ? 'text-[#0D0F14] dark:text-white' : 'text-[#9BA0A6] line-through'}`}>
                        {feature.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Enterprise Section */}
          <div className="max-w-4xl mx-auto mt-16">
            <div className="relative overflow-hidden rounded-[20px] border border-[#E2E4E6] dark:border-[#2D3039] bg-gradient-to-br from-[#F5F7F9] to-white dark:from-[#17191F] dark:to-[#0D0F14] p-12">
              <div className="absolute inset-0 bg-gradient-to-br from-[#7C3AED]/5 to-transparent pointer-events-none" />
              <div className="relative text-center">
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 bg-[#7C3AED]/10 rounded-[14px]">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#7C3AED]">
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-4">
                  Plan Entreprise sur-mesure
                </h3>
                <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6] mb-8 max-w-2xl mx-auto">
                  Pour les grandes organisations avec des besoins spécifiques : volumes élevés, intégrations personnalisées,
                  SLA garantis, formation sur site et accompagnement dédié.
                </p>
                <div className="grid md:grid-cols-3 gap-6 mb-8 text-left">
                  <div className="flex items-start gap-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-1 text-[#147A3A]">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <div>
                      <p className="font-semibold text-[#0D0F14] dark:text-white mb-1">Infrastructure dédiée</p>
                      <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">Base de données isolée, instance privée</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-1 text-[#147A3A]">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <div>
                      <p className="font-semibold text-[#0D0F14] dark:text-white mb-1">Intégrations personnalisées</p>
                      <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">Connecteurs sur-mesure pour vos outils</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-1 text-[#147A3A]">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <div>
                      <p className="font-semibold text-[#0D0F14] dark:text-white mb-1">SLA 99.99% uptime</p>
                      <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">Garantie contractuelle haute disponibilité</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-1 text-[#147A3A]">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <div>
                      <p className="font-semibold text-[#0D0F14] dark:text-white mb-1">Formation & onboarding</p>
                      <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">Sessions sur site, documentation privée</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-1 text-[#147A3A]">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <div>
                      <p className="font-semibold text-[#0D0F14] dark:text-white mb-1">Account Manager dédié</p>
                      <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">Point de contact unique et prioritaire</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-1 text-[#147A3A]">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <div>
                      <p className="font-semibold text-[#0D0F14] dark:text-white mb-1">Conformité avancée</p>
                      <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">ISO 27001, SOC 2, audit annuel</p>
                    </div>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-all shadow-lg shadow-[#7C3AED]/30"
                >
                  Demander un devis personnalisé
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 px-6 bg-[#F5F7F9] dark:bg-[#17191F]/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0D0F14] dark:text-white mb-4">
              Comparaison détaillée
            </h2>
            <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6]">
              Toutes les fonctionnalités par plan
            </p>
          </div>

          <div className="space-y-12">
            {comparisonFeatures.map((category, idx) => (
              <div key={idx} className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm overflow-hidden">
                <div className="bg-[#F5F7F9] dark:bg-[#0D0F14]/50 px-6 py-4 border-b border-[#E2E4E6] dark:border-[#2D3039]">
                  <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white">
                    {category.category}
                  </h3>
                </div>

                <div className="divide-y divide-[#E2E4E6] dark:divide-[#2D3039]">
                  {category.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-4 px-6 py-4 hover:bg-[#F5F7F9]/50 dark:hover:bg-[#0D0F14]/30 transition-colors">
                      <div className="col-span-1 text-sm font-medium text-[#0D0F14] dark:text-white mb-2 md:mb-0">
                        {item.name}
                      </div>
                      <div className="text-sm text-center text-[#4E525A] dark:text-[#9BA0A6]">
                        {typeof item.free === 'boolean' ? (
                          item.free ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline text-[#147A3A]">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline text-[#9BA0A6]">
                              <line x1="18" y1="6" x2="6" y2="18" />
                              <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                          )
                        ) : (
                          item.free
                        )}
                      </div>
                      <div className="text-sm text-center text-[#4E525A] dark:text-[#9BA0A6]">
                        {typeof item.pro === 'boolean' ? (
                          item.pro ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline text-[#147A3A]">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline text-[#9BA0A6]">
                              <line x1="18" y1="6" x2="6" y2="18" />
                              <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                          )
                        ) : (
                          item.pro
                        )}
                      </div>
                      <div className="text-sm text-center text-[#4E525A] dark:text-[#9BA0A6]">
                        {typeof item.business === 'boolean' ? (
                          item.business ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline text-[#147A3A]">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline text-[#9BA0A6]">
                              <line x1="18" y1="6" x2="6" y2="18" />
                              <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                          )
                        ) : (
                          item.business
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0D0F14] dark:text-white mb-4">
              Questions fréquentes
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm overflow-hidden"
              >
                <summary className="cursor-pointer px-6 py-4 font-semibold text-[#0D0F14] dark:text-white hover:bg-[#F5F7F9] dark:hover:bg-[#0D0F14]/30 transition-colors flex items-center justify-between">
                  {faq.question}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 group-open:rotate-180 transition-transform">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <div className="px-6 py-4 border-t border-[#E2E4E6] dark:border-[#2D3039] text-[#4E525A] dark:text-[#9BA0A6]">
                  {faq.answer}
                </div>
              </details>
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
                  <Link href="/pricing" className="text-sm text-[#7C3AED] font-medium">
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
