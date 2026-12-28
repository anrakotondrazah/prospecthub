import Link from 'next/link'
import { Mascot } from '@/components/ui/Mascot'
import { MarketingNavbar } from '@/components/layout/MarketingNavbar'
import { MarketingFooter } from '@/components/layout/MarketingFooter'

export const metadata = {
 title: 'Centre d\'aide | urcrm',
 description: 'Trouvez de l\'aide et des ressources pour tirer le meilleur parti d\'urcrm. Guides, tutoriels, support et communauté.',
}

const categories = [
 {
  title: 'Premiers pas',
  description: 'Créez votre compte, configurez votre espace et lancez votre première campagne',
  articles: 12,
  href: 'https://prospecthub-docs-new.vercel.app/help/premiers-pas',
  icon: (
   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
   </svg>
  ),
 },
 {
  title: 'Gestion des contacts',
  description: 'Importez, organisez et enrichissez votre base de prospects',
  articles: 18,
  href: 'https://prospecthub-docs-new.vercel.app/help/contacts',
  icon: (
   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
   </svg>
  ),
 },
 {
  title: 'Campagnes email',
  description: 'Créez des campagnes personnalisées et suivez vos performances',
  articles: 15,
  href: 'https://prospecthub-docs-new.vercel.app/help/campagnes',
  icon: (
   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
   </svg>
  ),
 },
 {
  title: 'Automatisation',
  description: 'Configurez des workflows intelligents pour gagner du temps',
  articles: 10,
  href: 'https://prospecthub-docs-new.vercel.app/help/automatisation',
  icon: (
   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
   </svg>
  ),
 },
 {
  title: 'Pipeline commercial',
  description: 'Gérez vos opportunités et suivez vos ventes',
  articles: 14,
  href: 'https://prospecthub-docs-new.vercel.app/help/pipeline',
  icon: (
   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <line x1="12" y1="2" x2="12" y2="22" />
    <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
   </svg>
  ),
 },
 {
  title: 'Rapports et analyses',
  description: 'Créez des tableaux de bord et analysez vos KPIs',
  articles: 11,
  href: 'https://prospecthub-docs-new.vercel.app/help/rapports',
  icon: (
   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
   </svg>
  ),
 },
 {
  title: 'Intégrations',
  description: 'Connectez urcrm à vos outils préférés',
  articles: 20,
  href: 'https://prospecthub-docs-new.vercel.app/help/integrations',
  icon: (
   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" />
   </svg>
  ),
 },
 {
  title: 'Sécurité et conformité',
  description: 'RGPD, sécurité des données et bonnes pratiques',
  articles: 8,
  href: 'https://prospecthub-docs-new.vercel.app/help/securite',
  icon: (
   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
   </svg>
  ),
 },
 {
  title: 'API et développeurs',
  description: 'Documentation technique pour intégrer urcrm',
  articles: 16,
  href: 'https://prospecthub-docs-new.vercel.app/api/overview',
  icon: (
   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
   </svg>
  ),
 },
]

const popularArticles = [
 {
  title: 'Comment importer mes contacts depuis un fichier CSV',
  href: 'https://prospecthub-docs-new.vercel.app/help/contacts/importer-csv',
 },
 {
  title: 'Créer ma première campagne d\'emailing',
  href: 'https://prospecthub-docs-new.vercel.app/help/campagnes/premiere-campagne',
 },
 {
  title: 'Configurer les intégrations Gmail et Google Calendar',
  href: 'https://prospecthub-docs-new.vercel.app/help/integrations/gmail',
 },
 {
  title: 'Personnaliser mon pipeline de vente',
  href: 'https://prospecthub-docs-new.vercel.app/help/pipeline/personnaliser',
 },
 {
  title: 'Utiliser les variables de personnalisation dans mes emails',
  href: 'https://prospecthub-docs-new.vercel.app/help/campagnes/variables',
 },
 {
  title: 'Exporter mes données au format CSV',
  href: 'https://prospecthub-docs-new.vercel.app/help/contacts/exporter',
 },
]

