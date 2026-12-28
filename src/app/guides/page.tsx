import Link from 'next/link'
import { Mascot } from '@/components/ui/Mascot'
import { MarketingNavbar } from '@/components/layout/MarketingNavbar'
import { MarketingFooter } from '@/components/layout/MarketingFooter'
import { FileText, ArrowRight } from 'lucide-react'

export const metadata = {
 title: 'Guides & Ressources | urcrm',
 description: 'Téléchargez nos guides gratuits pour maîtriser la prospection B2B. Templates, checklists et méthodologies pour optimiser votre CRM.',
}

const guides = [
 {
  title: 'Guide du debutant CRM',
  description: 'Decouvrez les fondamentaux du CRM moderne : qualification des leads, suivi des opportunites, analyse des performances et automatisation.',
  format: 'PDF',
  pages: '25 pages',
  icon: FileText,
  color: 'from-[#7C3AED] to-[#6D28D9]',
  slug: 'guide-debutant-crm',
 },
 {
  title: 'Templates emails de prospection',
  description: 'Une collection de 15 modeles d\'emails testes et optimises pour chaque etape du tunnel de prospection B2B.',
  format: 'Google Docs',
  pages: 'En ligne',
  icon: FileText,
  color: 'from-[#EC4899] to-[#DB2777]',
  slug: 'templates-emails-prospection',
 },
 {
  title: 'Checklist qualification leads',
  description: 'Les 20 questions essentielles pour qualifier vos prospects et ne plus perdre de temps sur des pistes non qualifiees.',
  format: 'PDF',
  pages: '5 pages',
  icon: FileText,
  color: 'from-[#10B981] to-[#059669]',
  slug: 'checklist-qualification-leads',
 },
 {
  title: 'ROI de l\'enrichissement automatique',
  description: 'Infographie interactive montrant comment l\'enrichissement de donnees augmente votre taux de conversion de 40% en moyenne.',
  format: 'Infographie',
  pages: 'Interactive',
  icon: FileText,
  color: 'from-[#F59E0B] to-[#D97706]',
  slug: 'roi-enrichissement',
 },
]

export default function GuidesPage() {
 return (
  <div className="min-h-screen">
   <MarketingNavbar />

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
         className="group p-8 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:border-[#7C3AED] hover:shadow-lg hover:shadow-sm transition-all"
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

         {/* Guide link */}
         <Link
          href={`https://prospecthub-docs-new.vercel.app/guides/${guide.slug}`}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
         >
          <span>Consulter le guide</span>
          <ArrowRight className="w-5 h-5" />
         </Link>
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
       <a
        href="https://prospecthub-docs-new.vercel.app/help"
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-[#7C3AED] rounded-[10px] shadow-xl overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-[#6D28D9] before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full hover:shadow-2xl active:scale-95"
       >
        <span>Centre d&apos;aide</span>
        <ArrowRight className="w-5 h-5" />
       </a>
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

   <MarketingFooter />
  </div>
 )
}
