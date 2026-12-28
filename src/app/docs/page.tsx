import Link from 'next/link'
import { Mascot } from '@/components/ui/Mascot'
import { MarketingNavbar } from '@/components/layout/MarketingNavbar'
import { MarketingFooter } from '@/components/layout/MarketingFooter'
import { Book, Code, Settings, HelpCircle, Zap, Users, FileText, Shield } from 'lucide-react'

export const metadata = {
 title: 'Documentation | urcrm',
 description: 'Documentation complete pour maitriser urcrm. Guides, API, parametres et centre d\'aide.',
}

const mainSections = [
 {
  title: 'Demarrage rapide',
  description: 'Configurez votre compte et lancez votre premiere campagne en 5 minutes',
  href: 'https://prospecthub-docs-new.vercel.app/getting-started/quick-start',
  icon: Zap,
  color: 'from-[#7C3AED] to-[#6D28D9]',
 },
 {
  title: 'Guides complets',
  description: 'Apprenez a utiliser chaque fonctionnalite etape par etape',
  href: 'https://prospecthub-docs-new.vercel.app/',
  icon: Book,
  color: 'from-[#EC4899] to-[#DB2777]',
 },
 {
  title: 'API Reference',
  description: 'Documentation technique pour integrer urcrm a vos outils',
  href: 'https://prospecthub-docs-new.vercel.app/api/overview',
  icon: Code,
  color: 'from-[#10B981] to-[#059669]',
 },
 {
  title: 'Centre d\'aide',
  description: 'Reponses aux questions frequentes et support',
  href: '/help',
  icon: HelpCircle,
  color: 'from-[#F59E0B] to-[#D97706]',
 },
]

const featureDocs = [
 {
  title: 'Leads & Contacts',
  description: 'Importez, qualifiez et convertissez vos prospects',
  href: 'https://prospecthub-docs-new.vercel.app/features/leads',
  icon: Users,
 },
 {
  title: 'Pipeline de ventes',
  description: 'Gerez vos opportunites en mode Kanban',
  href: 'https://prospecthub-docs-new.vercel.app/features/deals',
  icon: FileText,
 },
 {
  title: 'Automatisations',
  description: 'Creez des workflows intelligents',
  href: 'https://prospecthub-docs-new.vercel.app/features/automations',
  icon: Zap,
 },
 {
  title: 'Parametres',
  description: 'Configurez urcrm selon vos besoins',
  href: 'https://prospecthub-docs-new.vercel.app/settings/account',
  icon: Settings,
 },
 {
  title: 'Securite & RGPD',
  description: 'Conformite et protection des donnees',
  href: 'https://prospecthub-docs-new.vercel.app/settings/security',
  icon: Shield,
 },
 {
  title: 'Integrations',
  description: 'Connectez vos outils favoris',
  href: 'https://prospecthub-docs-new.vercel.app/settings/integrations',
  icon: Code,
 },
]

export default function DocsPage() {
 return (
  <div className="min-h-screen bg-background">
   <MarketingNavbar />

   {/* Hero with mascot */}
   <section className="pt-20 pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="flex flex-col md:flex-row-reverse items-center gap-8">
      <div className="hidden md:block flex-shrink-0">
       <Mascot type="docs" size="2xl" animate={false} />
      </div>
      <div className="flex-1 text-center md:text-left">
       <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
        Documentation
       </h1>
       <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl leading-relaxed">
        Tout ce dont vous avez besoin pour maitriser urcrm
       </p>
      </div>
     </div>
    </div>
   </section>

   {/* Main Sections */}
   <section className="pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="grid md:grid-cols-2 gap-6">
      {mainSections.map((section, i) => {
       const Icon = section.icon
       return (
        <Link
         key={i}
         href={section.href}
         className="group relative overflow-hidden p-8 rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm hover:border-[#7C3AED] hover:shadow-lg transition-all"
        >
         <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

         <div className="relative">
          <div className={`w-14 h-14 mb-6 rounded-[14px] bg-gradient-to-br ${section.color} flex items-center justify-center`}>
           <Icon className="w-7 h-7 text-white" />
          </div>

          <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-2 group-hover:text-[#7C3AED] transition-colors">
           {section.title}
          </h3>

          <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
           {section.description}
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#7C3AED]">
           <span>Explorer</span>
           <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="group-hover:translate-x-1 transition-transform"
            aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
           </svg>
          </div>
         </div>
        </Link>
       )
      })}
     </div>
    </div>
   </section>

   {/* Feature Documentation */}
   <section className="pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-8">
      Documentation par fonctionnalite
     </h2>

     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {featureDocs.map((doc, i) => {
       const Icon = doc.icon
       return (
        <Link
         key={i}
         href={doc.href}
         className="group flex items-start gap-4 p-6 rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm hover:border-[#7C3AED] hover:bg-[#F5F7F9] dark:hover:bg-[#1D1F27] transition-all"
        >
         <div className="w-10 h-10 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#7C3AED]/20 transition-colors">
          <Icon className="w-5 h-5 text-[#7C3AED]" />
         </div>

         <div>
          <h3 className="font-semibold text-[#0D0F14] dark:text-white mb-1 group-hover:text-[#7C3AED] transition-colors">
           {doc.title}
          </h3>
          <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
           {doc.description}
          </p>
         </div>
        </Link>
       )
      })}
     </div>
    </div>
   </section>

   {/* Full Documentation CTA */}
   <section className="pb-24 px-6">
    <div className="max-w-4xl mx-auto">
     <div className="relative overflow-hidden rounded-[20px] border border-[#E2E4E6] dark:border-[#2D3039] bg-gradient-to-br from-[#7C3AED]/5 to-transparent p-12 text-center">
      <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-4">
       Documentation complete
      </h2>
      <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6] mb-8 max-w-2xl mx-auto">
       Accedez a plus de 100 articles, guides et tutoriels pour maitriser urcrm
      </p>
      <Link
       href="https://prospecthub-docs-new.vercel.app/"
       className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
      >
       <span>Ouvrir la documentation</span>
       <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true">
        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
       </svg>
      </Link>
     </div>
    </div>
   </section>

   <MarketingFooter />
  </div>
 )
}
