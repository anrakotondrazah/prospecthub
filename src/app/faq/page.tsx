'use client'

import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'
import { useState } from 'react'

const faqs = [
  {
    question: 'Comment importer mes contacts existants ?',
    answer: 'Vous pouvez importer vos contacts de plusieurs façons : via un fichier CSV/Excel, en vous connectant directement à Gmail, Outlook ou LinkedIn, ou en utilisant notre API. Le processus d\'import détecte automatiquement les doublons et enrichit les données manquantes.',
  },
  {
    question: 'Quelle est la différence entre un lead et une opportunité ?',
    answer: 'Un lead est un contact potentiel qui n\'a pas encore manifesté d\'intérêt commercial concret. Une opportunité (deal) est un lead qualifié qui entre dans votre pipeline de vente avec une valeur estimée et une probabilité de conversion. urcrm facilite la conversion automatique des leads en opportunités selon vos critères.',
  },
  {
    question: 'Comment fonctionne l\'enrichissement automatique des données ?',
    answer: 'urcrm utilise plusieurs sources de données publiques et privées (SIRENE, Pappers, LinkedIn, Google Places) pour compléter automatiquement les informations de vos prospects : raison sociale, SIRET, effectif, chiffre d\'affaires, secteur d\'activité, et coordonnées de contact.',
  },
  {
    question: 'Puis-je personnaliser mes campagnes d\'emailing ?',
    answer: 'Absolument. urcrm propose un éditeur visuel de templates, des variables de personnalisation dynamiques (nom, entreprise, secteur, etc.), des tests A/B, et des règles d\'envoi intelligentes basées sur le comportement des destinataires (ouverture, clic, réponse).',
  },
  {
    question: 'Combien d\'utilisateurs peuvent accéder à mon compte ?',
    answer: 'Le nombre d\'utilisateurs dépend de votre offre. L\'offre Free permet 2 utilisateurs, Pro jusqu\'à 5, et Business offre un nombre illimité. Vous pouvez gérer finement les permissions de chaque utilisateur (lecture, écriture, admin) par module.',
  },
  {
    question: 'Mes données sont-elles sécurisées et conformes au RGPD ?',
    answer: 'Oui, urcrm est 100% conforme RGPD. Vos données sont hébergées en Europe (France), chiffrées au repos et en transit (AES-256 + TLS 1.3), sauvegardées quotidiennement, et vous gardez le contrôle total avec des exports à la demande et la suppression définitive à tout moment.',
  },
  {
    question: 'Comment fonctionnent les workflows d\'automatisation ?',
    answer: 'Les workflows permettent d\'automatiser vos processus répétitifs : envoi d\'emails de suivi, création de tâches, notifications Slack, mise à jour de statuts, scoring de leads, etc. Vous configurez des déclencheurs (nouveau lead, email ouvert, deal gagné) et des actions consécutives sans coder.',
  },
  {
    question: 'Puis-je intégrer urcrm avec mes outils existants ?',
    answer: 'urcrm s\'intègre nativement avec Gmail, Google Calendar, Outlook, LinkedIn, Slack, Zapier, Make, et propose une API REST complète pour toute intégration personnalisée. De nouvelles intégrations sont ajoutées chaque mois selon les demandes des utilisateurs.',
  },
  {
    question: 'Comment est calculé le scoring des leads ?',
    answer: 'Le scoring combine des critères démographiques (taille entreprise, secteur, localisation) et comportementaux (ouverture d\'emails, visites site, téléchargements). Vous pouvez personnaliser la pondération de chaque critère et définir vos propres règles de scoring adaptées à votre business.',
  },
  {
    question: 'Que se passe-t-il si je dépasse ma limite de contacts ?',
    answer: 'Vous recevez une alerte à 80% et 95% de votre quota. À 100%, vous pouvez toujours accéder à vos données en lecture, mais l\'ajout de nouveaux contacts est bloqué. Vous pouvez alors nettoyer votre base, archiver des contacts inactifs, ou passer à l\'offre supérieure en un clic.',
  },
  {
    question: 'Comment fonctionne la période d\'essai gratuite ?',
    answer: '14 jours d\'essai complet sans carte bancaire. Accès à toutes les fonctionnalités Pro, import illimité, support prioritaire. À la fin de l\'essai, choisissez votre offre ou repassez au plan gratuit. Vos données sont conservées dans tous les cas.',
  },
  {
    question: 'Puis-je annuler mon abonnement à tout moment ?',
    answer: 'Oui, sans engagement. Pour annuler, contactez notre support ou envoyez un email à support@prospecthub.fr. En cas d\'abonnement annuel, vous bénéficiez du service jusqu\'à la fin de la période payée. Vous pouvez exporter toutes vos données avant ou après l\'annulation au format CSV ou via l\'API.',
  },
  {
    question: 'Comment migrer depuis mon CRM actuel vers urcrm ?',
    answer: 'Notre équipe vous accompagne gratuitement dans la migration : import des contacts, deals, et historique, mapping des champs personnalisés, configuration des pipelines et workflows. Comptez 2-3 jours pour une migration complète selon le volume de données. Support dédié inclus.',
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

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

      {/* Hero with mascot */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="faq" size="2xl" animate={false} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-[48px] md:text-[56px] font-bold text-[#0D0F14] dark:text-white leading-[1.1] tracking-[-0.02em] mb-6">
                Questions fréquentes
              </h1>
              <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl leading-relaxed">
                Trouvez rapidement des réponses à vos questions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleQuestion(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-[#F5F7F9] dark:hover:bg-[#0D0F14] transition-colors"
                  aria-expanded={openIndex === index}
                >
                  <span className="text-lg font-semibold text-[#0D0F14] dark:text-white pr-4">
                    {faq.question}
                  </span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`flex-shrink-0 text-[#7C3AED] transition-transform duration-200 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                <div
                  className={`transition-all duration-200 ease-in-out ${
                    openIndex === index ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                  } overflow-hidden`}
                  aria-hidden={openIndex !== index}
                >
                  <div className="px-6 pb-6">
                    <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8 text-center">
            <h3 className="text-xl font-semibold text-[#0D0F14] dark:text-white mb-3">
              Vous ne trouvez pas votre réponse ?
            </h3>
            <p className="text-[#4E525A] dark:text-[#9BA0A6] mb-6">
              Notre équipe support est là pour vous aider
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
            >
              Contacter le support
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
                  <Link href="/faq" className="text-sm text-[#7C3AED] font-medium">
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
