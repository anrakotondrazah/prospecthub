import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'
import { Mail, Download, Calendar } from 'lucide-react'

export const metadata = {
  title: 'Espace Presse | urcrm',
  description: 'Ressources pour les journalistes et médias. Communiqués de presse, kit média et contact presse.',
}

const pressReleases = [
  {
    date: '12 Décembre 2026',
    title: 'urcrm lève 500K€ pour accélérer son développement',
    excerpt: 'La startup française spécialisée dans le CRM pour PME annonce une levée de fonds auprès de business angels pour tripler son équipe et enrichir sa base de données.',
  },
  {
    date: '28 Octobre 2026',
    title: 'urcrm franchit la barre des 200 clients actifs',
    excerpt: 'Six mois après son lancement public, la plateforme CRM compte désormais 200 commerciaux actifs et 60 000+ entreprises indexées.',
  },
  {
    date: '15 Septembre 2026',
    title: 'Lancement de l\'enrichissement automatique de données',
    excerpt: 'urcrm déploie son module d\'enrichissement automatique via SIRET, permettant de révéler coordonnées et dirigeants en un clic.',
  },
]

const mediaKit = [
  {
    title: 'Logo & Identité visuelle',
    description: 'Logos SVG/PNG, couleurs officielles, guidelines',
    fileSize: '2.4 MB',
  },
  {
    title: 'Screenshots',
    description: 'Captures d\'écran haute résolution de la plateforme',
    fileSize: '8.1 MB',
  },
  {
    title: 'Chiffres clés',
    description: 'Métriques, croissance, statistiques actualisées',
    fileSize: '450 KB',
  },
]

export default function PressPage() {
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
                <Mail className="w-4 h-4 text-[#7C3AED]" />
                <span className="text-sm font-medium text-[#7C3AED]">Média & Communication</span>
              </div>
              <h1 className="text-[48px] md:text-[56px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
                Espace Presse
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                Ressources pour les journalistes et médias. Accédez à nos communiqués, kit média et contact presse.
              </p>
            </div>
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="press" size="2xl" animate={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Communiqués de presse */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Calendar className="w-8 h-8 text-[#7C3AED]" />
            Communiqués de presse
          </h2>
          <div className="space-y-6">
            {pressReleases.map((release) => (
              <div
                key={release.title}
                className="border border-border rounded-[14px] p-6 bg-card transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-sm text-muted-foreground">{release.date}</span>
                    <h3 className="text-xl font-semibold mt-2">{release.title}</h3>
                  </div>
                  <span className="text-xs px-3 py-1.5 rounded-full bg-muted text-muted-foreground font-medium flex-shrink-0">
                    Bientot
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {release.excerpt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kit média */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Download className="w-8 h-8 text-[#7C3AED]" />
            Kit média
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {mediaKit.map((item) => (
              <div
                key={item.title}
                className="border border-border rounded-[14px] p-6 bg-card transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center mb-4">
                  <Download className="w-6 h-6 text-[#7C3AED]" />
                </div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground font-medium flex-shrink-0">
                    Bientot
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {item.description}
                </p>
                <span className="text-xs text-muted-foreground">{item.fileSize}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact presse */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="border border-border rounded-[14px] p-12 bg-gradient-to-br from-[#7C3AED]/5 to-[#7C3AED]/10">
            <Mail className="w-12 h-12 text-[#7C3AED] mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4">
              Contact Presse
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Pour toute demande d'interview, information complémentaire ou partenariat média, contactez notre équipe communication.
            </p>
            <div className="flex flex-col gap-4">
              <a
                href="mailto:presse@urcrm.fr"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-medium transition-colors"
              >
                <Mail className="w-5 h-5" />
                presse@urcrm.fr
              </a>
              <p className="text-sm text-muted-foreground">
                Réponse sous 24h ouvrées
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
