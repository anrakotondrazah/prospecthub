import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'
import { Video, Calendar, Play, Mail } from 'lucide-react'

export const metadata = {
  title: 'Webinaires | urcrm',
  description: 'Formations gratuites en direct avec nos experts. Apprenez à maîtriser l\'enrichissement de données et les bonnes pratiques CRM.',
}

const upcomingWebinars = [
  {
    title: 'Maîtriser l\'enrichissement de données',
    date: '15 Janvier 2027',
    time: '14h00',
    duration: '60 min',
    description: 'Découvrez comment enrichir automatiquement vos contacts avec des données vérifiées. SIRET, emails, téléphones et dirigeants en un clic.',
  },
  {
    title: 'CRM et automatisation : les bonnes pratiques',
    date: '22 Janvier 2027',
    time: '11h00',
    duration: '45 min',
    description: 'Automatisez vos workflows commerciaux pour gagner 10h par semaine. Zapier, n8n, webhooks : on vous montre tout.',
  },
]

const replays = [
  {
    title: 'Introduction à urcrm',
    duration: '45 min',
    views: '1 200',
    description: 'Tour complet de la plateforme : leads, pipeline, tableaux de bord et enrichissement automatique.',
  },
  {
    title: 'Optimiser son pipeline de vente',
    duration: '60 min',
    views: '890',
    description: 'Structurez votre processus commercial de A à Z. Scoring, qualification, suivi et relances automatiques.',
  },
  {
    title: 'RGPD et prospection',
    duration: '30 min',
    views: '650',
    description: 'Prospectez en toute conformité. Consentement, opt-out, durée de conservation : tout ce qu\'il faut savoir.',
  },
]

export default function WebinarsPage() {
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
                <Video className="w-4 h-4 text-[#7C3AED]" />
                <span className="text-sm font-medium text-[#7C3AED]">Formations gratuites</span>
              </div>
              <h1 className="text-[48px] md:text-[56px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
                Webinaires
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                Formations gratuites en direct avec nos experts. Devenez autonome sur urcrm en moins d'une heure.
              </p>
            </div>
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="webinars" size="2xl" animate={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Prochains webinaires */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Calendar className="w-8 h-8 text-[#7C3AED]" />
            Prochains webinaires
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {upcomingWebinars.map((webinar) => (
              <div
                key={webinar.title}
                className="border border-border rounded-[14px] p-6 bg-card hover:border-[#7C3AED]/30 transition-all duration-300 hover:shadow-lg hover:shadow-[#7C3AED]/5"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{webinar.date}</span>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] font-medium">
                    {webinar.time}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3">{webinar.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {webinar.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-sm text-muted-foreground">{webinar.duration}</span>
                  <button type="button" disabled className="px-4 py-2 rounded-[10px] bg-primary/50 text-white/70 font-medium cursor-not-allowed text-sm">
                    Bientôt disponible
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Replays disponibles */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Play className="w-8 h-8 text-[#7C3AED]" />
            Replays disponibles
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {replays.map((replay) => (
              <div
                key={replay.title}
                className="border border-border rounded-[14px] p-6 bg-card transition-all duration-300 opacity-70"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center">
                    <Play className="w-6 h-6 text-[#7C3AED]" />
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground font-medium">
                    Bientot
                  </span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{replay.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {replay.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>{replay.duration}</span>
                  <span>•</span>
                  <span>{replay.views} vues</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Newsletter */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="border border-border rounded-[14px] p-12 bg-gradient-to-br from-[#7C3AED]/5 to-[#7C3AED]/10">
            <Mail className="w-12 h-12 text-[#7C3AED] mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">
              Ne manquez aucun webinaire
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Recevez les invitations à nos prochains webinaires et accédez aux replays en avant-première.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="votre@email.fr"
                className="flex-1 px-4 py-3 rounded-[10px] border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50"
              />
              <button type="button" disabled className="px-6 py-3 rounded-[10px] bg-primary/50 text-white/70 font-medium cursor-not-allowed whitespace-nowrap">
                Bientôt disponible
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
