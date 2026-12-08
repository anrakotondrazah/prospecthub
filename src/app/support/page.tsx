import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'
import { MessageCircle, Mail, Phone, HelpCircle, Book, Activity, Bug, Clock } from 'lucide-react'

export const metadata = {
 title: 'Support technique | urcrm',
 description: 'Notre équipe est là pour vous aider à résoudre vos problèmes. Chat en direct, email, téléphone.',
}

export default function SupportPage() {
 return (
  <div className="min-h-screen">
   {/* Navigation */}
   <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
    <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
     <Link href="/" className="flex items-center gap-3 group">
      <div className="w-10 h-10 bg-[#7C3AED] rounded-[10px] flex items-center justify-center shadow-lg shadow-gray-200 dark:shadow-gray-800 group-hover:shadow-xl transition-all duration-300">
       <Logo size="sm" color="white" animated />
      </div>
      <div className="flex flex-col">
       <LogoText className="text-xl" />
       <span className="text-xs text-[#6B7280] dark:text-[#8B949E] tracking-wide">Our CRM is Your CRM.</span>
      </div>
     </Link>

     <div className="hidden sm:flex items-center gap-3">
      <Link
       href="/auth/login"
       className="px-4 py-2 text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors"
      >
       Connexion
      </Link>
      <Link
       href="/auth/register"
       className="px-4 py-2 text-sm font-medium text-white bg-[#17191F] dark:bg-white dark:text-[#17191F] rounded-[10px] hover:bg-[#2D3039] dark:hover:bg-[#E2E4E6] transition-colors"
      >
       Commencer
      </Link>
     </div>
    </div>
   </nav>

   {/* Hero with mascot */}
   <section className="pt-20 pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
      <div className="hidden md:block flex-shrink-0">
       <Mascot type="support" size="2xl" animate={false} />
      </div>
      <div className="flex-1 text-center md:text-left">
       <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
        Support technique
       </h1>
       <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl leading-relaxed">
        Notre équipe est là pour vous aider à résoudre vos problèmes
       </p>
      </div>
     </div>
    </div>
   </section>

   {/* Choisissez votre canal */}
   <section className="pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="mb-8">
      <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-3">
       Choisissez votre canal
      </h2>
      <p className="text-[#4E525A] dark:text-[#9BA0A6]">
       Contactez-nous par le moyen qui vous convient le mieux
      </p>
     </div>

     <div className="grid md:grid-cols-3 gap-6">
      {/* Chat en direct */}
      <div className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 transition-all opacity-70">
       <div className="relative">
        <div className="mb-6 w-14 h-14 bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 rounded-[14px] flex items-center justify-center">
         <MessageCircle className="w-7 h-7 text-[#7C3AED]" />
        </div>

        <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-3">
         Chat en direct
        </h3>

        <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] mb-4 leading-relaxed">
         Réponse immédiate pendant les heures d&apos;ouverture
        </p>

        <div className="flex items-center gap-2 text-xs">
         <span className="px-2 py-1 rounded-full bg-[#E2E4E6] dark:bg-[#2D3039] text-[#4E525A] dark:text-[#9BA0A6] font-medium">
          Bientot disponible
         </span>
        </div>
       </div>
      </div>

      {/* Email */}
      <div className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-sm cursor-pointer">
       <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

       <div className="relative">
        <div className="mb-6 w-14 h-14 bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 rounded-[14px] flex items-center justify-center">
         <Mail className="w-7 h-7 text-[#7C3AED]" />
        </div>

        <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-3">
         Email
        </h3>

        <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] mb-4 leading-relaxed">
         support@urcrm.fr
         <br />
         Réponse sous 24h
        </p>

        <a
         href="mailto:support@urcrm.fr"
         className="text-xs font-medium text-[#7C3AED] hover:text-[#6D28D9] transition-colors"
        >
         Envoyer un email
        </a>
       </div>
      </div>

      {/* Téléphone */}
      <div className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-sm cursor-pointer">
       <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

       <div className="relative">
        <div className="mb-6 w-14 h-14 bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 rounded-[14px] flex items-center justify-center">
         <Phone className="w-7 h-7 text-[#7C3AED]" />
        </div>

        <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-3">
         Téléphone
        </h3>

        <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] mb-4 leading-relaxed">
         +33 1 83 62 40 00
         <br />
         Lun-Ven 9h-18h
        </p>

        <a
         href="tel:+33183624000"
         className="text-xs font-medium text-[#7C3AED] hover:text-[#6D28D9] transition-colors"
        >
         Appeler maintenant
        </a>
       </div>
      </div>
     </div>
    </div>
   </section>

   {/* FAQ Section */}
   <section className="pb-16 px-6">
    <div className="max-w-4xl mx-auto">
     <div className="mb-8">
      <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-3">
       Questions fréquentes
      </h2>
      <p className="text-[#4E525A] dark:text-[#9BA0A6]">
       Trouvez rapidement des réponses aux questions les plus courantes
      </p>
     </div>

     <div className="space-y-4">
      {[
       {
        question: 'Comment créer mon premier lead dans urcrm ?',
        answer: 'Pour créer un lead, accédez à la section "Leads" depuis le menu principal, puis cliquez sur "+ Nouveau lead". Remplissez les informations de base (nom, email, entreprise) et cliquez sur "Créer". Vous pouvez ensuite enrichir automatiquement les données via le bouton "Enrichir".',
       },
       {
        question: 'Comment configurer les automations email ?',
        answer: 'Allez dans "Paramètres" > "Automations", puis cliquez sur "+ Nouvelle automation". Choisissez un déclencheur (ex: nouveau lead, statut modifié), définissez vos conditions, et configurez l\'action (envoi d\'email, notification, webhook). Testez toujours votre automation avant de l\'activer.',
       },
       {
        question: 'Comment connecter mon email professionnel ?',
        answer: 'Dans "Paramètres" > "Intégrations" > "Email", cliquez sur "Connecter Gmail" ou "Connecter Outlook". Suivez le processus OAuth pour autoriser urcrm. Une fois connecté, vos emails seront synchronisés et vous pourrez envoyer directement depuis l\'interface.',
       },
       {
        question: 'Comment exporter mes données ?',
        answer: 'Accédez à la section que vous souhaitez exporter (Leads, Contacts, Opportunités), cliquez sur le menu "..." en haut à droite, puis "Exporter en CSV". Vous pouvez filtrer vos données avant l\'export et choisir les colonnes à inclure.',
       },
       {
        question: 'Quels sont les différents plans tarifaires disponibles ?',
        answer: 'urcrm propose 4 plans : Starter (49€/mois, 1 utilisateur), Pro (99€/mois, 5 utilisateurs), Business (249€/mois, utilisateurs illimités), et Enterprise (sur devis, fonctionnalités avancées). Consultez notre page Tarifs pour comparer les fonctionnalités.',
       },
       {
        question: 'Comment annuler mon abonnement ?',
        answer: 'Pour annuler, allez dans "Paramètres" > "Facturation" > "Gérer mon abonnement", puis cliquez sur "Annuler l\'abonnement". Vous conservez l\'accès jusqu\'à la fin de votre période de facturation. Vos données sont conservées 30 jours après l\'annulation.',
       },
       {
        question: 'Comment contacter le support technique ?',
        answer: 'Vous pouvez nous contacter par email à support@urcrm.fr (réponse sous 24h) ou par téléphone au +33 1 83 62 40 00 (Lun-Ven 9h-18h). Les plans Business et Enterprise bénéficient d\'un support prioritaire avec temps de réponse garanti.',
       },
       {
        question: 'L\'enrichissement de données est-il automatique ?',
        answer: 'Oui, l\'enrichissement peut être automatique ou manuel. Dans "Paramètres" > "Enrichissement", activez "Enrichissement automatique" pour que chaque nouveau lead soit enrichi dès sa création. Vous pouvez aussi enrichir manuellement via le bouton "Enrichir" sur chaque fiche.',
       },
       {
        question: 'Combien de contacts puis-je importer ?',
        answer: 'Les limites d\'import dépendent de votre plan : Starter (5 000 contacts), Pro (25 000), Business (100 000), Enterprise (illimité). Vous pouvez importer vos contacts via CSV, Excel, ou connexion directe à Google Contacts.',
       },
       {
        question: 'Mes données sont-elles sécurisées et conformes RGPD ?',
        answer: 'Oui, urcrm est hébergé en Europe (AWS Paris), certifié ISO 27001, et 100% conforme RGPD. Vos données sont chiffrées en transit (TLS 1.3) et au repos (AES-256). Nous ne partageons jamais vos données avec des tiers sans votre consentement explicite.',
       },
       {
        question: 'Puis-je personnaliser mon pipeline de vente ?',
        answer: 'Absolument. Allez dans "Paramètres" > "Pipeline", puis modifiez les étapes selon votre processus commercial. Vous pouvez ajouter, supprimer, réorganiser les étapes, définir des probabilités de conversion, et créer plusieurs pipelines pour différents produits.',
       },
       {
        question: 'Comment inviter des membres d\'équipe ?',
        answer: 'Dans "Paramètres" > "Équipe", cliquez sur "+ Inviter un membre", entrez son email et choisissez son rôle (Admin, Utilisateur, Lecture seule). La personne recevra un email d\'invitation avec un lien pour créer son compte. Vous pouvez gérer les permissions par utilisateur.',
       },
      ].map((faq, index) => (
       <details
        key={index}
        className="group rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm overflow-hidden"
       >
        <summary className="flex items-center justify-between p-6 cursor-pointer list-none hover:bg-[#F5F7F9] dark:hover:bg-[#0D0F14] transition-colors">
         <h3 className="text-base font-semibold text-[#0D0F14] dark:text-white pr-4">
          {faq.question}
         </h3>
         <svg 
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-[#7C3AED] flex-shrink-0 transition-transform group-open:rotate-180"
          aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
         </svg>
        </summary>
        <div className="px-6 pb-6 pt-0">
         <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
          {faq.answer}
         </p>
        </div>
       </details>
      ))}
     </div>

     <div className="mt-8 text-center">
      <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] mb-4">
       Vous ne trouvez pas votre réponse ?
      </p>
      <Link
       href="/help"
       className="inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED] hover:text-[#6D28D9] transition-colors"
      >
       Consultez le centre d&apos;aide complet
       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
       </svg>
      </Link>
     </div>
    </div>
   </section>

   {/* Avant de nous contacter */}
   <section className="pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="mb-8">
      <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-3">
       Avant de nous contacter
      </h2>
      <p className="text-[#4E525A] dark:text-[#9BA0A6]">
       Explorez ces ressources pour trouver rapidement une solution
      </p>
     </div>

     <div className="grid md:grid-cols-3 gap-6">
      {/* Centre d'aide */}
      <Link
       href="/help"
       className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-sm"
      >
       <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 rounded-[10px] flex items-center justify-center flex-shrink-0">
         <HelpCircle className="w-6 h-6 text-[#7C3AED]" />
        </div>
        <div className="flex-1">
         <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
          Centre d&apos;aide
         </h3>
         <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
          80% des questions trouvent réponse ici
         </p>
        </div>
       </div>
      </Link>

      {/* Documentation */}
      <Link
       href="/docs"
       className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-sm"
      >
       <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 rounded-[10px] flex items-center justify-center flex-shrink-0">
         <Book className="w-6 h-6 text-[#7C3AED]" />
        </div>
        <div className="flex-1">
         <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
          Documentation
         </h3>
         <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
          Guides et tutoriels détaillés
         </p>
        </div>
       </div>
      </Link>

      {/* Statut services */}
      <Link
       href="/status"
       className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-6 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-sm"
      >
       <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 rounded-[10px] flex items-center justify-center flex-shrink-0">
         <Activity className="w-6 h-6 text-[#7C3AED]" />
        </div>
        <div className="flex-1">
         <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
          Statut des services
         </h3>
         <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
          Vérifiez si un incident est en cours
         </p>
        </div>
       </div>
      </Link>
     </div>
    </div>
   </section>

   {/* Signaler un bug */}
   <section className="pb-16 px-6">
    <div className="max-w-4xl mx-auto">
     <div className="relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
      <div className="mb-6 flex items-center gap-3">
       <div className="w-12 h-12 bg-[#B42318]/10 dark:bg-[#B42318]/20 rounded-[10px] flex items-center justify-center">
        <Bug className="w-6 h-6 text-[#B42318]" />
       </div>
       <h2 className="text-2xl font-bold text-[#0D0F14] dark:text-white">
        Signaler un bug
       </h2>
      </div>

      <p className="text-[#4E525A] dark:text-[#9BA0A6] mb-6">
       Notre équipe technique analysera votre signalement sous 24h
      </p>

      <form className="space-y-5">
       <div>
        <label htmlFor="email" className="block text-sm font-medium text-[#0D0F14] dark:text-white mb-2">
         Email
        </label>
        <input
         type="email"
         id="email"
         name="email"
         placeholder="votre@email.com"
         className="w-full px-4 py-3 text-sm text-[#0D0F14] dark:text-white bg-white dark:bg-[#0D0F14] border border-[#E2E4E6] dark:border-[#2D3039] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-all"
         required
        />
       </div>

       <div>
        <label htmlFor="description" className="block text-sm font-medium text-[#0D0F14] dark:text-white mb-2">
         Description du problème
        </label>
        <textarea
         id="description"
         name="description"
         rows={6}
         placeholder="Décrivez le problème rencontré, les étapes pour le reproduire, et le comportement attendu..."
         className="w-full px-4 py-3 text-sm text-[#0D0F14] dark:text-white bg-white dark:bg-[#0D0F14] border border-[#E2E4E6] dark:border-[#2D3039] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-all resize-none"
         required
        />
       </div>

       <div>
        <label htmlFor="screenshot" className="block text-sm font-medium text-[#0D0F14] dark:text-white mb-2">
         Capture d&apos;écran (optionnel)
        </label>
        <input
         type="file"
         id="screenshot"
         name="screenshot"
         accept="image/*"
         className="w-full px-4 py-3 text-sm text-[#0D0F14] dark:text-white bg-white dark:bg-[#0D0F14] border border-[#E2E4E6] dark:border-[#2D3039] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-all file:mr-4 file:py-2 file:px-4 file:rounded-[10px] file:border-0 file:text-sm file:font-medium file:bg-[#7C3AED]/10 file:text-[#7C3AED] hover:file:bg-[#7C3AED]/20"
        />
       </div>

       <button
        type="button"
        disabled
        className="w-full md:w-auto px-6 py-3 text-sm font-semibold text-white/70 bg-primary/50 rounded-[10px] cursor-not-allowed"
       >
        Bientôt disponible
       </button>
      </form>
     </div>
    </div>
   </section>

   {/* SLA par plan */}
   <section className="pb-24 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="mb-8 text-center">
      <div className="inline-flex items-center justify-center w-14 h-14 bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 rounded-[14px] mb-4">
       <Clock className="w-7 h-7 text-[#7C3AED]" />
      </div>
      <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-3">
       SLA par plan
      </h2>
      <p className="text-[#4E525A] dark:text-[#9BA0A6]">
       Temps de réponse garanti selon votre abonnement
      </p>
     </div>

     <div className="overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm">
      <div className="overflow-x-auto">
       <table className="w-full">
        <thead>
         <tr className="border-b border-[#E2E4E6] dark:border-[#2D3039] bg-[#F5F7F9] dark:bg-[#0D0F14]">
          <th className="px-6 py-4 text-left text-sm font-semibold text-[#0D0F14] dark:text-white">
           Plan
          </th>
          <th className="px-6 py-4 text-left text-sm font-semibold text-[#0D0F14] dark:text-white">
           Canaux
          </th>
          <th className="px-6 py-4 text-left text-sm font-semibold text-[#0D0F14] dark:text-white">
           Temps de réponse
          </th>
         </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E4E6] dark:divide-[#2D3039]">
         <tr className="hover:bg-[#F5F7F9] dark:hover:bg-[#0D0F14] transition-colors">
          <td className="px-6 py-4">
           <div className="text-sm font-semibold text-[#0D0F14] dark:text-white">
            Starter
           </div>
          </td>
          <td className="px-6 py-4">
           <div className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
            Support email
           </div>
          </td>
          <td className="px-6 py-4">
           <div className="text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6]">
            48h
           </div>
          </td>
         </tr>
         <tr className="hover:bg-[#F5F7F9] dark:hover:bg-[#0D0F14] transition-colors">
          <td className="px-6 py-4">
           <div className="text-sm font-semibold text-[#0D0F14] dark:text-white">
            Pro
           </div>
          </td>
          <td className="px-6 py-4">
           <div className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
            Chat + Email
           </div>
          </td>
          <td className="px-6 py-4">
           <div className="text-sm font-medium text-[#4E525A] dark:text-[#9BA0A6]">
            24h
           </div>
          </td>
         </tr>
         <tr className="hover:bg-[#F5F7F9] dark:hover:bg-[#0D0F14] transition-colors">
          <td className="px-6 py-4">
           <div className="text-sm font-semibold text-[#0D0F14] dark:text-white">
            Business
           </div>
          </td>
          <td className="px-6 py-4">
           <div className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
            Prioritaire
           </div>
          </td>
          <td className="px-6 py-4">
           <div className="text-sm font-medium text-[#7C3AED]">
            4h
           </div>
          </td>
         </tr>
         <tr className="hover:bg-[#F5F7F9] dark:hover:bg-[#0D0F14] transition-colors">
          <td className="px-6 py-4">
           <div className="text-sm font-semibold text-[#0D0F14] dark:text-white">
            Enterprise
           </div>
          </td>
          <td className="px-6 py-4">
           <div className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
            Dédié
           </div>
          </td>
          <td className="px-6 py-4">
           <div className="text-sm font-medium text-[#7C3AED]">
            1h
           </div>
          </td>
         </tr>
        </tbody>
       </table>
      </div>
     </div>

     <div className="mt-6 text-center">
      <Link
       href="/pricing"
       className="inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED] hover:text-[#6D28D9] transition-colors"
      >
       Voir tous les plans
       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
       </svg>
      </Link>
     </div>
    </div>
   </section>

   {/* Footer */}
   <footer className="border-t border-[#E2E4E6] dark:border-[#2D3039] py-12 px-6">
    <div className="max-w-7xl mx-auto">
     <div className="grid md:grid-cols-4 gap-8 mb-8">
      <div>
       <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Produit</h4>
       <ul className="space-y-2">
        <li>
         <Link href="/#features" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
          Fonctionnalités
         </Link>
        </li>
        <li>
         <Link href="/#pricing" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
          Tarifs
         </Link>
        </li>
       </ul>
      </div>
      <div>
       <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Ressources</h4>
       <ul className="space-y-2">
        <li>
         <Link href="/docs" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
          Documentation
         </Link>
        </li>
        <li>
         <Link href="/faq" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
          FAQ
         </Link>
        </li>
        <li>
         <Link href="/help" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
          Centre d&apos;aide
         </Link>
        </li>
        <li>
         <Link href="/status" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
          Statut des services
         </Link>
        </li>
       </ul>
      </div>
      <div>
       <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Légal</h4>
       <ul className="space-y-2">
        <li>
         <Link href="/terms" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
          CGU
         </Link>
        </li>
        <li>
         <Link href="/privacy" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
          Confidentialité
         </Link>
        </li>
       </ul>
      </div>
      <div>
       <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Support</h4>
       <ul className="space-y-2">
        <li>
         <Link href="/contact" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
          Contact
         </Link>
        </li>
        <li>
         <Link href="/support" className="text-sm text-[#7C3AED] font-medium">
          Support technique
         </Link>
        </li>
       </ul>
      </div>
     </div>
     <div className="pt-8 border-t border-[#E2E4E6] dark:border-[#2D3039]">
      <p className="text-sm text-[#9BA0A6] dark:text-[#4E525A] text-center">
       © 2026 urcrm. Tous droits réservés.
      </p>
     </div>
    </div>
   </footer>
  </div>
 )
}
