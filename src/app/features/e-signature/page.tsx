'use client'

import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { MegaMenu, ThemeToggle, Footer } from '@/components/landing'
import {
 FileSignature, CheckCircle, Clock, Shield, Zap,
 Check, ArrowRight, Settings, Send, BarChart3
} from 'lucide-react'
import { motion, type Variants } from 'framer-motion'

const features = [
 {
  icon: 'zap',
  title: 'Workflow automatise',
  description: 'Envoyez des demandes de signature directement depuis vos automations ProspectHub. Declenchoz l\'envoi en un clic depuis votre pipeline commercial ou vos sequences d\'emails.',
 },
 {
  icon: 'shield',
  title: 'Conformite eIDAS',
  description: 'Signatures electroniques legalement valides en Europe. Conformite totale aux reglementations europeennes pour vos contrats, devis et documents juridiques.',
 },
 {
  icon: 'clock',
  title: 'Suivi en temps reel',
  description: 'Visualisez le statut de chaque signature dans votre dashboard. Rappels automatiques pour les documents en attente. Ne perdez plus de temps a relancer manuellement.',
 },
 {
  icon: 'checksign',
  title: 'Integration native',
  description: 'Aucune configuration complexe. Connectez OpenSign dans les parametres, et commencez a faire signer vos documents immediatement. Pas de code, pas de technique.',
 },
]

const featureIcons = {
 zap: Zap,
 shield: Shield,
 clock: Clock,
 checksign: FileSignature,
}

const steps = [
 {
  icon: Settings,
  title: 'Configurez OpenSign',
  description: 'Ajoutez vos identifiants OpenSign dans les parametres ProspectHub en quelques clics.',
 },
 {
  icon: Send,
  title: 'Creez une automation',
  description: 'Configurez des workflows pour automatiser l\'envoi de documents (action "Envoyer en signature" bientot disponible).', 
 },
 {
  icon: BarChart3,
  title: 'Suivez vos signatures',
  description: 'Consultez le dashboard pour voir qui a signe, qui est en attente, et relancez automatiquement.',
 },
]

const plans = [
 {
  name: 'Starter',
  price: '0',
  description: 'Pour decouvrir',
  features: ['0 signatures/mois', 'Upgrade requis', 'Support email'],
  cta: 'Commencer gratuitement',
  highlighted: false,
 },
 {
  name: 'Pro',
  price: '29',
  description: 'Pour les equipes',
  features: ['50 signatures/mois', 'Suivi en temps reel', 'Rappels automatiques', 'Support prioritaire'],
  cta: 'Essai gratuit 14 jours',
  highlighted: true,
 },
 {
  name: 'Enterprise',
  price: '79',
  description: 'Pour les grands volumes',
  features: ['Signatures illimitees', 'API dedicata', 'Personnalisation complete', 'Account manager'],
  cta: 'Contacter les ventes',
  highlighted: false,
 },
]

// Animation variants
const containerVariants: Variants = {
 hidden: { opacity: 0 },
 visible: {
  opacity: 1,
  transition: {
   staggerChildren: 0.15,
   delayChildren: 0.1
  }
 }
}

const itemVariants: Variants = {
 hidden: { opacity: 0, y: 20 },
 visible: {
  opacity: 1,
  y: 0,
  transition: {
   duration: 0.2
  }
 }
}

const sectionVariants: Variants = {
 hidden: { opacity: 0, y: 40 },
 visible: {
  opacity: 1,
  y: 0,
  transition: {
   duration: 0.2
  }
 }
}

