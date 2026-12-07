import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'
import { FileText, Download, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Guides & Ressources | urcrm',
  description: 'Téléchargez nos guides gratuits pour maîtriser la prospection B2B. Templates, checklists et méthodologies pour optimiser votre CRM.',
}

const guides = [
  {
    title: 'Guide du débutant CRM',
    description: 'Découvrez les fondamentaux du CRM moderne : qualification des leads, suivi des opportunités, analyse des performances et automatisation.',
    format: 'PDF',
    pages: '25 pages',
    icon: FileText,
    color: 'from-[#7C3AED] to-[#6D28D9]',
  },
  {
    title: 'Templates emails de prospection',
    description: 'Une collection de 15 modèles d\'emails testés et optimisés pour chaque étape du tunnel de prospection B2B.',
    format: 'Google Docs',
    pages: 'En ligne',
    icon: FileText,
    color: 'from-[#EC4899] to-[#DB2777]',
  },
  {
    title: 'Checklist qualification leads',
    description: 'Les 20 questions essentielles pour qualifier vos prospects et ne plus perdre de temps sur des pistes non qualifiées.',
    format: 'PDF',
    pages: '5 pages',
    icon: FileText,
    color: 'from-[#10B981] to-[#059669]',
  },
  {
    title: 'ROI de l\'enrichissement automatique',
    description: 'Infographie interactive montrant comment l\'enrichissement de données augmente votre taux de conversion de 40% en moyenne.',
    format: 'Infographie',
    pages: 'Interactive',
    icon: FileText,
    color: 'from-[#F59E0B] to-[#D97706]',
  },
]

export default function GuidesPage() {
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
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-[48px] md:text-[56px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
                Guides & Ressources
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                Téléchargez nos guides gratuits pour maîtriser la prospection B2B
              </p>
            </div>
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="guides" size="2xl" animate={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {guides.map((guide, i) => {
              const Icon = guide.icon
              return (
                <div
                  key={i}
                  className="group p-8 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:border-[#7C3AED] hover:shadow-lg hover:shadow-[#7C3AED]/10 transition-all"
                >
                  {/* Icon */}
                  <div className={`w-16 h-16 mb-6 rounded-[14px] bg-gradient-to-br ${guide.color} flex items-center justify-center`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {guide.title}
                  </h3>

                  {/* Meta */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <span className="font-medium">{guide.format}</span>
                    <span>•</span>
                    <span>{guide.pages}</span>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {guide.description}
                  </p>

                  {/* Download button */}
                  <button
                    type="button"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] shadow-lg shadow-[#7C3AED]/20 hover:shadow-xl hover:shadow-[#7C3AED]/30 transition-all active:scale-95"
                  >
                    <Download className="w-5 h-5" />
                    <span>Télécharger</span>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Help CTA */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-[20px] border border-border bg-muted p-12 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Besoin d&apos;aide ?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Notre équipe support est là pour répondre à toutes vos questions sur l&apos;utilisation d&apos;urcrm et la mise en place de vos campagnes de prospection.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/help"
                className="relative w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] shadow-xl overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-[#6D28D9] before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full hover:shadow-2xl active:scale-95"
              >
                <span>Centre d&apos;aide</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="relative w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-foreground border-2 border-border rounded-[10px] backdrop-blur-sm overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-muted before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full hover:border-[#7C3AED] active:scale-95"
              >
                Nous contacter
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
              <Link href="/blog" className="hover:text-foreground">Blog</Link>
              <Link href="/guides" className="text-foreground font-medium">Guides</Link>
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
