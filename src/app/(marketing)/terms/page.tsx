import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
 title: 'Conditions Générales d\'Utilisation | urcrm',
 description: 'Conditions generales d\'utilisation de la plateforme urcrm.',
}

export default function TermsPage() {
 return (
  <>
   {/* Hero */}
   <section className="pt-20 pb-16 px-6">
    <div className="max-w-5xl mx-auto">
     <div className="flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1 text-center md:text-left">
       <h1 className="text-[48px] md:text-[56px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
        Conditions Générales d&apos;Utilisation
       </h1>
       <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
        Derniere mise a jour : 26 novembre 2026
       </p>
      </div>
      <div className="flex-shrink-0">
       <Image
        src="https://res.cloudinary.com/kd5ujryr/image/upload/v1797590558/Gemini_Generated_Image_2__transparent_bdheki.webp"
        alt="Mascotte CGU urcrm"
        width={240}
        height={240}
        className="w-[180px] h-[180px] md:w-[240px] md:h-[240px] object-contain"
        priority
       />
      </div>
     </div>
    </div>
   </section>

   {/* Content */}
   <section className="pb-24 px-6">
    <div className="max-w-4xl mx-auto">
     <div className="space-y-8">
      <div className="rounded-[14px] border border-border bg-card/80 backdrop-blur-sm p-8">
       <h2 className="text-2xl font-semibold text-foreground mb-4">1. Objet</h2>
       <p className="text-muted-foreground leading-relaxed mb-4">
        Les presentes Conditions Générales d&apos;Utilisation (CGU) regissent l&apos;acces et l&apos;utilisation de la plateforme urcrm, un service SaaS de gestion de la prospection commerciale.
       </p>
       <p className="text-muted-foreground leading-relaxed">
        En accedant a urcrm, vous acceptez sans reserve les presentes CGU. Si vous n&apos;acceptez pas ces conditions, vous ne pouvez pas utiliser le service.
       </p>
      </div>

      <div className="rounded-[14px] border border-border bg-card/80 backdrop-blur-sm p-8">
       <h2 className="text-2xl font-semibold text-foreground mb-4">2. Definitions</h2>
       <ul className="space-y-3">
        <li className="flex items-start gap-3">
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED]" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
         </svg>
         <span className="text-muted-foreground">
          <strong className="text-foreground">Service :</strong> la plateforme urcrm accessible en ligne.
         </span>
        </li>
        <li className="flex items-start gap-3">
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED]" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
         </svg>
         <span className="text-muted-foreground">
          <strong className="text-foreground">Utilisateur :</strong> toute personne physique ou morale utilisant le Service.
         </span>
        </li>
        <li className="flex items-start gap-3">
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED]" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
         </svg>
         <span className="text-muted-foreground">
          <strong className="text-foreground">Compte :</strong> espace personnel cree par l&apos;Utilisateur pour acceder au Service.
         </span>
        </li>
       </ul>
      </div>

      <div className="rounded-[14px] border border-border bg-card/80 backdrop-blur-sm p-8">
       <h2 className="text-2xl font-semibold text-foreground mb-4">3. Inscription et compte</h2>
       <p className="text-muted-foreground leading-relaxed mb-4">
        L&apos;utilisation du Service necessite la creation d&apos;un compte. Vous vous engagez a fournir des informations exactes et a les maintenir a jour.
       </p>
       <p className="text-muted-foreground leading-relaxed">
        Vous etes responsable de la confidentialite de vos identifiants de connexion et de toutes les activites effectuees depuis votre compte.
       </p>
      </div>

      <div className="rounded-[14px] border border-border bg-card/80 backdrop-blur-sm p-8">
       <h2 className="text-2xl font-semibold text-foreground mb-4">4. Utilisation du service</h2>
       <p className="text-muted-foreground leading-relaxed mb-4">
        Vous vous engagez a utiliser le Service de maniere conforme aux lois et reglementations en vigueur, notamment en matiere de prospection commerciale, de protection des donnees personnelles (RGPD) et de lutte contre le spam.
       </p>
       <p className="text-muted-foreground leading-relaxed font-semibold">Il est interdit de :</p>
       <ul className="space-y-3 mt-4">
        <li className="flex items-start gap-3">
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-red-500" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
         </svg>
         <span className="text-muted-foreground">Utiliser le Service a des fins illegales ou non autorisees</span>
        </li>
        <li className="flex items-start gap-3">
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-red-500" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
         </svg>
         <span className="text-muted-foreground">Contacter des personnes inscrites sur Bloctel sans base legale</span>
        </li>
        <li className="flex items-start gap-3">
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-red-500" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
         </svg>
         <span className="text-muted-foreground">Compromettre la securite ou l&apos;integrite du Service</span>
        </li>
        <li className="flex items-start gap-3">
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-red-500" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
         </svg>
         <span className="text-muted-foreground">Collecter des donnees personnelles sans consentement</span>
        </li>
       </ul>
      </div>

      <div className="rounded-[14px] border border-border bg-card/80 backdrop-blur-sm p-8">
       <h2 className="text-2xl font-semibold text-foreground mb-4">5. Propriete intellectuelle</h2>
       <p className="text-muted-foreground leading-relaxed mb-4">
        urcrm et tous ses elements (interface, logo, documentation, etc.) sont proteges par le droit de la propriete intellectuelle.
       </p>
       <p className="text-muted-foreground leading-relaxed">
        Toute reproduction, representation, modification ou exploitation non autorisee est strictement interdite.
       </p>
      </div>

      <div className="rounded-[14px] border border-border bg-card/80 backdrop-blur-sm p-8">
       <h2 className="text-2xl font-semibold text-foreground mb-4">6. Responsabilite</h2>
       <p className="text-muted-foreground leading-relaxed mb-4">
        urcrm s&apos;efforce d&apos;assurer la disponibilite et la securite du Service, mais ne garantit pas l&apos;absence d&apos;interruption ou d&apos;erreur.
       </p>
       <p className="text-muted-foreground leading-relaxed">
        L&apos;Utilisateur reste seul responsable de l&apos;utilisation qu&apos;il fait du Service et de la conformite de ses actions avec la legislation applicable.
       </p>
      </div>

      <div className="rounded-[14px] border border-border bg-card/80 backdrop-blur-sm p-8">
       <h2 className="text-2xl font-semibold text-foreground mb-4">7. Resiliation</h2>
       <p className="text-muted-foreground leading-relaxed mb-4">
        Vous pouvez demander la resiliation de votre compte a tout moment en contactant notre support via la page Contact.
       </p>
       <p className="text-muted-foreground leading-relaxed">
        urcrm se reserve le droit de suspendre ou de resilier votre acces en cas de non-respect des presentes CGU.
       </p>
      </div>

      <div className="rounded-[14px] border border-border bg-card/80 backdrop-blur-sm p-8">
       <h2 className="text-2xl font-semibold text-foreground mb-4">8. Modification des CGU</h2>
       <p className="text-muted-foreground leading-relaxed">
        urcrm se reserve le droit de modifier les presentes CGU a tout moment. Les modifications entrent en vigueur des leur publication. Votre utilisation continue du Service vaut acceptation des nouvelles CGU.
       </p>
      </div>

      <div className="rounded-[14px] border border-border bg-card/80 backdrop-blur-sm p-8">
       <h2 className="text-2xl font-semibold text-foreground mb-4">9. Droit applicable</h2>
       <p className="text-muted-foreground leading-relaxed">
        Les presentes CGU sont regies par le droit francais. Tout litige relatif a leur interpretation ou execution releve de la competence exclusive des tribunaux francais.
       </p>
      </div>
     </div>
    </div>
   </section>

   {/* CTA Section */}
   <section className="pb-24 px-6">
    <div className="max-w-4xl mx-auto">
     <div className="relative overflow-hidden rounded-[20px] border border-border bg-[#7C3AED] p-12 text-center">
      <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
      <div className="relative">
       <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Des questions sur les CGU ?
       </h2>
       <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
        Notre equipe est disponible pour repondre a toutes vos questions.
       </p>
       <Link
        href="/contact"
        className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] bg-white rounded-[10px] hover:bg-[#F5F7F9] transition-all shadow-lg"
       >
        Contactez-nous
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
