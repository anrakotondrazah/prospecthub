import Link from 'next/link'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
 title: 'Tarifs | urcrm',
 description: 'Decouvrez nos offres : Free, Pro et Business. Essai gratuit 14 jours sans carte bancaire.',
}

const plans = [
 {
  name: 'Free',
  price: '0',
  period: 'mois',
  description: 'Pour demarrer et tester',
  features: [
   { name: '50 leads/mois', included: true },
   { name: '1 utilisateur', included: true },
   { name: 'Dashboard basique', included: true },
   { name: 'Export CSV', included: true },
   { name: 'Enrichissement auto', included: false },
   { name: 'Integrations API', included: false },
   { name: 'Support prioritaire', included: false },
   { name: 'SSO & SAML', included: false },
  ],
  cta: 'Commencer gratuitement',
  ctaLink: '/auth/register',
  highlighted: false,
 },
 {
  name: 'Pro',
  price: '29',
  period: 'mois',
  description: 'Pour les equipes en croissance',
  badge: 'Le plus populaire',
  features: [
   { name: '1,000 leads/mois', included: true },
   { name: '5 utilisateurs', included: true },
   { name: 'Dashboard avance', included: true },
   { name: 'Export CSV, Excel, PDF', included: true },
   { name: 'Enrichissement auto (SIRENE, Pappers)', included: true },
   { name: 'Integrations API illimitees', included: true },
   { name: 'Support prioritaire (< 4h)', included: true },
   { name: 'SSO & SAML', included: false },
  ],
  cta: 'Essai gratuit 14 jours',
  ctaLink: '/auth/register?plan=pro',
  highlighted: true,
 },
 {
  name: 'Business',
  price: '79',
  period: 'mois',
  description: 'Pour les entreprises etablies',
  features: [
   { name: 'Leads illimites', included: true },
   { name: 'Utilisateurs illimites', included: true },
   { name: 'Dashboard personnalisable', included: true },
   { name: 'Export multi-formats', included: true },
   { name: 'Enrichissement premium + veille', included: true },
   { name: 'API dediee + webhooks', included: true },
   { name: 'Account manager dedie', included: true },
   { name: 'SSO & SAML', included: true },
  ],
  cta: 'Contacter les ventes',
  ctaLink: '/contact',
  highlighted: false,
 },
]

const faqs = [
 {
  question: 'Puis-je changer de plan a tout moment ?',
  answer: 'Oui, vous pouvez upgrader ou downgrader a tout moment. Les changements prennent effet immediatement.',
 },
 {
  question: 'Que se passe-t-il a la fin de l\'essai gratuit ?',
  answer: 'Apres 14 jours, votre compte passe automatiquement en plan Free. Vos donnees sont conservees.',
 },
 {
  question: 'Quels moyens de paiement acceptez-vous ?',
  answer: 'Cartes bancaires (Visa, Mastercard, Amex) et virements bancaires pour les plans annuels Business.',
 },
 {
  question: 'Puis-je annuler mon abonnement ?',
  answer: 'Oui, sans engagement. Vous pouvez annuler a tout moment depuis les parametres.',
 },
]

const comparisonFeatures = [
 {
  category: 'Leads & Contacts',
  items: [
   { name: 'Nombre de leads/mois', free: '50', pro: '1,000', business: 'Illimite' },
   { name: 'Nombre d\'utilisateurs', free: '1', pro: '5', business: 'Illimite' },
   { name: 'Scoring automatique', free: true, pro: true, business: true },
  ],
 },
 {
  category: 'Enrichissement',
  items: [
   { name: 'API SIRENE', free: false, pro: true, business: true },
   { name: 'Pappers', free: false, pro: true, business: true },
  ],
 },
]

