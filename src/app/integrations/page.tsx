import Link from 'next/link'
import Image from 'next/image'
import { Logo, LogoText } from '@/components/ui/Logo'
import { ArrowRight, Code2, Webhook, Building2, Mail, Zap } from 'lucide-react'

export const metadata = {
  title: 'Integrations | urcrm',
  description: 'Connectez urcrm a vos outils preferes : CRM, email, automatisation et API.',
}

const integrationCategories = [
  {
    title: 'CRM & Ventes',
    description: 'Synchronisez vos leads avec vos outils de vente',
    icon: Building2,
    integrations: [
      {
        name: 'HubSpot',
        description: 'Synchronisation bidirectionnelle des contacts et deals',
        logo: '/logos/hubspot.svg',
        status: 'available',
      },
      {
        name: 'Salesforce',
        description: 'Integration complete avec Salesforce CRM',
        logo: '/logos/salesforce.svg',
        status: 'available',
      },
      {
        name: 'Pipedrive',
        description: 'Export automatique vers votre pipeline Pipedrive',
        logo: '/logos/pipedrive.svg',
        status: 'available',
      },
      {
        name: 'Zoho CRM',
        description: 'Connexion avec Zoho CRM et Zoho One',
        logo: null,
        status: 'coming',
      },
    ],
  },
  {
    title: 'Email & Communication',
    description: 'Envoyez des campagnes depuis vos contacts urcrm',
    icon: Mail,
    integrations: [
      {
        name: 'Gmail',
        description: 'Tracking emails et synchronisation contacts',
        logo: '/logos/gmail.svg',
        status: 'available',
      },
      {
        name: 'Outlook',
        description: 'Integration Microsoft 365 complete',
        logo: '/logos/outlook.svg',
        status: 'available',
      },
      {
        name: 'Slack',
        description: 'Notifications et alertes dans vos channels',
        logo: '/logos/slack.svg',
        status: 'available',
      },
      {
        name: 'Mailchimp',
        description: 'Export vers vos listes Mailchimp',
        logo: null,
        status: 'coming',
      },
    ],
  },
  {
    title: 'Automatisation',
    description: 'Creez des workflows automatises sans code',
    icon: Zap,
    integrations: [
      {
        name: 'Zapier',
        description: 'Connectez urcrm a 5000+ applications',
        logo: '/logos/zapier.svg',
        status: 'available',
      },
      {
        name: 'n8n',
        description: 'Workflows open-source avances',
        logo: '/logos/n8n.svg',
        logoDark: '/logos/n8n-dark.svg',
        status: 'available',
      },
      {
        name: 'Make',
        description: 'Automatisations visuelles puissantes',
        logo: '/logos/make.svg',
        status: 'available',
      },
      {
        name: 'Calendly',
        description: 'Planification de rendez-vous automatique',
        logo: '/logos/calendly.svg',
        status: 'available',
      },
    ],
  },
  {
    title: 'Productivite',
    description: 'Synchronisez avec vos outils du quotidien',
    icon: Code2,
    integrations: [
      {
        name: 'Google Sheets',
        description: 'Export et import depuis vos spreadsheets',
        logo: '/logos/google-sheets.svg',
        status: 'available',
      },
      {
        name: 'Airtable',
        description: 'Base de donnees collaborative',
        logo: '/logos/airtable.svg',
        status: 'available',
      },
    ],
  },
]

interface Integration {
  name: string
  description: string
  logo: string | null
  logoDark?: string
  status: string
}

