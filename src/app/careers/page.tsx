import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Minus, Lightbulb, Eye, Target, Scale } from 'lucide-react'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Carrières | urcrm',
  description: 'Rejoignez l\'équipe urcrm. Nous recherchons des talents passionnés pour révolutionner la prospection B2B en France.',
}

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'On remet en question les methodes traditionnelles. Si ca peut etre automatise, on l\'automatise.',
  },
  {
    icon: Eye,
    title: 'Transparence',
    description: 'Pas de politique interne. Les decisions sont expliquees, les chiffres partages avec l\'equipe.',
  },
  {
    icon: Target,
    title: 'Impact',
    description: 'Chaque fonctionnalite lancee touche de vrais utilisateurs. Pas de projets qui finissent au placard.',
  },
  {
    icon: Scale,
    title: 'Equilibre',
    description: 'On livre vite mais sans sacrifier la qualite de vie. Pas de crunch, pas de sprints infinis.',
  },
]

const perks = [
  {
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Rémunération compétitive',
    description: 'Salaire au-dessus du marché + stock-options pour tous les early members.',
  },
  {
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    title: 'Remote-first',
    description: 'Travaillez d\'où vous voulez en France. Bureau à Antananarivo disponible.',
  },
  {
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    title: 'Équilibre vie pro/perso',
    description: 'Pas de crunch. 35h/semaine réelles. Vacances illimitées.',
  },
  {
    icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
    title: 'Formation continue',
    description: '1500 EUR/an de budget formation. Conférences, livres, cours en ligne.',
  },
  {
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    title: 'Impact réel',
    description: 'Votre code touche des milliers d\'utilisateurs dès la semaine suivante.',
  },
  {
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    title: 'Équipe réduite',
    description: 'Pas de middle management. Échanges directs avec les fondateurs.',
  },
]

const openings = [
  {
    title: 'Full-Stack Engineer',
    type: 'CDI · Remote',
    location: 'France / Madagascar',
    description: 'Nous cherchons un.e développeur.se passionné.e pour construire des fonctionnalités qui impactent directement nos utilisateurs.',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL', 'Drizzle ORM'],
    responsibilities: [
      'Développer de nouvelles fonctionnalités end-to-end',
      'Maintenir et optimiser la base de code existante',
      'Participer aux décisions d\'architecture technique',
      'Collaborer avec l\'équipe produit sur les specs',
    ],
    requirements: [
      '3+ ans d\'expérience en développement web',
      'Maîtrise de React et TypeScript',
      'Expérience avec Next.js ou framework similaire',
      'Bon niveau en français et anglais technique',
      'Capacité à travailler de manière autonome',
    ],
    niceToHave: [
      'Expérience avec PostgreSQL et ORMs',
      'Connaissances en design systems',
      'Contributions open-source',
      'Expérience startup early-stage',
    ],
  },
  {
    title: 'Product Designer',
    type: 'CDI · Remote',
    location: 'France',
    description: 'Façonnez l\'expérience utilisateur d\'un CRM moderne. Nous voulons quelqu\'un qui challenge nos idées et pousse pour la simplicité.',
    stack: ['Figma', 'Design Systems', 'User Research', 'Prototyping'],
    responsibilities: [
      'Concevoir les nouveaux flows et fonctionnalités',
      'Maintenir et faire évoluer le design system',
      'Conduire des user interviews et tests',
      'Collaborer étroitement avec les développeurs',
    ],
    requirements: [
      '3+ ans d\'expérience en product design',
      'Portfolio démontrant du travail sur des produits SaaS B2B',
      'Maîtrise de Figma',
      'Approche user-centric et data-driven',
      'Excellente communication en français',
    ],
    niceToHave: [
      'Expérience CRM ou outils de vente',
      'Connaissances en accessibilité (WCAG)',
      'Compétences en front-end (HTML/CSS)',
      'Expérience avec des design systems établis',
    ],
  },
  {
    title: 'DevOps Engineer',
    type: 'CDI · Remote',
    location: 'France / Madagascar',
    description: 'Assurez la fiabilité et la scalabilité de notre infrastructure. Automatisez tout ce qui peut l\'être.',
    stack: ['Vercel', 'GitHub Actions', 'PostgreSQL', 'Monitoring', 'Docker'],
    responsibilities: [
      'Maintenir et optimiser l\'infrastructure de production',
      'Mettre en place les pipelines CI/CD',
      'Monitorer les performances et la disponibilité',
      'Automatiser les tâches d\'ops récurrentes',
    ],
    requirements: [
      '3+ ans d\'expérience en DevOps/SRE',
      'Maîtrise de Git et CI/CD (GitHub Actions ou similaire)',
      'Expérience avec des plateformes cloud (Vercel, AWS, GCP)',
      'Connaissance des bases de données PostgreSQL',
      'Capacité à gérer les incidents en autonomie',
    ],
    niceToHave: [
      'Expérience Vercel ou Next.js en production',
      'Compétences en sécurité applicative',
      'Scripting (Python, Bash)',
      'Expérience avec Terraform ou IaC',
    ],
  },
  {
    title: 'Customer Success Manager',
    type: 'CDI · Remote',
    location: 'France',
    description: 'Soyez la voix de nos clients. Aidez-les à réussir avec urcrm et remontez leurs feedbacks à l\'équipe produit.',
    stack: ['CRM', 'Support Tools', 'Analytics', 'Communication'],
    responsibilities: [
      'Onboarder et former les nouveaux clients',
      'Répondre aux questions techniques et fonctionnelles',
      'Identifier et résoudre les problèmes clients',
      'Collecter et synthétiser les feedbacks pour le produit',
    ],
    requirements: [
      '2+ ans d\'expérience en customer success ou support B2B',
      'Excellente communication écrite et orale en français',
      'Empathie et capacité d\'écoute',
      'Bon niveau technique (capable d\'apprendre un produit SaaS)',
      'Organisation et rigueur dans le suivi',
    ],
    niceToHave: [
      'Expérience avec un CRM (HubSpot, Salesforce, Pipedrive)',
      'Connaissances en prospection B2B',
      'Anglais courant',
      'Expérience startup',
    ],
  },
]

