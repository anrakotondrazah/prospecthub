import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'
import { Users, Handshake, Zap } from 'lucide-react'

export const metadata = {
  title: 'Programme Partenaires | urcrm',
  description: 'Développez votre activité avec urcrm. Devenez revendeur, intégrateur ou partenaire technologique.',
}

const partnershipTypes = [
  {
    icon: Users,
    title: 'Revendeur',
    description: 'Commercialisez urcrm auprès de votre portefeuille clients et percevez une commission récurrente sur chaque vente.',
    benefits: [
      'Commission de 20% sur les ventes',
      'Accès à un tableau de bord dédié',
      'Support commercial personnalisé',
      'Formation produit complète',
    ],
  },
  {
    icon: Handshake,
    title: 'Intégrateur',
    description: 'Accompagnez vos clients dans le déploiement et la configuration de urcrm. Devenez expert certifié de la plateforme.',
    benefits: [
      'Certification officielle',
      'Rémunération par projet',
      'Support technique prioritaire',
      'Accès aux fonctionnalités en avant-première',
    ],
  },
  {
    icon: Zap,
    title: 'Technologique',
    description: 'Intégrez urcrm à votre solution via notre API. Créez des connecteurs personnalisés pour vos clients.',
    benefits: [
      'Documentation API complète',
      'Sandbox de développement',
      'Co-marketing sur les intégrations',
      'Support développeur dédié',
    ],
  },
]

const advantages = [
  {
    title: 'Commissions attractives',
    description: 'Jusqu\'à 20% de commission récurrente sur les abonnements de vos clients.',
  },
  {
    title: 'Support dédié',
    description: 'Une équipe à votre écoute pour vous accompagner dans vos projets.',
  },
  {
    title: 'Formation complète',
    description: 'Accès à nos webinaires, documentation et certifications officielles.',
  },
  {
    title: 'Co-marketing',
    description: 'Visibilité sur notre site, réseaux sociaux et lors d\'événements.',
  },
]

export default function PartnersPage() {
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
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Retour à l'accueil
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/20 mb-6">
                <Handshake className="w-4 h-4 text-[#7C3AED]" />
                <span className="text-sm font-medium text-[#7C3AED]">Rejoignez-nous</span>
              </div>
              <h1 className="text-[48px] md:text-[56px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
                Programme Partenaires
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                Développez votre activité avec urcrm. Devenez revendeur, intégrateur ou partenaire technologique.
              </p>
            </div>
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="partners" size="2xl" animate={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Types de partenariats */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Trois façons de collaborer
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {partnershipTypes.map((type) => {
              const IconComponent = type.icon
              return (
                <div
                  key={type.title}
                  className="border border-border rounded-[14px] p-8 bg-card hover:border-[#7C3AED]/30 transition-all duration-300 hover:shadow-lg hover:shadow-[#7C3AED]/5"
                >
                  <div className="w-14 h-14 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center mb-6">
                    <IconComponent className="w-7 h-7 text-[#7C3AED]" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">{type.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {type.description}
                  </p>
                  <ul className="space-y-3">
                    {type.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <div className="w-5 h-5 rounded-full bg-[#147A3A]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-3 h-3 text-[#147A3A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Les avantages du programme
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {advantages.map((advantage) => (
              <div
                key={advantage.title}
                className="border border-border rounded-[14px] p-6 bg-card"
              >
                <h3 className="text-lg font-semibold mb-2">{advantage.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Devenir partenaire */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="border border-border rounded-[14px] p-12 bg-gradient-to-br from-[#7C3AED]/5 to-[#7C3AED]/10">
            <Handshake className="w-12 h-12 text-[#7C3AED] mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">
              Prêt à devenir partenaire ?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Remplissez le formulaire ci-dessous et notre équipe partenariats vous recontactera sous 48h pour étudier votre candidature.
            </p>
            <div className="max-w-md mx-auto space-y-4">
              <input
                type="text"
                placeholder="Nom de votre entreprise"
                className="w-full px-4 py-3 rounded-[10px] border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50"
              />
              <input
                type="email"
                placeholder="Email professionnel"
                className="w-full px-4 py-3 rounded-[10px] border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50"
              />
              <select
                aria-label="Type de partenariat"
                className="w-full px-4 py-3 rounded-[10px] border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50"
              >
                <option value="">Type de partenariat souhaité</option>
                <option value="revendeur">Revendeur</option>
                <option value="integrateur">Intégrateur</option>
                <option value="technologique">Technologique</option>
              </select>
              <textarea
                placeholder="Présentez votre projet en quelques lignes..."
                rows={4}
                className="w-full px-4 py-3 rounded-[10px] border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 resize-none"
              />
              <button type="button" disabled className="w-full px-6 py-3 rounded-[10px] bg-primary/50 text-white/70 font-medium cursor-not-allowed">
                Bientôt disponible
              </button>
              <p className="text-xs text-muted-foreground">
                Ou contactez-nous directement : <a href="mailto:partners@urcrm.fr" className="text-[#7C3AED] hover:underline">partners@urcrm.fr</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