function IntegrationCard({ integration }: { integration: Integration }) {
  const isComingSoon = integration.status === 'coming'

  return (
    <div className={`group relative p-6 rounded-[14px] border border-border bg-card transition-all duration-200 ${!isComingSoon ? 'hover:-translate-y-1 hover:shadow-lg hover:border-[#7C3AED]/20 cursor-pointer' : 'opacity-70'}`}>
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-[10px] bg-muted flex items-center justify-center overflow-hidden">
          {integration.logo ? (
            <Image
              src={integration.logo}
              alt={integration.name}
              width={32}
              height={32}
              className="object-contain dark:hidden"
            />
          ) : (
            <Building2 className="w-6 h-6 text-muted-foreground" />
          )}
          {integration.logo && (
            <Image
              src={integration.logoDark || integration.logo}
              alt={integration.name}
              width={32}
              height={32}
              className="object-contain hidden dark:block"
            />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground">{integration.name}</h3>
            {isComingSoon && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-[#7C3AED]/10 text-[#7C3AED]">
                Bientot
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">{integration.description}</p>
        </div>
      </div>
    </div>
  )
}

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo size="sm" />
            <LogoText />
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Tarifs
            </Link>
            <Link href="/auth/login" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Connexion
            </Link>
            <Link
              href="/auth/register"
              className="text-sm px-4 py-2 rounded-[10px] bg-[#7C3AED] text-white hover:bg-[#6D28D9] transition-colors"
            >
              Commencer
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="py-20 text-center">
          <div className="max-w-4xl mx-auto px-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] text-sm mb-6">
              <Zap className="w-4 h-4" />
              <span>50+ integrations disponibles</span>
            </div>
            <h1 className="text-[36px] sm:text-[48px] font-bold text-foreground leading-[1.1] tracking-[-0.02em]">
              Connectez vos outils
              <span className="text-[#7C3AED] italic"> preferes</span>
            </h1>
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              urcrm s'integre avec les outils que vous utilisez deja.
              Synchronisez vos donnees, automatisez vos workflows et gagnez du temps.
            </p>
          </div>
        </section>

        {integrationCategories.map((category) => (
          <section key={category.title} className="py-16 border-t border-border">
            <div className="max-w-6xl mx-auto px-6">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-[14px] bg-[#7C3AED]/10 flex items-center justify-center">
                  <category.icon className="w-6 h-6 text-[#7C3AED]" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{category.title}</h2>
                  <p className="text-muted-foreground">{category.description}</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.integrations.map((integration) => (
                  <IntegrationCard key={integration.name} integration={integration} />
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="py-20 border-t border-border">
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-[14px] bg-[#7C3AED]/10 flex items-center justify-center">
                <Webhook className="w-6 h-6 text-[#7C3AED]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-foreground">API & Webhooks</h2>
                <p className="text-muted-foreground">Creez vos propres integrations</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-8 rounded-[14px] border border-border bg-card">
                <Code2 className="w-8 h-8 text-[#7C3AED] mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">API REST</h3>
                <p className="text-muted-foreground mb-4">
                  API complete pour acceder a toutes vos donnees : leads, entreprises, activites, utilisateurs.
                  Documentation OpenAPI disponible.
                </p>
                <Link
                  href="/docs"
                  className="inline-flex items-center gap-2 text-[#7C3AED] hover:underline"
                >
                  Voir la documentation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="p-8 rounded-[14px] border border-border bg-card">
                <Webhook className="w-8 h-8 text-[#7C3AED] mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Webhooks</h3>
                <p className="text-muted-foreground mb-4">
                  Recevez des notifications en temps reel sur les evenements : nouveau lead,
                  changement de statut, enrichissement complete.
                </p>
                <Link
                  href="/docs"
                  className="inline-flex items-center gap-2 text-[#7C3AED] hover:underline"
                >
                  Configurer les webhooks
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-primary/5">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Integration manquante ?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Contactez-nous pour demander une nouvelle integration.
              Notre equipe evalue chaque demande et priorise selon les besoins de nos utilisateurs.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#7C3AED] text-white hover:bg-[#6D28D9] transition-colors"
            >
              Demander une integration
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo size="sm" />
              <LogoText />
            </Link>
            <p className="text-sm text-muted-foreground">
              2026 urcrm. Tous droits reserves.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