export default function PricingPage() {
 return (
  <>
   {/* Hero */}
   <section className="pt-20 pb-16 px-6">
    <div className="max-w-6xl mx-auto">
     <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12">
      <div className="hidden md:block flex-shrink-0">
       <Mascot type="pricing" size="2xl" animate={false} />
      </div>
      <div className="flex-1 text-center md:text-left">
       <h1 className="text-[48px] md:text-[56px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
        Choisissez votre plan
       </h1>
       <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
        Essai gratuit 14 jours. Aucune carte bancaire requise.
       </p>
      </div>
     </div>
    </div>
   </section>

   {/* Pricing Cards */}
   <section className="py-24 px-6">
    <div className="max-w-7xl mx-auto">
     <div className="grid md:grid-cols-3 gap-8 mb-16">
      {plans.map((plan, idx) => (
       <div
        key={idx}
        className={`relative overflow-hidden rounded-[20px] border ${
         plan.highlighted ? 'border-[#7C3AED] shadow-xl scale-105' : 'border-border'
        } bg-card p-8`}
       >
        {plan.badge && (
         <div className="absolute top-6 right-6">
          <span className="inline-flex items-center px-3 py-1 rounded-[6px] bg-[#7C3AED] text-white text-xs font-semibold">
           {plan.badge}
          </span>
         </div>
        )}

        <div className="mb-6">
         <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
         <p className="text-sm text-muted-foreground">{plan.description}</p>
        </div>

        <div className="mb-8">
         <span className="text-5xl font-bold text-foreground">{plan.price}EUR</span>
         <span className="text-muted-foreground">/{plan.period}</span>
        </div>

        <Link
         href={plan.ctaLink}
         className={`block w-full text-center px-6 py-3 rounded-[10px] font-semibold mb-8 transition-all ${
          plan.highlighted
           ? 'bg-[#7C3AED] text-white hover:bg-[#6D28D9]'
           : 'bg-foreground text-background hover:opacity-90'
         }`}
        >
         {plan.cta}
        </Link>

        <ul className="space-y-4">
         {plan.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
           {feature.included ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#147A3A]" aria-hidden="true">
             <polyline points="20 6 9 17 4 12" />
            </svg>
           ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-muted-foreground" aria-hidden="true">
             <line x1="18" y1="6" x2="6" y2="18" />
             <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
           )}
           <span className={feature.included ? 'text-foreground' : 'text-muted-foreground line-through'}>
            {feature.name}
           </span>
          </li>
         ))}
        </ul>
       </div>
      ))}
     </div>
    </div>
   </section>

   {/* Comparison */}
   <section className="py-24 px-6 bg-muted/50">
    <div className="max-w-6xl mx-auto">
     <h2 className="text-3xl font-bold text-foreground text-center mb-16">Comparaison</h2>
     <div className="space-y-8">
      {comparisonFeatures.map((cat, idx) => (
       <div key={idx} className="rounded-[14px] border border-border bg-card overflow-hidden">
        <div className="bg-muted px-6 py-4 border-b border-border">
         <h3 className="font-semibold text-foreground">{cat.category}</h3>
        </div>
        <div className="divide-y divide-border">
         {cat.items.map((item, i) => (
          <div key={i} className="grid grid-cols-4 gap-4 px-6 py-4">
           <div className="font-medium text-foreground">{item.name}</div>
           <div className="text-center text-muted-foreground">
            {typeof item.free === 'boolean' ? (item.free ? 'Oui' : 'Non') : item.free}
           </div>
           <div className="text-center text-muted-foreground">
            {typeof item.pro === 'boolean' ? (item.pro ? 'Oui' : 'Non') : item.pro}
           </div>
           <div className="text-center text-muted-foreground">
            {typeof item.business === 'boolean' ? (item.business ? 'Oui' : 'Non') : item.business}
           </div>
          </div>
         ))}
        </div>
       </div>
      ))}
     </div>
    </div>
   </section>

   {/* FAQ */}
   <section className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
     <h2 className="text-3xl font-bold text-foreground text-center mb-16">Questions frequentes</h2>
     <div className="space-y-4">
      {faqs.map((faq, idx) => (
       <details key={idx} className="group rounded-[14px] border border-border bg-card overflow-hidden">
        <summary className="cursor-pointer px-6 py-4 font-semibold text-foreground hover:bg-muted transition-colors flex items-center justify-between">
         {faq.question}
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-open:rotate-180 transition-transform" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
         </svg>
        </summary>
        <div className="px-6 py-4 border-t border-border text-muted-foreground">{faq.answer}</div>
       </details>
      ))}
     </div>
    </div>
   </section>

   {/* CTA */}
   <section className="py-24 px-6">
    <div className="max-w-4xl mx-auto">
     <div className="rounded-[20px] bg-[#7C3AED] p-12 text-center">
      <h2 className="text-3xl font-bold text-white mb-4">Pret a commencer ?</h2>
      <p className="text-white/90 mb-8">Essayez gratuitement pendant 14 jours.</p>
      <Link href="/auth/register" className="inline-flex px-8 py-4 font-semibold text-[#7C3AED] bg-white rounded-[10px] hover:bg-[#F5F7F9]">
       Commencer gratuitement
      </Link>
     </div>
    </div>
   </section>
  </>
 )
}
