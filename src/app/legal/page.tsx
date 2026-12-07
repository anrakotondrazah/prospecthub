import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { Mascot } from '@/components/ui/Mascot'

export const metadata = {
  title: 'Mentions Légales | urcrm',
  description: 'Mentions légales urcrm - Éditeur, hébergement et propriété intellectuelle.',
}

export default function LegalPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 h-[72px] border-b border-[#E2E4E6] dark:border-[#2D3039] bg-white/98 dark:bg-[#0D0F14]/98 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Logo size="md" />
            <span className="text-xl font-semibold text-[#0D0F14] dark:text-white">urcrm</span>
          </Link>

          <div className="flex items-center gap-3">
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
            Mentions Légales
          </h1>
          <p className="text-xl text-[#4E525A] dark:text-[#9BA0A6] max-w-2xl mx-auto leading-relaxed">
            Dernière mise à jour : 5 décembre 2026
          </p>
        </div>
      </section>

      {/* Content - with mascot */}
      <section className="pb-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Mascot + intro - asymmetric layout (mascot right) */}
          <div className="flex flex-col-reverse md:flex-row items-start gap-8 mb-12">
            <div className="flex-1">
              <p className="text-lg text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                Informations légales concernant l&apos;éditeur, l&apos;hébergeur et les conditions d&apos;utilisation du service urcrm.
              </p>
            </div>
            {/* Mascot - right side */}
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="legal" size="2xl" animate={false} />
            </div>
          </div>
          <div className="space-y-8">
            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                1. Éditeur du site
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Le site urcrm (accessible à l&apos;adresse app.prospecthub.fr) est édité par :
              </p>
              <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039]">
                <p className="text-[#0D0F14] dark:text-white font-medium mb-3">urcrm SAS</p>
                <ul className="space-y-1">
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Forme juridique : Société par Actions Simplifiée (SAS)</li>
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Siège social : Antananarivo, Madagascar</li>
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Email : contact@prospecthub.fr</li>
                  <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Téléphone : +261 34 00 000 00</li>
                </ul>
              </div>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                2. Directeur de la publication
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Le directeur de la publication est :
              </p>
              <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039]">
                <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Andry Eudes RAHARISON</p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Président de urcrm SAS</p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm mt-2">Email : andry@prospecthub.fr</p>
              </div>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                3. Hébergement
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Le site urcrm est hébergé par :
              </p>
              <div className="space-y-4">
                <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039]">
                  <p className="text-[#0D0F14] dark:text-white font-medium mb-3">Vercel Inc.</p>
                  <ul className="space-y-1">
                    <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Adresse : 440 N Barranca Ave, Covina, CA 91723, USA</li>
                    <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Site web : <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-[#7C3AED] dark:text-[#A78BFA] hover:underline">vercel.com</a></li>
                  </ul>
                </div>
                <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039]">
                  <p className="text-[#0D0F14] dark:text-white font-medium mb-3">Supabase Inc. (base de données)</p>
                  <ul className="space-y-1">
                    <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Adresse : 970 Toa Payoh North, Singapore 318992</li>
                    <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Site web : <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-[#7C3AED] dark:text-[#A78BFA] hover:underline">supabase.com</a></li>
                    <li className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Localisation serveurs : France (datacenters certifiés ISO 27001)</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                4. Propriété intellectuelle
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                L&apos;ensemble du contenu de ce site (textes, images, graphismes, logo, icônes, sons, logiciels) est la propriété exclusive de urcrm SAS, à l&apos;exception des marques, logos ou contenus appartenant à d&apos;autres sociétés partenaires ou auteurs.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable de urcrm SAS.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    Toute exploitation non autorisée du site ou de l&apos;un quelconque des éléments qu&apos;il contient sera considérée comme constitutive d&apos;une contrefaçon et poursuivie conformément aux dispositions des articles L.335-2 et suivants du Code de Propriété Intellectuelle.
                  </span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                5. Données personnelles
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                urcrm SAS attache une grande importance à la protection de vos données personnelles.
              </p>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                Pour en savoir plus sur la collecte et le traitement de vos données, consultez notre <Link href="/privacy" className="text-[#7C3AED] dark:text-[#A78BFA] hover:underline">Politique de Confidentialité</Link>.
              </p>
              <div className="mt-4 bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039]">
                <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Délégué à la Protection des Données (DPO)</p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">Email : dpo@prospecthub.fr</p>
              </div>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                6. Cookies
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                Le site urcrm utilise des cookies essentiels au fonctionnement du service. Pour en savoir plus, consultez notre <Link href="/cookies" className="text-[#7C3AED] dark:text-[#A78BFA] hover:underline">Politique Cookies</Link>.
              </p>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                7. Limitation de responsabilité
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    urcrm SAS ne pourra être tenu responsable des dommages directs et indirects causés au matériel de l&apos;utilisateur lors de l&apos;accès au site urcrm, et résultant soit de l&apos;utilisation d&apos;un matériel ne répondant pas aux spécifications, soit de l&apos;apparition d&apos;un bug ou d&apos;une incompatibilité.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    urcrm SAS ne pourra également être tenu responsable des dommages indirects (tels par exemple qu&apos;une perte de marché ou perte d&apos;une chance) consécutifs à l&apos;utilisation du site.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 mt-0.5 text-[#7C3AED] dark:text-[#A78BFA]">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span className="text-[#4E525A] dark:text-[#9BA0A6]">
                    Des espaces interactifs (possibilité de poser des questions dans l&apos;espace contact) sont à la disposition des utilisateurs. urcrm SAS se réserve le droit de supprimer, sans mise en demeure préalable, tout contenu déposé dans cet espace qui contreviendrait à la législation applicable en France, en particulier aux dispositions relatives à la protection des données.
                  </span>
                </li>
              </ul>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                8. Liens hypertextes
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Le site urcrm peut contenir des liens hypertextes vers d&apos;autres sites présents sur le réseau Internet.
              </p>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                Les liens vers d&apos;autres ressources présentes sur le réseau Internet ne sauraient engager la responsabilité de urcrm SAS.
              </p>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                9. Droit applicable et juridiction compétente
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Les présentes mentions légales sont régies par le droit français.
              </p>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed">
                En cas de litige et à défaut d&apos;accord amiable, le différend sera porté devant les tribunaux français conformément aux règles de compétence en vigueur.
              </p>
            </div>

            {/* Section */}
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#2D3039] bg-white/80 dark:bg-[#17191F]/80 backdrop-blur-sm p-8">
              <h2 className="text-2xl font-semibold text-[#0D0F14] dark:text-white mb-4">
                10. Contact
              </h2>
              <p className="text-[#4E525A] dark:text-[#9BA0A6] leading-relaxed mb-4">
                Pour toute question concernant ces mentions légales :
              </p>
              <div className="bg-[#F5F7F9] dark:bg-[#0D0F14] rounded-[14px] p-6 border border-[#E2E4E6] dark:border-[#2D3039]">
                <p className="text-[#0D0F14] dark:text-white font-medium mb-2">Email</p>
                <p className="text-[#4E525A] dark:text-[#9BA0A6] text-sm">contact@prospecthub.fr</p>
              </div>
            </div>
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
                Questions légales ?
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Notre équipe juridique est à votre disposition.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[#7C3AED] dark:text-[#A78BFA] bg-white dark:bg-[#161B22] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-all shadow-lg"
              >
                Nous contacter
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
                  <Link href="/legal" className="text-sm text-[#7C3AED] dark:text-[#A78BFA] font-medium">
                    Mentions légales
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