export default function ESignaturePage() {
 return (
  <div className="min-h-screen bg-background">
   {/* Navigation */}
   <nav className="sticky top-0 z-50 h-[72px] border-b border-white/12 dark:border-white/08 glass-ios">
    <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
     <Link href="/" className="flex items-center gap-3 group" aria-label="urcrm - Accueil">
      <div className="w-10 h-10 bg-[#7C3AED] rounded-[10px] flex items-center justify-center shadow-lg shadow-gray-200 dark:shadow-gray-800 group-hover:shadow-xl transition-all duration-300">
       <Logo size="sm" color="white" animated />
      </div>
      <div className="flex flex-col">
       <LogoText className="text-xl" />
       <span className="text-xs text-muted-foreground/70 tracking-wide hidden sm:block">Our CRM is Your CRM.</span>
      </div>
     </Link>

     <MegaMenu />

     <div className="flex items-center gap-2">
      <ThemeToggle />
      <Link
       href="/demo"
       className="hidden sm:flex px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
       Demo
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
   <section className="pt-20 pb-24 px-6">
    <motion.div
     className="max-w-4xl mx-auto text-center"
     variants={containerVariants}
     initial="hidden"
     animate="visible"
    >
     <motion.h1
      variants={itemVariants}
      className="text-[48px] md:text-[56px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6"
     >
      Signature electronique integree
     </motion.h1>

     <motion.p
      variants={itemVariants}
      className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto"
     >
      Faites signer vos documents en quelques clics, directement depuis ProspectHub.
      Workflow automatise, conformite eIDAS, suivi en temps reel.
     </motion.p>

     {/* Hero Benefits List */}
     <motion.div
      variants={itemVariants}
      className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10 max-w-3xl mx-auto"
     >
      <div className="flex items-center gap-2">
       <div className="w-5 h-5 rounded-full bg-[#147A3A]/10 flex items-center justify-center flex-shrink-0">
        <Check className="w-3 h-3 text-[#147A3A]" />
       </div>
       <span className="text-sm font-medium text-foreground">Conformite eIDAS</span>
      </div>
      <div className="flex items-center gap-2">
       <div className="w-5 h-5 rounded-full bg-[#147A3A]/10 flex items-center justify-center flex-shrink-0">
        <Check className="w-3 h-3 text-[#147A3A]" />
       </div>
       <span className="text-sm font-medium text-foreground">Integration OpenSign</span>
      </div>
      <div className="flex items-center gap-2">
       <div className="w-5 h-5 rounded-full bg-[#147A3A]/10 flex items-center justify-center flex-shrink-0">
        <Check className="w-3 h-3 text-[#147A3A]" />
       </div>
       <span className="text-sm font-medium text-foreground">Automatisation complete</span>
      </div>
     </motion.div>

     <motion.div
      variants={itemVariants}
      className="flex flex-col sm:flex-row items-center justify-center gap-4"
     >
      <Link
       href="/auth/register"
       className="relative w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-[#7C3AED] rounded-[10px] shadow-lg shadow-gray-200 dark:shadow-gray-800 overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-white before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full hover:text-[#7C3AED] active:scale-95"
      >
       Essayer gratuitement
      </Link>
      <Link
       href="/demo"
       className="relative w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-foreground bg-card/80 backdrop-blur-sm border-2 border-border rounded-[10px] overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-[#7C3AED] before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full hover:text-white hover:border-[#7C3AED] active:scale-95"
      >
       Voir la demo
      </Link>
     </motion.div>

     <motion.p
      variants={itemVariants}
      className="mt-6 text-sm text-muted-foreground/70"
     >
      Essai gratuit 14 jours. Aucune carte bancaire requise.
     </motion.p>
    </motion.div>
   </section>

   {/* Features Section */}
   <motion.section
    className="py-24 px-6 bg-muted"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={sectionVariants}
   >
    <div className="max-w-7xl mx-auto">
     <div className="text-center mb-16">
      <h2 className="text-[36px] font-bold text-foreground mb-4">
       Tout ce dont vous avez besoin
      </h2>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
       Signature electronique professionnelle integree a votre CRM
      </p>
     </div>

     <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map((feature, i) => {
       const IconComponent = featureIcons[feature.icon as keyof typeof featureIcons]
       return (
        <div
         key={i}
         className="group cursor-pointer p-6 bg-card border border-border rounded-[14px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200"
        >
         <div className="w-12 h-12 mb-4 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center">
          <IconComponent className="w-6 h-6 text-[#7C3AED] transition-colors duration-200 group-hover:text-primary" />
         </div>
         <h3 className="text-lg font-semibold text-foreground mb-2">
          {feature.title}
         </h3>
         <p className="text-muted-foreground leading-relaxed">
          {feature.description}
         </p>
        </div>
       )
      })}
     </div>
    </div>
   </motion.section>

   {/* How It Works */}
   <motion.section
    className="py-24 px-6"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={sectionVariants}
   >
    <div className="max-w-5xl mx-auto">
     <div className="text-center mb-16">
      <h2 className="text-[36px] font-bold text-foreground mb-4">
       Comment ca marche
      </h2>
      <p className="text-lg text-muted-foreground">
       3 etapes pour digitaliser vos signatures
      </p>
     </div>

     <div className="space-y-12">
      {steps.map((step, i) => {
       const IconComponent = step.icon
       return (
        <div key={i} className="flex flex-col md:flex-row items-center gap-8">
         <div className="group cursor-pointer flex-1 p-6 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200">
          <div className="flex items-start gap-4">
           <div className="w-12 h-12 rounded-[10px] bg-[#7C3AED] flex items-center justify-center flex-shrink-0">
            <IconComponent className="w-6 h-6 text-white" />
           </div>
           <div>
            <h3 className="text-xl font-bold text-foreground mb-2">
             {i + 1}. {step.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
             {step.description}
            </p>
           </div>
          </div>
         </div>
        </div>
       )
      })}
     </div>
    </div>
   </motion.section>

   {/* Pricing */}
   <motion.section
    className="py-24 px-6 bg-muted"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={sectionVariants}
   >
    <div className="max-w-7xl mx-auto">
     <div className="text-center mb-16 max-w-5xl mx-auto">
      <h2 className="text-[36px] font-bold text-foreground mb-4">
       Choisissez votre plan
      </h2>
      <p className="text-lg text-muted-foreground">
       Tarifs incluant la signature electronique
      </p>
     </div>

     <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {plans.map((plan, i) => (
       <div
        key={i}
        className={`group cursor-pointer p-8 rounded-[20px] hover:-translate-y-1 hover:shadow-lg transition-all duration-200 ${
         plan.highlighted
          ? 'bg-[#17191F] text-white ring-2 ring-primary shadow-xl shadow-primary/10'
          : 'bg-card border border-border hover:border-primary/20'
        }`}
       >
        <h3 className={`text-xl font-semibold mb-2 ${plan.highlighted ? 'text-white' : 'text-foreground'}`}>
         {plan.name}
        </h3>
        <p className={`text-sm mb-6 ${plan.highlighted ? 'text-white/70' : 'text-muted-foreground'}`}>
         {plan.description}
        </p>
        <div className="mb-6">
         <span className={`text-[48px] font-bold ${plan.highlighted ? 'text-white' : 'text-foreground'}`}>
          {plan.price}
         </span>
         <span className={plan.highlighted ? 'text-white/70' : 'text-muted-foreground'}>
          EUR/mois
         </span>
        </div>
        <ul className="space-y-3 mb-8">
         {plan.features.map((feature, j) => (
          <li key={j} className="flex items-center gap-3">
           <Check
            className={`w-5 h-5 ${plan.highlighted ? 'text-[#22C55E]' : 'text-[#147A3A]'}`}
           />
           <span className={plan.highlighted ? 'text-white/90' : 'text-muted-foreground'}>
            {feature}
           </span>
          </li>
         ))}
        </ul>
        <Link
         href={plan.name === 'Enterprise' ? '/contact' : '/auth/register'}
         className={`relative block w-full py-3 text-center font-semibold rounded-[10px] overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full active:scale-95 transition-transform ${
          plan.highlighted
           ? 'bg-card text-foreground before:bg-[#7C3AED] hover:text-white'
           : 'bg-[#17191F] text-white before:bg-[#7C3AED]'
         }`}
        >
         {plan.cta}
        </Link>
       </div>
      ))}
     </div>
    </div>
   </motion.section>

   {/* CTA Final */}
   <motion.section
    className="py-24 px-6 bg-[#7C3AED] relative overflow-hidden"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: "-100px" }}
    variants={sectionVariants}
   >
    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
    <div className="max-w-4xl mx-auto text-center relative z-10 px-6">
     <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
      Pret a digitaliser vos signatures?
     </h2>
     <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
      Rejoignez les entreprises qui ont deja automatise leurs processus de signature.
      Essai gratuit, sans engagement, sans carte bancaire.
     </p>
     <Link
      href="/auth/register"
      className="inline-flex items-center gap-2 px-8 py-4 rounded-[10px] bg-white text-[#7C3AED] hover:bg-white/95 transition-colors text-lg font-medium shadow-xl"
     >
      Demarrer gratuitement
      <ArrowRight className="w-5 h-5" />
     </Link>
     <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-white/80">
      <span className="flex items-center gap-2">
       <Check className="w-4 h-4 text-white" />
       14 jours d essai gratuit
      </span>
      <span className="flex items-center gap-2">
       <Check className="w-4 h-4 text-white" />
       Pas de carte bancaire
      </span>
      <span className="flex items-center gap-2">
       <Check className="w-4 h-4 text-white" />
       Annulation a tout moment
      </span>
     </div>
    </div>
   </motion.section>

   {/* Footer */}
   <Footer />
  </div>
 )
}