export default function CareersPage() {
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
              href="/about"
              className="hidden sm:flex px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              À propos
            </Link>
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
          </div>
        </div>
      </nav>

      {/* Hero with Mascot */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Mascot Left */}
            <div className="flex-shrink-0">
              <Mascot type="careers" size="2xl" animate={false} />
            </div>

            {/* Content Right */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 text-sm font-medium text-[#147A3A] bg-[#D1FAE5] rounded-full">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                4 postes ouverts
              </div>

              <h1 className="text-[42px] md:text-[52px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
                Rejoignez l&apos;aventure
                <br />
                <span className="text-[#7C3AED]">ProspectHub.</span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
                Une equipe reduite ou chaque membre a un impact direct. Pas de hierarchie lourde, que des gens passionnes qui construisent ensemble.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[32px] font-bold text-foreground mb-4">
              Nos valeurs
            </h2>
            <p className="text-lg text-muted-foreground">
              Ce qui guide nos decisions au quotidien
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, i) => {
              const Icon = value.icon
              return (
                <div
                  key={i}
                  className="p-6 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:border-[#7C3AED]/50 transition-all"
                >
                  <div className="w-12 h-12 mb-4 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#7C3AED]" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why join us */}
      <section className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              Pourquoi nous rejoindre
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ce que nous offrons à nos futurs talents
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, i) => (
              <div
                key={i}
                className="p-6 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:border-[#7C3AED] hover:shadow-lg hover:shadow-[#7C3AED]/10 transition-all"
              >
                <div className="w-12 h-12 mb-4 rounded-[10px] bg-muted flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={perk.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {perk.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {perk.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open positions */}
      <section className="pb-24 px-6 bg-muted">
        <div className="max-w-6xl mx-auto py-16">
          <div className="text-center mb-16">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              Postes ouverts
            </h2>
            <p className="text-lg text-muted-foreground">
              Trouvez votre prochain challenge
            </p>
          </div>

          <div className="space-y-8">
            {openings.map((job, i) => (
              <div
                key={i}
                className="p-8 bg-card/90 backdrop-blur-sm border border-border rounded-[14px] hover:border-[#7C3AED] hover:shadow-xl transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="2" y="7" width="20" height="14" rx="2" />
                          <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
                        </svg>
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        {job.location}
                      </span>
                    </div>
                  </div>
                  <Link
                    href={`/contact?subject=Candidature ${job.title}`}
                    className="relative flex-shrink-0 px-6 py-3 text-sm font-semibold text-white bg-[#7C3AED] rounded-[10px] overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-[#6D28D9] before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full active:scale-95"
                  >
                    Postuler
                  </Link>
                </div>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {job.description}
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-3">Stack technique</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.stack.map((tech, j) => (
                        <span
                          key={j}
                          className="px-3 py-1 text-xs font-medium text-[#7C3AED] bg-[#7C3AED]/10 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <h4 className="text-sm font-semibold text-foreground mt-6 mb-3">Responsabilités</h4>
                    <ul className="space-y-2">
                      {job.responsibilities.map((resp, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-3">Profil recherché</h4>
                    <ul className="space-y-2 mb-6">
                      {job.requirements.map((req, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#147A3A" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          {req}
                        </li>
                      ))}
                    </ul>

                    <h4 className="text-sm font-semibold text-foreground mb-3">Nice to have</h4>
                    <ul className="space-y-2">
                      {job.niceToHave.map((nice, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <Minus className="flex-shrink-0 mt-1 text-muted-foreground/50" size={12} />
                          {nice}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              Notre processus de recrutement
            </h2>
            <p className="text-lg text-muted-foreground">
              Transparent et respectueux de votre temps
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#7C3AED] text-white flex items-center justify-center font-bold">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">Candidature</h3>
                <p className="text-muted-foreground">
                  Envoyez-nous votre CV et un message expliquant pourquoi urcrm vous intéresse. Pas besoin de lettre de motivation formatée.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#7C3AED] text-white flex items-center justify-center font-bold">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">Premier échange (30 min)</h3>
                <p className="text-muted-foreground">
                  Visio avec un membre de l&apos;équipe. On discute de votre parcours, vos attentes, et on vous présente urcrm.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#7C3AED] text-white flex items-center justify-center font-bold">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">Test technique (3-4h)</h3>
                <p className="text-muted-foreground">
                  Un exercice pratique proche du travail réel. Rémunéré 200 EUR si vous passez 3h+ dessus.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#7C3AED] text-white flex items-center justify-center font-bold">
                4
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">Rencontre équipe (1h)</h3>
                <p className="text-muted-foreground">
                  Échange avec les fondateurs et 1-2 membres de l&apos;équipe. On discute culture, vision, et on répond à toutes vos questions.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#147A3A] text-white flex items-center justify-center font-bold">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">Offre</h3>
                <p className="text-muted-foreground">
                  On vous fait une proposition. Vous avez 1 semaine pour réfléchir, sans pression.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 p-6 bg-muted border border-border rounded-[14px]">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Délai total :</strong> 2-3 semaines maximum du premier contact à l&apos;offre.
              <br />
              <strong className="text-foreground">Feedback :</strong> Vous aurez un retour à chaque étape, même en cas de refus.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-[14px] border border-border bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] p-12 text-center">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Vous ne voyez pas le poste idéal ?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Envoyez-nous une candidature spontanée. Si vous êtes excellent dans ce que vous faites, on trouvera une place pour vous.
              </p>
              <Link
                href="/contact?subject=Candidature spontanée"
                className="relative inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-[#7C3AED] bg-white rounded-[10px] shadow-xl overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-[#7C3AED] before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full hover:text-white hover:shadow-2xl active:scale-95"
              >
                Candidature spontanée
              </Link>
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
              <Link href="/about" className="hover:text-foreground">À propos</Link>
              <Link href="/careers" className="text-foreground font-medium">Carrières</Link>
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
