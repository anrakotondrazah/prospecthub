import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { MegaMenu, ThemeToggle } from '@/components/landing'
import {
  Zap, PlayCircle, FileX, PhoneOff, Building2,
  CalendarCheck, FileSearch, Send, Check,
  Users, Database, BarChart3, ListTodo, Shield, Plug,
  MessageCircle, Coins, Server, Clock, Headphones, X, Link2, ArrowRight
} from 'lucide-react'
export const instant = false

const features = [
  {
    icon: 'users',
    title: 'Gestion des Leads',
    description: 'Centralisez tous vos prospects avec scoring automatique et suivi personnalisé. Chaque lead affiche sa date de vérification, sa source et son statut de fraîcheur. Ne perdez plus de temps sur des contacts obsolètes.',
  },
  {
    icon: 'database',
    title: 'Base Entreprises',
    description: 'Enrichissement automatique des données entreprises via SIRET et APIs France. Accédez à +50 000 entreprises vérifiées avec téléphone, email, dirigeants et activité réelle. Révélez les coordonnées avec vos crédits en un clic.',
  },
  {
    icon: 'barchart3',
    title: 'Tableaux de Bord',
    description: 'Visualisez vos KPIs en temps réel : leads générés, taux de conversion, pipeline commercial et performances par source. Chaque métrique s\'actualise automatiquement pour des décisions rapides et éclairées.',
  },
  {
    icon: 'listtodo',
    title: 'Gestion des Tâches',
    description: 'Organisez vos suivis avec un Kanban intégré et des rappels automatiques. Assignez, priorisez et trackez chaque action commerciale sans quitter l\'outil. Fini les post-its et les tâches oubliées.',
  },
  {
    icon: 'shield',
    title: 'Multi-tenant Sécurisé',
    description: 'Isolation complète des données par organisation avec RLS PostgreSQL. Chaque équipe accède uniquement à ses propres leads et campagnes. Conformité RGPD native, hébergement français, backups quotidiens automatiques.',
  },
  {
    icon: 'plug',
    title: 'API & Intégrations',
    description: 'Connectez vos outils existants : Zapier, n8n, webhooks personnalisés. Synchronisez automatiquement avec HubSpot, Pipedrive ou Monday. Automatisez vos workflows commerciaux sans une ligne de code.',
  },
]

const featureIcons = {
  users: Users,
  database: Database,
  barchart3: BarChart3,
  listtodo: ListTodo,
  shield: Shield,
  plug: Plug,
}

const plans = [
  {
    name: 'Free',
    price: '0',
    description: 'Pour démarrer et tester',
    features: ['50 leads/mois', '1 utilisateur', 'Dashboard basique', 'Export CSV'],
    cta: 'Commencer gratuitement',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '29',
    description: 'Pour les équipes en croissance',
    features: ['1,000 leads/mois', '5 utilisateurs', 'Enrichissement auto', 'Intégrations API', 'Support prioritaire'],
    cta: 'Essai gratuit 14 jours',
    highlighted: true,
  },
  {
    name: 'Business',
    price: '79',
    description: 'Pour les entreprises établies',
    features: ['Leads illimités', 'Utilisateurs illimités', 'SSO & SAML', 'API dédiée', 'Account manager'],
    cta: 'Contacter les ventes',
    highlighted: false,
  },
]

const earlyAccessBenefits = [
  {
    icon: 'zap',
    title: 'Acces anticipe',
    description: 'Decouvrez les fonctionnalites avant le lancement officiel',
  },
  {
    icon: 'messagecircle',
    title: 'Support direct',
    description: 'Vos retours faconnent le produit',
  },
  {
    icon: 'coins',
    title: 'Tarifs early-bird',
    description: 'Profitez des prix de lancement',
  },
]

