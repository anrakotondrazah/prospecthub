import Link from 'next/link'
import Image from 'next/image'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
 title: 'Fonctionnalites | urcrm',
 description: 'Decouvrez toutes les fonctionnalites de urcrm : gestion des leads, enrichissement automatique, tableaux de bord, integrations et bien plus.',
}

const featureCategories = [
 {
  title: 'Gestion des Leads',
  description: 'Centralisez et qualifiez tous vos prospects en un seul endroit',
  icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  features: [
   { name: 'Scoring automatique', description: 'Algorithme de qualification base sur 15+ criteres (taille entreprise, secteur, engagement, budget estime)' },
   { name: 'Statuts personnalisables', description: 'Creez votre propre pipeline de qualification adapte a votre cycle de vente' },
   { name: 'Historique complet', description: 'Chaque interaction est tracee : emails, appels, notes, documents partages' },
   { name: 'Detection des doublons', description: 'IA de deduplication basee sur email, SIRET, nom entreprise et telephone' },
  ],
 },
 {
  title: 'Base Entreprises Francaise',
  description: 'Enrichissement automatique des donnees entreprises',
  icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  features: [
   { name: 'API SIRENE integree', description: 'Recuperation automatique : raison sociale, adresse siege, forme juridique, effectif, NAF/APE' },
   { name: 'Donnees financieres', description: 'Chiffre d\'affaires, resultat net, capital social via Pappers API (plan Pro)' },
   { name: 'Contacts dirigeants', description: 'Identification automatique des decideurs : PDG, DAF, directeurs commerciaux' },
   { name: 'Veille entreprise', description: 'Alertes sur les evenements : levees de fonds, nominations, demenagements' },
  ],
 },
 {
  title: 'Tableaux de Bord & Analytics',
  description: 'Visualisez vos performances en temps reel',
  icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  features: [
   { name: 'Dashboard temps reel', description: 'KPIs live : taux de conversion, velocite pipeline, revenue previsionnel, activite equipe' },
   { name: 'Rapports personnalisables', description: 'Creez vos propres vues avec filtres avances et exports planifies (CSV, Excel, PDF)' },
   { name: 'Previsions IA', description: 'Probabilite de closing calculee par machine learning sur votre historique' },
   { name: 'Comparaison periodes', description: 'Comparez vos performances : mois en cours vs precedent, trimestre N vs N-1' },
  ],
 },
 {
  title: 'Automatisation & Workflows',
  description: 'Gagnez du temps avec des processus automatises',
  icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  features: [
   { name: 'Workflows visuels', description: 'Interface no-code : declencheurs, conditions, actions multiples (email, webhook, mise a jour champs)' },
   { name: 'Email sequences', description: 'Campagnes de relance automatiques avec A/B testing et tracking ouvertures/clics' },
   { name: 'Rappels intelligents', description: 'Notifications contextuelles : lead inactif depuis X jours, contrat a renouveler' },
   { name: 'Webhooks temps reel', description: 'Synchronisez avec vos outils tiers : Zapier, n8n, Make, API REST custom' },
  ],
 },
 {
  title: 'Collaboration Equipe',
  description: 'Travaillez ensemble efficacement',
  icon: 'M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z',
  features: [
   { name: 'Affectation automatique', description: 'Round-robin, par secteur geographique, par expertise commercial, ou score lead' },
   { name: 'Commentaires & mentions', description: 'Discussions contextuelles sur chaque lead avec notifications @mention temps reel' },
   { name: 'Roles & permissions', description: 'Controle granulaire : admin, manager, commercial, lecture seule + permissions par pipeline' },
   { name: 'Logs d\'activite', description: 'Audit trail complet : qui a modifie quoi, quand, avec rollback possible' },
  ],
 },
 {
  title: 'Securite & Conformite',
  description: 'Vos donnees protegees selon les standards europeens',
  icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
  features: [
   { name: 'Multi-tenant RLS', description: 'Row-Level Security PostgreSQL : isolation stricte des donnees par organisation' },
   { name: 'RGPD natif', description: 'Consentement trace, droit a l\'oubli en 1 clic, portabilite des donnees, registre des traitements' },
   { name: 'Chiffrement en transit et au repos', description: 'TLS 1.3 en transit, AES-256 au repos, cles gerees par AWS KMS' },
   { name: 'Authentification forte', description: 'SSO SAML/OAuth2, 2FA recommande, rotation des tokens, sessions a duree limitee' },
  ],
 },
]

