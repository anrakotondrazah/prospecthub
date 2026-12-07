import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'À propos | urcrm',
  description: 'Découvrez urcrm, la solution CRM conçue pour les PME françaises. Notre mission : simplifier la prospection commerciale avec des données vérifiées.',
}

const values = [
  {
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Transparence',
    description: 'Chaque donnée affiche sa source et sa date de vérification. Pas de promesses creuses, que des faits vérifiables.',
  },
  {
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    title: 'Simplicité',
    description: 'Un CRM qui se prend en main en 10 minutes. Pas de formation de 3 jours, pas de consultant externe.',
  },
  {
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Réactivité',
    description: 'Support humain sous 24h, déploiement de nouvelles fonctionnalités chaque semaine.',
  },
  {
    icon: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3',
    title: 'Équité',
    description: 'Pas de tarifs cachés ni de frais surprise. Ce qui est annoncé est ce que vous payez.',
  },
]

const team = [
  {
    name: 'Andry Eudes',
    role: 'Fondateur & CTO',
    bio: 'Développeur full-stack passionné par l\'automatisation. 5+ ans d\'expérience dans le développement de solutions B2B.',
    image: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2',
  },
  {
    name: 'Sophie Martin',
    role: 'Head of Product',
    bio: 'Ex-HubSpot. Obsédée par l\'UX et la simplicité. Transforme les retours clients en fonctionnalités concrètes.',
    image: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2',
  },
  {
    name: 'Thomas Dubois',
    role: 'Lead Engineer',
    bio: 'Expert en architecture scalable. A construit des systèmes gérant 10M+ de requêtes par jour.',
    image: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2',
  },
  {
    name: 'Claire Leroy',
    role: 'Customer Success',
    bio: 'Votre alliée pour réussir avec urcrm. Répond à toutes vos questions et recueille vos feedbacks.',
    image: 'M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2',
  },
]

const milestones = [
  { year: '2025', event: 'Lancement de la version beta privée' },
  { year: '2026 Q1', event: 'Ouverture au public - 50 premiers clients' },
  { year: '2026 Q2', event: '150+ commerciaux actifs, 50K+ entreprises indexées' },
  { year: '2026 Q4', event: 'Intégration enrichissement automatique' },
]

export default function AboutPage() {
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
      <section className="pt-20 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-[48px] md:text-[56px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
                Nous construisons le CRM
                <br />
                <span className="text-[#7C3AED]">que nous aurions voulu avoir.</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                Pas de bullshit marketing. Pas de fonctionnalites gadget.
                <br />
                Juste un outil qui aide les commerciaux a faire leur metier.
              </p>
            </div>
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="about" size="2xl" animate={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="relative overflow-hidden rounded-[20px] border border-border bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] p-12 md:p-16">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Notre mission</h2>
              <p className="text-lg text-white/95 leading-relaxed max-w-3xl">
                Rendre la prospection B2B accessible aux PME françaises. Pendant des années, les bons outils de prospection étaient réservés aux grandes entreprises avec des budgets conséquents. Nous changeons ça.
                <br /><br />
                urcrm combine une base de données d&apos;entreprises vérifiées, un CRM moderne, et des outils d&apos;automatisation. Le tout à un prix juste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              Nos valeurs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ce qui guide nos décisions au quotidien
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <div
                key={i}
                className="p-8 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:border-[#7C3AED] hover:shadow-lg hover:shadow-[#7C3AED]/10 transition-all"
              >
                <div className="w-14 h-14 mb-6 rounded-[14px] bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={value.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="pb-24 px-6 bg-muted">
        <div className="max-w-6xl mx-auto py-16">
          <div className="text-center mb-16">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              L&apos;équipe
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une petite équipe concentrée sur l&apos;essentiel
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div
                key={i}
                className="p-6 bg-card/90 backdrop-blur-sm border border-border rounded-[14px] hover:shadow-lg transition-all"
              >
                <div className="w-20 h-20 mb-4 mx-auto rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={member.image} />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-foreground text-center mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-[#7C3AED] font-medium text-center mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed text-center">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              Notre histoire
            </h2>
            <p className="text-lg text-muted-foreground">
              D&apos;une idée à un produit utilisé par 150+ commerciaux
            </p>
          </div>

          <div className="space-y-8">
            {milestones.map((milestone, i) => (
              <div key={i} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-24 pt-1">
                  <span className="text-sm font-bold text-[#7C3AED]">{milestone.year}</span>
                </div>
                <div className="flex-shrink-0 w-4 h-4 mt-1 rounded-full bg-[#7C3AED] ring-4 ring-[#7C3AED]/20" />
                <div className="flex-1 min-w-0 pb-8 border-l-2 border-border -ml-2 pl-8">
                  <p className="text-foreground leading-relaxed break-words">{milestone.event}</p>
                </div>
              </div>
            ))}
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-24 pt-1">
                <span className="text-sm font-bold text-muted-foreground">À venir</span>
              </div>
              <div className="flex-shrink-0 w-4 h-4 mt-1 rounded-full border-2 border-[#7C3AED] bg-background" />
              <div className="flex-1 pl-8 -ml-2">
                <p className="text-muted-foreground leading-relaxed">
                  Votre feedback façonne notre roadmap. Contactez-nous pour nous dire ce que vous attendez d&apos;urcrm.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              Chiffres clés
            </h2>
            <p className="text-lg text-muted-foreground">
              Notre impact en quelques chiffres
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-8 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:border-[#7C3AED] hover:shadow-lg hover:shadow-[#7C3AED]/10 transition-all">
              <div className="text-[48px] font-bold text-[#7C3AED] mb-2">50K+</div>
              <p className="text-muted-foreground font-medium">Entreprises indexées</p>
            </div>
            <div className="text-center p-8 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:border-[#7C3AED] hover:shadow-lg hover:shadow-[#7C3AED]/10 transition-all">
              <div className="text-[48px] font-bold text-[#7C3AED] mb-2">99.9%</div>
              <p className="text-muted-foreground font-medium">Disponibilité uptime</p>
            </div>
            <div className="text-center p-8 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:border-[#7C3AED] hover:shadow-lg hover:shadow-[#7C3AED]/10 transition-all">
              <div className="text-[48px] font-bold text-[#7C3AED] mb-2">1000+</div>
              <p className="text-muted-foreground font-medium">Utilisateurs actifs</p>
            </div>
            <div className="text-center p-8 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:border-[#7C3AED] hover:shadow-lg hover:shadow-[#7C3AED]/10 transition-all">
              <div className="text-[48px] font-bold text-[#7C3AED] mb-2">24/7</div>
              <p className="text-muted-foreground font-medium">Support disponible</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-[20px] border border-border bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] p-12 text-center">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Rejoignez l&apos;aventure
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Essayez urcrm gratuitement. 10 crédits offerts pour débloquer vos premiers leads.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/auth/register"
                  className="relative w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-[#7C3AED] bg-white rounded-[10px] shadow-xl overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-[#7C3AED] before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full hover:text-white hover:shadow-2xl active:scale-95"
                >
                  Commencer gratuitement
                </Link>
                <Link
                  href="/careers"
                  className="relative w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white border-2 border-white/40 rounded-[10px] backdrop-blur-sm overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-white before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full hover:text-[#7C3AED] hover:border-white active:scale-95"
                >
                  On recrute
                </Link>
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
              <Link href="/about" className="text-foreground font-medium">À propos</Link>
              <Link href="/careers" className="hover:text-foreground">Carrières</Link>
              <Link href="/privacy" className="hover:text-foreground">Confidentialité</Link>
              <Link href="/terms" className="hover:text-foreground">CGU</Link>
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
