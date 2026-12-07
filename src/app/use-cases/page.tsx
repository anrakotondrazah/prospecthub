import Link from 'next/link'
import { Mascot } from '@/components/ui/Mascot'
import { Phone, Calendar, Users, Target, PieChart, Briefcase, Rocket, Building2, MapPin, Mail } from 'lucide-react'

export const metadata = {
  title: 'Cas d\'usage | urcrm',
  description: 'Découvrez comment différents professionnels optimisent leur prospection au quotidien avec urcrm.',
}

const otherProfessions = [
  {
    icon: MapPin,
    title: 'Commerciaux terrain',
    description: 'Accès mobile, géolocalisation des prospects, itinéraires optimisés',
  },
  {
    icon: Mail,
    title: 'Équipes marketing',
    description: 'Segmentation avancée, campagnes ciblées, suivi des performances',
  },
  {
    icon: PieChart,
    title: 'Dirigeants PME',
    description: 'Vue d\'ensemble, tableaux de bord, indicateurs clés de performance',
  },
  {
    icon: Briefcase,
    title: 'Freelances',
    description: 'Simplicité d\'utilisation, tarifs accessibles, fonctionnalités essentielles',
  },
  {
    icon: Building2,
    title: 'Agences',
    description: 'Multi-clients, marque blanche, gestion d\'équipes',
  },
  {
    icon: Rocket,
    title: 'Startups',
    description: 'Scalabilité, intégrations API, croissance rapide',
  },
]

export default function UseCasesPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-[42px] sm:text-[56px] lg:text-[64px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
            Qui utilise urcrm ?
          </h1>
          <p className="text-[18px] sm:text-[20px] text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Découvrez comment différents professionnels optimisent leur prospection au quotidien
          </p>
        </div>
      </section>

      {/* Section Secrétariats */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="secretariat" size="xl" />
            </div>
            <div className="flex-1">
              <h2 className="text-[32px] sm:text-[40px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-4">
                Secrétariats et assistants
              </h2>
              <p className="text-[18px] text-muted-foreground mb-6 leading-relaxed">
                Gérez efficacement vos contacts, suivez les relances et organisez les rendez-vous de vos clients ou de votre équipe.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#7C3AED]/10 flex items-center justify-center mt-0.5">
                    <Calendar className="w-4 h-4 text-[#7C3AED]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Gain de temps considérable</h3>
                    <p className="text-muted-foreground text-[15px]">
                      Automatisez les tâches répétitives et concentrez-vous sur l'essentiel
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <Phone className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Moins d'oublis</h3>
                    <p className="text-muted-foreground text-[15px]">
                      Rappels automatiques pour ne jamais manquer une relance importante
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#7C3AED]/10 flex items-center justify-center mt-0.5">
                    <Users className="w-4 h-4 text-[#7C3AED]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Centralisation des informations</h3>
                    <p className="text-muted-foreground text-[15px]">
                      Toutes les données clients accessibles en un seul endroit
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Centres d'appels */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12">
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="callcenter" size="xl" />
            </div>
            <div className="flex-1">
              <h2 className="text-[32px] sm:text-[40px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-4">
                Centres d'appels
              </h2>
              <p className="text-[18px] text-muted-foreground mb-6 leading-relaxed">
                Optimisez votre prospection téléphonique, qualifiez vos leads et suivez vos campagnes en temps réel.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#7C3AED]/10 flex items-center justify-center mt-0.5">
                    <Target className="w-4 h-4 text-[#7C3AED]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Meilleur taux de contact</h3>
                    <p className="text-muted-foreground text-[15px]">
                      Données enrichies et vérifiées pour maximiser vos chances de succès
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#7C3AED]/10 flex items-center justify-center mt-0.5">
                    <Phone className="w-4 h-4 text-[#7C3AED]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Historique complet</h3>
                    <p className="text-muted-foreground text-[15px]">
                      Accédez instantanément à tous les échanges précédents avec chaque prospect
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#7C3AED]/10 flex items-center justify-center mt-0.5">
                    <PieChart className="w-4 h-4 text-[#7C3AED]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Scoring automatique</h3>
                    <p className="text-muted-foreground text-[15px]">
                      Priorisez automatiquement les prospects les plus prometteurs
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Autres métiers */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-[32px] sm:text-[40px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-4">
              Autres métiers
            </h2>
            <p className="text-[18px] text-muted-foreground max-w-2xl mx-auto">
              urcrm s'adapte à de nombreux profils et secteurs d'activité
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProfessions.map((profession, index) => {
              const Icon = profession.icon
              return (
                <div
                  key={index}
                  className="bg-background border border-border rounded-[14px] p-6 hover:border-[#7C3AED]/50 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center mb-4 group-hover:bg-[#7C3AED]/20 transition-colors">
                    <Icon className="w-6 h-6 text-[#7C3AED]" />
                  </div>
                  <h3 className="text-[20px] font-semibold text-foreground mb-2">
                    {profession.title}
                  </h3>
                  <p className="text-muted-foreground text-[15px] leading-relaxed">
                    {profession.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Section CTA Final */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[32px] sm:text-[40px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-4">
            Votre métier n'est pas listé ?
          </h2>
          <p className="text-[18px] text-muted-foreground mb-8 max-w-2xl mx-auto">
            Chaque entreprise a des besoins spécifiques. Discutons de votre cas d'usage pour voir comment urcrm peut vous aider.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-medium rounded-[10px] transition-colors"
            >
              Contactez-nous
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center justify-center px-6 py-3 border border-border hover:border-[#7C3AED]/50 text-foreground font-medium rounded-[10px] transition-colors"
            >
              Demander une démo
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
