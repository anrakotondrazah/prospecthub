import Link from 'next/link'
import { Mascot } from '@/components/ui/Mascot'
import { MarketingNavbar } from '@/components/layout/MarketingNavbar'
import { MarketingFooter } from '@/components/layout/MarketingFooter'
import {
 Brain,
 Sparkles,
 Zap,
 Target,
 AlertTriangle,
 Upload,
 RefreshCw,
 TrendingUp,
 Shield,
 Lock,
 Server,
 Plug,
 ArrowRight
} from 'lucide-react'

export const metadata = {
 title: 'Intelligence Artificielle | urcrm',
 description: 'Découvrez comment urcrm utilise l\'IA pour automatiser, enrichir et optimiser votre acquisition client.',
}

const aiFeatures = [
 {
  title: 'Enrichissement automatique',
  description: 'Completion des données manquantes via APIs et scraping intelligent',
  icon: Sparkles,
 },
 {
  title: 'Scoring predictif',
  description: 'Algorithmes de scoring pour prioriser vos meilleurs leads',
  icon: Target,
 },
 {
  title: 'Suggestions intelligentes',
  description: 'Recommandations personnalisees d\'actions a entreprendre',
  icon: Brain,
 },
 {
  title: 'Detection d\'anomalies',
  description: 'Identification automatique des doublons et erreurs',
  icon: AlertTriangle,
 },
]

const workflowSteps = [
 {
  number: 1,
  title: 'Importez vos leads',
  description: 'L\'IA analyse automatiquement vos données',
  icon: Upload,
 },
 {
  number: 2,
  title: 'Enrichissement',
  description: 'Completion des champs manquants en temps reel',
  icon: RefreshCw,
 },
 {
  number: 3,
  title: 'Priorisation',
  description: 'Scoring et recommandations pour convertir plus',
  icon: TrendingUp,
 },
]

const aiProviders = [
 {
  name: 'OpenAI',
  description: 'GPT-4 pour l\'analyse semantique',
 },
 {
  name: 'Anthropic Claude',
  description: 'Raisonnement avance et extraction de données',
 },
 {
  name: 'Mistral AI',
  description: 'Modèles francais pour la comprehension locale',
 },
]