const integrations = [
 { name: 'Zapier', logo: '/logos/zapier.svg' },
 { name: 'n8n', logo: '/logos/n8n-light.svg', logoDark: '/logos/n8n-dark.svg' },
 { name: 'Make', logo: '/logos/make.svg' },
 { name: 'Slack', logo: '/logos/slack.svg' },
 { name: 'Gmail', logo: '/logos/gmail.svg' },
 { name: 'Outlook', logo: '/logos/outlook.svg' },
 { name: 'Google Sheets', logo: '/logos/google-sheets.svg' },
 { name: 'Airtable', logo: '/logos/airtable.svg' },
 { name: 'HubSpot', logo: '/logos/hubspot.svg' },
 { name: 'Salesforce', logo: '/logos/salesforce.svg' },
 { name: 'Pipedrive', logo: '/logos/pipedrive.svg', logoDark: '/logos/pipedrive-dark.svg' },
 { name: 'Calendly', logo: '/logos/calendly.svg' },
]

export default function FeaturesPage() {
 return (
  <>
   {/* Hero with Mascot */}
   <section className="pt-20 pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
      <div className="hidden md:block flex-shrink-0">
       <Mascot type="features" size="2xl" animate={false} />
      </div>
      <div className="flex-1 text-center md:text-left">
       <h1 className="text-[48px] md:text-[56px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
        Toutes les fonctionnalites
        <br />
        <span className="text-[#7C3AED]">pour votre croissance</span>
       </h1>
       <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
        Un CRM complet pense pour les PME francaises. Enrichissement automatique, workflows intelligents, securite RGPD native.
       </p>
      </div>
     </div>
    </div>
   </section>

   {/* Feature Categories */}
   <section className="py-24 px-6">
    <div className="max-w-7xl mx-auto space-y-24">
     {featureCategories.map((category, idx) => (
      <div
       key={idx}
       id={category.title.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}
       className="scroll-mt-24"
      >
       <div className="mb-12 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-[14px] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 mb-6">
         <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#7C3AED]" aria-hidden="true">
          <path d={category.icon} />
         </svg>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
         {category.title}
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
         {category.description}
        </p>
       </div>

       <div className="grid md:grid-cols-2 gap-6">
        {category.features.map((feature, featureIdx) => (
         <div
          key={featureIdx}
          className="group relative overflow-hidden rounded-[14px] border border-border bg-card/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] transition-all hover:shadow-lg"
         >
          <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <div className="relative">
           <h3 className="text-xl font-semibold text-foreground mb-3">
            {feature.name}
           </h3>
           <p className="text-muted-foreground leading-relaxed">
            {feature.description}
           </p>
          </div>
         </div>
        ))}
       </div>
      </div>
     ))}
    </div>
   </section>

   {/* Integrations */}
   <section className="py-24 px-6 bg-muted/50">
    <div className="max-w-6xl mx-auto">
     <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
       Integrations natives
      </h2>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
       Connectez urcrm a vos outils existants en quelques clics. Plus de 500 integrations disponibles via Zapier, n8n et Make.
      </p>
     </div>

     <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
      {integrations.map((integration, idx) => (
       <div
        key={idx}
        className="group relative overflow-hidden rounded-[14px] border border-border bg-card/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] transition-all hover:shadow-lg flex flex-col items-center justify-center gap-3"
       >
        <div className="w-12 h-12 rounded-[10px] flex items-center justify-center overflow-hidden bg-background">
         {integration.logoDark ? (
          <>
           <Image src={integration.logo} alt={integration.name} width={40} height={40} className="object-contain dark:hidden" />
           <Image src={integration.logoDark} alt={integration.name} width={40} height={40} className="object-contain hidden dark:block" />
          </>
         ) : (
          <Image src={integration.logo} alt={integration.name} width={40} height={40} className="object-contain" />
         )}
        </div>
        <span className="text-xs font-medium text-muted-foreground text-center">
         {integration.name}
        </span>
       </div>
      ))}
     </div>

     <div className="mt-12 text-center">
      <p className="text-sm text-muted-foreground mb-4">
       Vous ne trouvez pas votre outil ? Utilisez notre API REST ou creez des webhooks personnalises.
      </p>
      <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED] hover:underline">
       Demander une integration
       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
       </svg>
      </Link>
     </div>
    </div>
   </section>

   {/* CTA Section */}
   <section className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
     <div className="relative overflow-hidden rounded-[20px] border border-border bg-[#7C3AED] p-12 text-center">
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
      <div className="relative">
       <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Pret a transformer votre prospection ?
       </h2>
       <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
        Essayez urcrm gratuitement pendant 14 jours. Aucune carte bancaire requise.
       </p>
       <Link
        href="/auth/register"
        className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] bg-white rounded-[10px] hover:bg-[#F5F7F9] transition-all shadow-lg"
       >
        Commencer gratuitement
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
         <line x1="5" y1="12" x2="19" y2="12" />
         <polyline points="12 5 19 12 12 19" />
        </svg>
       </Link>
      </div>
     </div>
    </div>
   </section>
  </>
 )
}