export default function HelpPage() {
 return (
  <div className="min-h-screen">
   <MarketingNavbar />

   {/* Hero with mascot */}
   <section className="pt-20 pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
      <div className="hidden md:block flex-shrink-0">
       <Mascot type="help" size="2xl" animate={false} />
      </div>
      <div className="flex-1 text-center md:text-left">
       <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
        Comment pouvons-nous vous aider ?
       </h1>
       <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl leading-relaxed">
        Recherchez dans notre centre d&apos;aide ou explorez par catégorie
       </p>
      </div>
     </div>

     {/* Search */}
     <div className="max-w-2xl mx-auto">
      <div className="relative">
       <input
        type="text"
        placeholder="Rechercher dans l'aide..."
        className="w-full px-6 py-4 pl-14 text-base text-[#0D0F14] dark:text-white bg-white dark:bg-[#17191F] border border-[#E2E4E6] dark:border-[#2D3039] rounded-[14px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-all"
       />
       <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="absolute left-5 top-1/2 -translate-y-1/2 text-[#9BA0A6]"
        aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
       </svg>
      </div>
     </div>
    </div>
   </section>

   {/* Categories */}
   <section className="pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map((category, index) => (
       <Link
        key={index}
        href={category.href}
        className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-sm"
       >
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <div className="relative">
         <div className="mb-6 text-[#7C3AED]">{category.icon}</div>

         <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-3">
          {category.title}
         </h3>

         <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] mb-4 leading-relaxed">
          {category.description}
         </p>

         <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#9BA0A6]">
           {category.articles} articles
          </span>
          <svg
           width="20"
           height="20"
           viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           strokeWidth="2"
           className="text-[#7C3AED] opacity-0 group-hover:opacity-100 transition-opacity"
           aria-hidden="true">
           <line x1="5" y1="12" x2="19" y2="12" />
           <polyline points="12 5 19 12 12 19" />
          </svg>
         </div>
        </div>
       </Link>
      ))}
     </div>
    </div>
   </section>

   {/* Popular Articles */}
   <section className="pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="mb-8">
      <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-3">
       Articles populaires
      </h2>
      <p className="text-[#4E525A] dark:text-[#9BA0A6]">
       Les ressources les plus consultées ce mois-ci
      </p>
     </div>

     <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm divide-y divide-[#E2E4E6] dark:divide-[#2D3039]">
      {popularArticles.map((article, index) => (
       <Link
        key={index}
        href={article.href}
        className="flex items-center justify-between p-5 hover:bg-[#F5F7F9] dark:hover:bg-[#0D0F14] transition-colors"
       >
        <div className="flex items-center gap-4">
         <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-[#7C3AED] flex-shrink-0"
          aria-hidden="true">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
         </svg>
         <span className="text-sm font-medium text-[#0D0F14] dark:text-white">
          {article.title}
         </span>
        </div>
        <svg
         width="20"
         height="20"
         viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         strokeWidth="2"
         className="text-[#9BA0A6] flex-shrink-0"
         aria-hidden="true">
         <polyline points="9 18 15 12 9 6" />
        </svg>
       </Link>
      ))}
     </div>
    </div>
   </section>

   {/* Contact Support */}
   <section className="pb-24 px-6">
    <div className="max-w-4xl mx-auto">
     <div className="relative overflow-hidden rounded-[20px] border border-[#E2E4E6] dark:border-[#2D3039] bg-[#7C3AED] p-12 text-center">
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
      <div className="relative">
       <div className="mb-6 flex justify-center">
        <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-[14px] flex items-center justify-center">
         <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" aria-hidden="true">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
         </svg>
        </div>
       </div>

       <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Besoin d&apos;aide personnalisée ?
       </h2>
       <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
        Notre équipe support est disponible 7j/7 pour répondre à toutes vos questions
       </p>
       <div className="flex flex-wrap gap-4 justify-center">
        <Link
         href="/contact"
         className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] bg-white rounded-[10px] hover:bg-[#F5F7F9] transition-all shadow-lg"
        >
         Contacter le support
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
         </svg>
        </Link>
        <a
         href="https://prospecthub-docs-new.vercel.app/faq"
         target="_blank"
         rel="noopener noreferrer"
         className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white border-2 border-white/30 hover:border-white/50 rounded-[10px] transition-all backdrop-blur-sm"
        >
         Voir la FAQ
        </a>
       </div>
      </div>
     </div>
    </div>
   </section>

   <MarketingFooter />
  </div>
 )
}