export default function AIPage() {
 return (
  <div className="min-h-screen">
   {/* Navigation */}
   <MarketingNavbar />

   {/* Hero with Mascot */}
   <section className="pt-20 pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
      {/* Mascot - left side */}
      <div className="hidden md:block flex-shrink-0">
       <Mascot type="ai" size="2xl" animate={false} />
      </div>

      {/* Text content - right side */}
      <div className="flex-1 text-center md:text-left">
       <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
        Intelligence Artificielle
        <br />
        <span className="text-[#7C3AED]">au service de votre prospection</span>
       </h1>
       <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl leading-relaxed">
        urcrm utilise l&apos;IA pour automatiser, enrichir et optimiser votre acquisition client
       </p>
      </div>
     </div>
    </div>
   </section>

   {/* AI Technologies */}
   <section className="py-24 px-6">
    <div className="max-w-7xl mx-auto">
     <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-[#0D0F14] dark:text-white mb-4">
       Nos technologies IA
      </h2>
      <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto">
       Des algorithmes avances pour transformer vos données en opportunites
      </p>
     </div>

     <div className="grid md:grid-cols-2 gap-6">
      {aiFeatures.map((feature, idx) => (
       <div
        key={idx}
        className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-sm hover:-translate-y-1"
       >
        <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <div className="relative">
         <div className="inline-flex items-center justify-center w-14 h-14 rounded-[14px] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 mb-5">
          <feature.icon className="w-7 h-7 text-[#7C3AED]" />
         </div>
         <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-3">
          {feature.title}
         </h3>
         <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
          {feature.description}
         </p>
        </div>
       </div>
      ))}
     </div>
    </div>
   </section>

   {/* How it works */}
   <section className="py-24 px-6 bg-[#F5F7F9] dark:bg-[#17191F]/50">
    <div className="max-w-7xl mx-auto">
     <div className="text-center mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-[#0D0F14] dark:text-white mb-4">
       Comment ca marche
      </h2>
      <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto">
       Un processus simple et automatise en 3 etapes
      </p>
     </div>

     <div className="grid md:grid-cols-3 gap-8">
      {workflowSteps.map((step, idx) => (
       <div
        key={idx}
        className="relative"
       >
        <div className="relative rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
         <div className="absolute -top-4 left-8">
          <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center shadow-lg">
           <span className="text-white text-sm font-bold">{step.number}</span>
          </div>
         </div>

         <div className="mt-4">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-[14px] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 mb-5">
           <step.icon className="w-7 h-7 text-[#7C3AED]" />
          </div>
          <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-3">
           {step.title}
          </h3>
          <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
           {step.description}
          </p>
         </div>
        </div>

        {/* Connector arrow - hidden on last item */}
        {idx < workflowSteps.length - 1 && (
         <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
          <ArrowRight className="w-6 h-6 text-[#7C3AED]" />
         </div>
        )}
       </div>
      ))}
     </div>
    </div>
   </section>

   {/* AI Transparency */}
   <section className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
     <div className="text-center mb-16">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-[14px] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 mb-6">
       <Shield className="w-8 h-8 text-[#7C3AED]" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-[#0D0F14] dark:text-white mb-4">
       Transparence IA
      </h2>
      <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto">
       Notre engagement pour une IA responsable et ethique
      </p>
     </div>

     <div className="grid md:grid-cols-2 gap-6">
      <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6">
       <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-[10px] bg-[#147A3A]/10 dark:bg-[#147A3A]/20 flex items-center justify-center flex-shrink-0">
         <Brain className="w-5 h-5 text-[#147A3A]" />
        </div>
        <div>
         <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
          Assistant, pas remplacement
         </h3>
         <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
          L&apos;IA propose, vous decidez. Toutes les recommandations restent sous votre controle.
         </p>
        </div>
       </div>
      </div>

      <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6">
       <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-[10px] bg-[#147A3A]/10 dark:bg-[#147A3A]/20 flex items-center justify-center flex-shrink-0">
         <Server className="w-5 h-5 text-[#147A3A]" />
        </div>
        <div>
         <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
          Donnees traitees en France
         </h3>
         <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
          Conformite RGPD totale. Vos données restent en Europe et ne sont jamais revendues.
         </p>
        </div>
       </div>
      </div>

      <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6">
       <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-[10px] bg-[#147A3A]/10 dark:bg-[#147A3A]/20 flex items-center justify-center flex-shrink-0">
         <Lock className="w-5 h-5 text-[#147A3A]" />
        </div>
        <div>
         <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
          Pas de revente de données
         </h3>
         <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
          Vos données vous appartiennent. Elles ne sont jamais utilisees pour entrainer des modeles tiers.
         </p>
        </div>
       </div>
      </div>

      <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6">
       <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-[10px] bg-[#147A3A]/10 dark:bg-[#147A3A]/20 flex items-center justify-center flex-shrink-0">
         <Zap className="w-5 h-5 text-[#147A3A]" />
        </div>
        <div>
         <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
          Modèles audites et explicitables
         </h3>
         <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
          Chaque prediction peut etre expliquee. Transparence totale sur les criteres de decision.
         </p>
        </div>
       </div>
      </div>
     </div>
    </div>
   </section>

   {/* AI Integrations */}
   <section className="py-24 px-6 bg-[#F5F7F9] dark:bg-[#17191F]/50">
    <div className="max-w-6xl mx-auto">
     <div className="text-center mb-16">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-[14px] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 mb-6">
       <Plug className="w-8 h-8 text-[#7C3AED]" />
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-[#0D0F14] dark:text-white mb-4">
       Integrations IA
      </h2>
      <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto">
       Compatibilite avec les meilleurs modeles du marche
      </p>
     </div>

     <div className="grid md:grid-cols-3 gap-6 mb-12">
      {aiProviders.map((provider, idx) => (
       <div
        key={idx}
        className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 text-center"
       >
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-[14px] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 mb-4">
         <Brain className="w-6 h-6 text-[#7C3AED]" />
        </div>
        <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
         {provider.name}
        </h3>
        <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
         {provider.description}
        </p>
       </div>
      ))}
     </div>

     <div className="grid md:grid-cols-2 gap-6">
      <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6">
       <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-[10px] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 flex items-center justify-center flex-shrink-0">
         <Plug className="w-5 h-5 text-[#7C3AED]" />
        </div>
        <div>
         <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
          APIs ouvertes
         </h3>
         <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
          Integrez vos propres modeles IA via notre API REST complete et documentee.
         </p>
        </div>
       </div>
      </div>

      <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6">
       <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-[10px] bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 flex items-center justify-center flex-shrink-0">
         <Zap className="w-5 h-5 text-[#7C3AED]" />
        </div>
        <div>
         <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
          Webhooks pour automatisation
         </h3>
         <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
          Declenchez vos workflows personnalises sur chaque evenement IA en temps reel.
         </p>
        </div>
       </div>
      </div>
     </div>
    </div>
   </section>

   {/* CTA Section */}
   <section className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
     <div className="relative overflow-hidden rounded-[20px] border border-[#E2E4E6] dark:border-[#2D3039] bg-[#7C3AED] p-12 text-center">
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
      <div className="relative">
       <div className="inline-flex items-center justify-center w-16 h-16 rounded-[14px] bg-white/20 backdrop-blur-sm mb-6">
        <Sparkles className="w-8 h-8 text-white" />
       </div>
       <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Essayer l&apos;IA de urcrm
       </h2>
       <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
        Decouvrez comment l&apos;intelligence artificielle peut accelerer votre prospection des aujourd&apos;hui.
       </p>
       <Link
        href="/auth/register"
        className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] bg-white rounded-[10px] hover:bg-[#F5F7F9] transition-all shadow-lg"
       >
        Commencer gratuitement
        <ArrowRight className="w-5 h-5" />
       </Link>
      </div>
     </div>
    </div>
   </section>

   {/* Footer */}
   <MarketingFooter />
  </div>
 )
}