const benefitIcons = {
  zap: Zap,
  messagecircle: MessageCircle,
  coins: Coins,
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 h-[72px] border-b border-white/12 dark:border-white/08 glass-ios">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group" aria-label="urcrm - Accueil">
            <div className="w-10 h-10 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] flex items-center justify-center shadow-lg shadow-[#7C3AED]/20 group-hover:shadow-xl group-hover:shadow-[#7C3AED]/30 transition-all duration-300">
              <Logo size="sm" color="white" animated />
            </div>
            <div className="flex flex-col">
              <LogoText className="text-xl" />
              <span className="text-[9px] text-muted-foreground/70 tracking-wide hidden sm:block">Our CRM is Your CRM.</span>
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
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 text-sm font-medium text-[#1565C0] bg-[#E3F2FD] rounded-full">
            <Zap className="w-4 h-4" />
            Version Beta - Acces anticipe
          </div>

          <h1 className="text-[48px] md:text-[56px] font-bold text-foreground leading-[1.1] tracking-[-0.02em] mb-6">
            Des leads à jour.
            <br />
            <span className="text-[#7C3AED]">Un CRM pour les travailler.</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
            Accès à +50 000 entreprises françaises vérifiées.
            Enrichissez vos prospects avec SIRET, contacts, et données financières
            en quelques clics. Fini les fichiers Excel périmés.
          </p>

          {/* Hero Benefits List */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10 max-w-3xl mx-auto">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#147A3A]/10 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-[#147A3A]" />
              </div>
              <span className="text-sm font-medium text-foreground">Données vérifiées quotidiennement</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#147A3A]/10 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-[#147A3A]" />
              </div>
              <span className="text-sm font-medium text-foreground">RGPD natif, hébergé en France</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-[#147A3A]/10 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3 text-[#147A3A]" />
              </div>
              <span className="text-sm font-medium text-foreground">Export CRM en 1 clic</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/auth/register"
              className="relative w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-[#7C3AED] rounded-[10px] shadow-lg shadow-[#7C3AED]/20 overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-white before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full hover:text-[#7C3AED] active:scale-95"
            >
              Commencer gratuitement - 10 crédits offerts
            </Link>
            <Link
              href="/demo"
              className="relative w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-foreground bg-card/80 backdrop-blur-sm border-2 border-border rounded-[10px] overflow-hidden z-[1] transition-all duration-[250ms] ease-out before:content-[''] before:absolute before:top-0 before:left-0 before:h-full before:w-0 before:rounded-[10px] before:bg-[#7C3AED] before:z-[-1] before:transition-all before:duration-[250ms] before:ease-out hover:before:w-full hover:text-white hover:border-[#7C3AED] active:scale-95"
            >
              <PlayCircle className="w-5 h-5" />
              Voir en 2 min
            </Link>
          </div>

          <p className="mt-6 text-sm text-muted-foreground/70">
            10 crédits offerts. Aucune carte bancaire requise.
          </p>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 border-y border-border bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-muted-foreground/70 mb-6">
            Vos données en sécurité, disponibles en permanence
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            <div className="flex items-center gap-3 hover:bg-muted/50 rounded-lg p-2 -m-2 transition-all duration-200">
              <div className="w-10 h-10 rounded-[10px] bg-[#147A3A]/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-[#147A3A]" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">RGPD Compliant</span>
                <span className="text-xs text-muted-foreground">Conformité totale</span>
              </div>
            </div>
            <div className="flex items-center gap-3 hover:bg-muted/50 rounded-lg p-2 -m-2 transition-all duration-200">
              <div className="w-10 h-10 rounded-[10px] bg-[#1565C0]/10 flex items-center justify-center">
                <Server className="w-5 h-5 text-[#1565C0]" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">Heberge en France</span>
                <span className="text-xs text-muted-foreground">Donnees souveraines</span>
              </div>
            </div>
            <div className="flex items-center gap-3 hover:bg-muted/50 rounded-lg p-2 -m-2 transition-all duration-200">
              <div className="w-10 h-10 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#7C3AED]" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">99.9% Uptime</span>
                <span className="text-xs text-muted-foreground">Disponibilite garantie</span>
              </div>
            </div>
            <div className="flex items-center gap-3 hover:bg-muted/50 rounded-lg p-2 -m-2 transition-all duration-200">
              <div className="w-10 h-10 rounded-[10px] bg-[#D97706]/10 flex items-center justify-center">
                <Headphones className="w-5 h-5 text-[#D97706]" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">Support Francais</span>
                <span className="text-xs text-muted-foreground">Reponse sous 24h</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[36px] md:text-[42px] font-bold text-foreground mb-6 leading-tight">
            Prospecter prend trop de temps
            <br />
            pour des résultats incertains
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Chaque jour, les commerciaux perdent en moyenne 2h a verifier des donnees ou a appeler des numeros errones. Ces fichiers Excel vieillis coutent cher en temps et en opportunites manquees.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="group cursor-pointer p-6 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200">
              <div className="w-12 h-12 mb-4 mx-auto rounded-[10px] bg-[#FEF2F2] flex items-center justify-center">
                <FileX className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Fichiers perimes</h3>
              <p className="text-sm text-muted-foreground mb-3">73% des fichiers prospects sont obsoletes apres 6 mois. Sans date de verification, impossible de savoir si vos donnees sont encore valides.</p>
              <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">Perte estimee : 4h/semaine</span>
            </div>
            <div className="group cursor-pointer p-6 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200">
              <div className="w-12 h-12 mb-4 mx-auto rounded-[10px] bg-[#FEF2F2] flex items-center justify-center">
                <PhoneOff className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Numeros qui ne repondent plus</h3>
              <p className="text-sm text-muted-foreground mb-3">En France, 15% des entreprises changent de numero chaque annee. Chaque appel sans reponse, c est du temps commercial gaspille.</p>
              <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">1 appel sur 6 inutile</span>
            </div>
            <div className="group cursor-pointer p-6 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200">
              <div className="w-12 h-12 mb-4 mx-auto rounded-[10px] bg-[#FEF2F2] flex items-center justify-center">
                <Building2 className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Entreprises fermees</h3>
              <p className="text-sm text-muted-foreground mb-3">60 000 entreprises ferment chaque annee en France. Sans verification du statut legal, vous prospectez des societes qui n existent plus.</p>
              <span className="text-xs font-medium text-red-600 bg-red-50 px-2 py-1 rounded-full">+160 fermetures/jour</span>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section - 3 Pillars */}
      <section className="py-24 px-6 bg-gradient-to-b from-muted to-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              La solution urcrm
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trois piliers pour une prospection efficace
            </p>
          </div>

          <div className="max-w-2xl mx-auto space-y-6">
            <div className="group cursor-pointer flex gap-6 p-6 bg-card/90 backdrop-blur-sm border border-border rounded-[20px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200">
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                1
              </div>
              <div className="flex-1">
                <div className="w-14 h-14 mb-4 rounded-[14px] bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center">
                  <CalendarCheck className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Fraîcheur
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Date de vérification affichée sur chaque fiche. Vous savez toujours si votre lead est à jour.
                </p>
              </div>
            </div>

            <div className="group cursor-pointer flex gap-6 p-6 bg-card/90 backdrop-blur-sm border border-border rounded-[20px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200">
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                2
              </div>
              <div className="flex-1">
                <div className="w-14 h-14 mb-4 rounded-[14px] bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center">
                  <FileSearch className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Transparence
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Source documentée pour chaque donnée. Registre public, partenaire vérifié, ou signalement.
                </p>
              </div>
            </div>

            <div className="group cursor-pointer flex gap-6 p-6 bg-card/90 backdrop-blur-sm border border-border rounded-[20px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200">
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                3
              </div>
              <div className="flex-1">
                <div className="w-14 h-14 mb-4 rounded-[14px] bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center">
                  <Send className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Simplicité
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  De la recherche au premier email dans le même outil. Pas de copier-coller entre plateformes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works - 3 Steps */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              Comment ça marche
            </h2>
            <p className="text-lg text-muted-foreground">
              De la recherche au contact en 3 étapes
            </p>
          </div>

          <div className="space-y-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                1
              </div>
              <div className="group cursor-pointer flex-1 p-6 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Recherchez
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Filtrez par secteur d'activité, taille d'entreprise, et localisation. Notre catalogue de +50 000 entreprises françaises vérifiées.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                2
              </div>
              <div className="group cursor-pointer flex-1 p-6 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Révélez
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Débloquez les coordonnées complètes avec vos crédits. Email, téléphone, dirigeants - toutes les infos pour contacter.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                3
              </div>
              <div className="group cursor-pointer flex-1 p-6 bg-card/80 backdrop-blur-sm border border-border rounded-[14px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Contactez
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Lancez vos sequences d'emails, suivez dans le pipeline, et convertissez. Tout se passe dans urcrm.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header - centered layout */}
          <div className="text-center mb-16">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              Tout ce dont vous avez besoin
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Un CRM complet, sans la complexite. Concentrez-vous sur vos ventes, pas sur votre outil.
            </p>
          </div>

          {/* Cards grid - full width, back to center */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const IconComponent = featureIcons[feature.icon as keyof typeof featureIcons]
              return (
                <div
                  key={i}
                  className="group cursor-pointer p-6 bg-card border border-border rounded-[14px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200"
                >
                  <div className="w-12 h-12 mb-4 rounded-[10px] bg-muted flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-[#17191F] transition-colors duration-200 group-hover:text-primary" />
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
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 bg-muted">
        <div className="max-w-7xl mx-auto">
          {/* Header - centered layout */}
          <div className="text-center mb-16 max-w-5xl mx-auto">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              Choisissez votre plan
            </h2>
            <p className="text-lg text-muted-foreground">
              Tarifs simples et transparents. Commencez gratuitement, evoluez selon vos besoins.
            </p>
          </div>

          {/* Pricing cards - centered */}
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
                  href={plan.name === 'Business' ? '/contact' : '/auth/register'}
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
      </section>

      {/* Early Access */}
      <section id="early-access" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[36px] font-bold text-foreground mb-4">
              Rejoignez le programme Beta
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Testez urcrm en avant-première et aidez-nous à construire le CRM que vous méritez
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-stretch gap-4 max-w-5xl mx-auto">
            {earlyAccessBenefits.map((benefit, i) => {
              const IconComponent = benefitIcons[benefit.icon as keyof typeof benefitIcons]
              return (
                <div
                  key={i}
                  className="group cursor-pointer flex-1 p-4 bg-card border border-border rounded-[14px] hover:-translate-y-1 hover:shadow-lg hover:border-primary/20 transition-all duration-200"
                >
                  <div className="w-10 h-10 mb-3 rounded-[10px] bg-[#7C3AED]/10 flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-[#7C3AED] transition-colors duration-200 group-hover:text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30" />
        <div className="max-w-4xl mx-auto text-center relative z-10 px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pret a transformer votre prospection?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Rejoignez les entreprises qui ont deja automatise leur acquisition client.
            Essai gratuit, sans engagement, sans carte bancaire.
          </p>
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-[10px] bg-white text-[#7C3AED] hover:bg-white/95 transition-colors text-lg font-medium shadow-xl"
          >
            Commencer gratuitement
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
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto">
          {/* 4 Columns Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {/* PRODUIT */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Produit</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Fonctionnalités
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Tarifs
                  </Link>
                </li>
                <li>
                  <Link href="/integrations" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Intégrations
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    API
                  </Link>
                </li>
                <li>
                  <Link href="/changelog" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Changelog
                  </Link>
                </li>
              </ul>
            </div>

            {/* RESSOURCES */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Ressources</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/help" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Centre d'aide
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/status" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Statut
                  </Link>
                </li>
              </ul>
            </div>

            {/* ENTREPRISE */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Entreprise</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    À propos
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Carrières
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* LEGAL */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Légal</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/legal" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    CGU
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Confidentialité
                  </Link>
                </li>
                <li>
                  <Link href="/cookies" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Cookies
                  </Link>
                </li>
                <li>
                  <Link href="/securite" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Sécurité
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar - Logo + Copyright + Social */}
          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px] flex items-center justify-center shadow-sm">
                <Logo size="sm" color="white" />
              </div>
              <LogoText className="text-base" />
            </div>

            {/* Copyright */}
            <p className="text-sm text-muted-foreground/70">
              © 2026 urcrm. Tous droits réservés.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <Link
                href="https://twitter.com/urcrm"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-[10px] bg-muted hover:bg-[#7C3AED] text-muted-foreground hover:text-white transition-all duration-200 flex items-center justify-center"
                aria-label="Twitter"
              >
                <X className="w-4 h-4" />
              </Link>
              <Link
                href="https://linkedin.com/company/urcrm"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-[10px] bg-muted hover:bg-[#7C3AED] text-muted-foreground hover:text-white transition-all duration-200 flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <Link2 className="w-4 h-4" />
              </Link>
              <Link
                href="https://github.com/urcrm"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-[10px] bg-muted hover:bg-[#7C3AED] text-muted-foreground hover:text-white transition-all duration-200 flex items-center justify-center"
                aria-label="GitHub"
              >
                <Link2 className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
