import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Contact | urcrm',
  description: 'Contactez l\'équipe urcrm pour toute question, demande de support ou suggestion.',
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] flex items-center justify-center shadow-lg shadow-[#7C3AED]/20 group-hover:shadow-xl group-hover:shadow-[#7C3AED]/30 transition-all duration-300">
              <Logo size="sm" color="white" animated />
            </div>
            <div className="flex flex-col">
              <LogoText className="text-xl" />
              <span className="text-[9px] text-[#6B7280] dark:text-[#8B949E] tracking-wide">Our CRM is Your CRM.</span>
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

      {/* Hero - clean, no mascot */}
      <section className="pt-20 pb-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
            Contactez-nous
          </h1>
          <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto leading-relaxed">
            Notre équipe est là pour répondre à toutes vos questions
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-[20px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 md:p-12">
            <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-6">
              Envoyez-nous un message
            </h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#0D0F14] dark:text-white mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 text-[#0D0F14] dark:text-white bg-white dark:bg-[#0D0F14] border border-[#E2E4E6] dark:border-[#2D3039] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-all"
                    placeholder="Jean Dupont"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#0D0F14] dark:text-white mb-2">
                    Email professionnel
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 text-[#0D0F14] dark:text-white bg-white dark:bg-[#0D0F14] border border-[#E2E4E6] dark:border-[#2D3039] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-all"
                    placeholder="jean@entreprise.fr"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-[#0D0F14] dark:text-white mb-2">
                  Sujet
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 text-[#0D0F14] dark:text-white bg-white dark:bg-[#0D0F14] border border-[#E2E4E6] dark:border-[#2D3039] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-all"
                >
                  <option value="">Choisissez un sujet</option>
                  <option value="demo">Demande de démonstration</option>
                  <option value="pricing">Question sur les tarifs</option>
                  <option value="support">Support technique</option>
                  <option value="feature">Demande de fonctionnalité</option>
                  <option value="partnership">Partenariat</option>
                  <option value="other">Autre</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#0D0F14] dark:text-white mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-3 text-[#0D0F14] dark:text-white bg-white dark:bg-[#0D0F14] border border-[#E2E4E6] dark:border-[#2D3039] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-all resize-none"
                  placeholder="Décrivez votre demande..."
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-8 py-4 text-base font-semibold text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-all shadow-lg shadow-[#7C3AED]/30"
              >
                Envoyer le message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Options - with mascot */}
      <section className="pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Mascot + Section header - asymmetric layout */}
          <div className="flex flex-col md:flex-row items-start gap-8 mb-12">
            {/* Mascot - left side */}
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="contact" size="2xl" animate={false} />
            </div>
            {/* Section intro - text shifts right when mascot present */}
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                Autres moyens de nous contacter
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6]">
                Choisissez le canal qui vous convient le mieux.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Support */}
            <div className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative">
                <div className="mb-6 text-[#7C3AED]">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                  </svg>
                </div>

                <h3 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                  Support technique
                </h3>

                <p className="text-[#4E525A] dark:text-[#9BA0A6] mb-6">
                  Besoin d&apos;aide avec urcrm ? Notre équipe support vous répond sous 24h.
                </p>

                <a
                  href="mailto:support@prospecthub.fr"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED] hover:underline"
                >
                  support@prospecthub.fr
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Commercial */}
            <div className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative">
                <div className="mb-6 text-[#7C3AED]">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 00-3-3.87" />
                    <path d="M16 3.13a4 4 0 010 7.75" />
                  </svg>
                </div>

                <h3 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                  Contact commercial
                </h3>

                <p className="text-[#4E525A] dark:text-[#9BA0A6] mb-6">
                  Vous souhaitez en savoir plus sur nos offres ? Parlons de votre projet.
                </p>

                <a
                  href="mailto:contact@prospecthub.fr"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED] hover:underline"
                >
                  contact@prospecthub.fr
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
              </div>
            </div>

            {/* DPO */}
            <div className="group relative overflow-hidden rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-all hover:shadow-lg hover:shadow-[#7C3AED]/10">
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-white/5 dark:to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="relative">
                <div className="mb-6 text-[#7C3AED]">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>

                <h3 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                  Protection des données
                </h3>

                <p className="text-[#4E525A] dark:text-[#9BA0A6] mb-6">
                  Questions sur vos données personnelles ou exercice de vos droits RGPD.
                </p>

                <a
                  href="mailto:dpo@prospecthub.fr"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#7C3AED] hover:underline"
                >
                  dpo@prospecthub.fr
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Additional Info + Horaires */}
          <div className="max-w-3xl mx-auto">
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-6 text-center">
                Informations pratiques
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-1 text-[#7C3AED]">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
                      Horaires de disponibilité
                    </h3>
                    <p className="text-[#4E525A] dark:text-[#9BA0A6]">
                      <strong>Support:</strong> Lundi - Vendredi, 9h00 - 18h00 (heure de Paris)<br />
                      <strong>Urgences:</strong> 24/7 pour les clients Business et Entreprise
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-1 text-[#7C3AED]">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
                      Téléphone
                    </h3>
                    <p className="text-[#4E525A] dark:text-[#9BA0A6]">
                      +33 1 83 62 40 00<br />
                      <span className="text-xs">(Numéro non surtaxé, horaires de bureau)</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-1 text-[#7C3AED]">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
                      Délai de réponse
                    </h3>
                    <p className="text-[#4E525A] dark:text-[#9BA0A6]">
                      <strong>Email:</strong> Réponse sous 24h ouvrées maximum<br />
                      <strong>Clients Pro/Business:</strong> Réponse sous 4h<br />
                      <strong>Formulaire:</strong> Traitement sous 48h
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-1 text-[#7C3AED]">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
                      Localisation
                    </h3>
                    <p className="text-[#4E525A] dark:text-[#9BA0A6]">
                      urcrm SAS<br />
                      Antananarivo, Madagascar<br />
                      Service clients basé en France
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-1 text-[#7C3AED]">
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                  <div>
                    <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-white mb-2">
                      Données sécurisées
                    </h3>
                    <p className="text-[#4E525A] dark:text-[#9BA0A6]">
                      Toutes vos communications sont chiffrées. Vos données personnelles sont protégées conformément au RGPD.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Rapide */}
      <section className="pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0D0F14] dark:text-white mb-4">
              Questions fréquentes
            </h2>
            <p className="text-[#4E525A] dark:text-[#9BA0A6]">
              Trouvez rapidement une réponse à vos questions
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                question: 'Quel est le délai de réponse pour une demande urgente ?',
                answer: 'Pour les clients Pro et Business, nous garantissons une réponse sous 4h ouvrées. Les clients Free bénéficient d\'une réponse sous 24h ouvrées. Pour les urgences critiques (incidents de production), nos clients Business ont accès au support 24/7.',
              },
              {
                question: 'Puis-je planifier une démonstration personnalisée ?',
                answer: 'Absolument ! Contactez-nous via le formulaire ci-dessus en sélectionnant "Demande de démonstration" ou écrivez directement à contact@prospecthub.fr. Nous vous proposerons un créneau dans les 48h pour une démo adaptée à vos besoins.',
              },
              {
                question: 'Comment obtenir de l\'aide pour migrer depuis un autre CRM ?',
                answer: 'Notre équipe vous accompagne gratuitement dans votre migration depuis HubSpot, Salesforce, Pipedrive ou tout autre CRM. Contactez support@prospecthub.fr avec le nom de votre CRM actuel, et nous vous enverrons un guide de migration personnalisé sous 24h.',
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm overflow-hidden"
              >
                <summary className="cursor-pointer px-6 py-4 font-semibold text-[#0D0F14] dark:text-white hover:bg-[#F5F7F9] dark:hover:bg-[#0D0F14]/30 transition-colors flex items-center justify-between">
                  {faq.question}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 group-open:rotate-180 transition-transform">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </summary>
                <div className="px-6 py-4 border-t border-[#E2E4E6] dark:border-[#2D3039] text-[#4E525A] dark:text-[#9BA0A6]">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
              Vous ne trouvez pas votre réponse ?{' '}
              <Link href="/help" className="text-[#7C3AED] font-medium hover:underline">
                Consultez notre centre d&apos;aide complet
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-[20px] border border-[#E2E4E6] dark:border-[#2D3039] bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] p-12 text-center">
            <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Prêt à transformer votre prospection ?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Essayez urcrm gratuitement pendant 14 jours. Aucune carte bancaire requise.
              </p>
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] bg-white rounded-[10px] hover:bg-[#F5F7F9] transition-all shadow-lg"
              >
                Commencer gratuitement
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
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
                <li>
                  <Link href="/securite" className="text-sm text-[#4E525A] dark:text-[#9BA0A6] hover:text-[#0D0F14] dark:hover:text-white transition-colors">
                    Sécurité
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/contact" className="text-sm text-[#7C3AED] font-medium">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#0D0F14] dark:text-white mb-4">urcrm</h4>
              <p className="text-sm text-[#4E525A] dark:text-[#9BA0A6]">
                La solution de prospection commerciale B2B pour PME françaises.
              </p>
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
