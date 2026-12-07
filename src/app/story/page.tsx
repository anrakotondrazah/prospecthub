import { Metadata } from 'next'
import Link from 'next/link'
import { Mascot } from '@/components/ui/Mascot'
import { Code2, Eye, Shield, Users, Rocket, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: "L'histoire d'urcrm",
  description: "L'histoire d'un SaaS créé de A à Z par un développeur indépendant pour simplifier la prospection B2B",
}

export default function StoryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px]" />
              <span className="text-xl font-semibold text-foreground">urcrm</span>
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                À propos
              </Link>
              <Link href="/careers" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Carrières
              </Link>
              <Link
                href="/auth/register"
                className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-[10px] hover:bg-primary/90 transition-colors"
              >
                Essayer gratuitement
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
                L'histoire d'<span className="text-primary">urcrm</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Un SaaS créé de A à Z par un développeur indépendant pour rendre la prospection B2B accessible à tous
              </p>
            </div>
            <div className="hidden md:block flex-shrink-0">
              <Mascot type="dev" size="2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* La genèse */}
      <section className="py-16 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-[14px] p-8 md:p-12">
            <div className="flex items-center gap-3 mb-6">
              <Rocket className="w-8 h-8 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">La genèse</h2>
            </div>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                En 2024, un constat simple : les outils de prospection existants sont soit trop complexes,
                soit trop chers, soit peu adaptés au marché français. Les PME et indépendants se retrouvent
                coincés entre des solutions enterprise hors de prix et des tableurs Excel qui montrent vite leurs limites.
              </p>
              <p>
                Face à ce problème, une décision : créer un outil simple, efficace et accessible.
                Pas de levée de fonds, pas de compromis sur la qualité, juste un développeur passionné
                et une vision claire de ce que devrait être un CRM moderne.
              </p>
              <p className="font-medium text-primary">
                urcrm est né de cette volonté de faire bouger les lignes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* La vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">La vision</h2>
            <p className="text-xl text-muted-foreground">Trois piliers fondamentaux guident chaque décision</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Simplicité */}
            <div className="bg-card rounded-[14px] p-8 border border-border hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-[10px] flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Simplicité</h3>
              <p className="text-muted-foreground leading-relaxed">
                Un CRM que tout le monde peut utiliser en 5 minutes. Pas de formation nécessaire,
                pas de manuel de 200 pages. Juste une interface intuitive qui fait le job.
              </p>
            </div>

            {/* Transparence */}
            <div className="bg-card rounded-[14px] p-8 border border-border hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-[10px] flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Transparence</h3>
              <p className="text-muted-foreground leading-relaxed">
                Pas de frais cachés, pas de surprises. Le prix affiché est le prix payé.
                Et si vous voulez partir, vos données partent avec vous.
              </p>
            </div>

            {/* Made in France */}
            <div className="bg-card rounded-[14px] p-8 border border-border hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-primary/5 rounded-[10px] flex items-center justify-center mb-6">
                <Code2 className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Made in France</h3>
              <p className="text-muted-foreground leading-relaxed">
                Données hébergées en France, conformité RGPD native. Votre business mérite
                un outil qui respecte les standards européens les plus stricts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Les chiffres */}
      <section className="py-16 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Les chiffres</h2>
            <p className="text-xl text-white/80">Une histoire de passion et de détermination</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">1</div>
              <div className="text-white/80">développeur</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">+50K</div>
              <div className="text-white/80">entreprises dans la base</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">100%</div>
              <div className="text-white/80">bootstrappé</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">0</div>
              <div className="text-white/80">compromis sur la qualité</div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-white/80 italic">
              Pas de levée de fonds, pas d'investisseurs à satisfaire.
              Juste la passion de créer un produit qui aide vraiment les gens.
            </p>
          </div>
        </div>
      </section>

      {/* Rejoindre l'aventure */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-[14px] p-12 text-center">
            <Users className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-foreground mb-4">Rejoindre l'aventure</h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              urcrm grandit et cherche des talents passionnés pour écrire la suite de l'histoire
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/careers"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-medium rounded-[10px] hover:bg-primary/90 transition-colors"
              >
                Voir les opportunités
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/auth/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-card text-primary font-medium rounded-[10px] border-2 border-primary hover:bg-primary/5 transition-colors"
              >
                Essayer gratuitement
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-[#7C3AED] to-[#6D28D9] rounded-[10px]" />
              <span className="text-sm text-muted-foreground">© 2026 urcrm. Tous droits réservés.</span>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                À propos
              </Link>
              <Link href="/story" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Notre histoire
              </Link>
              <Link href="/careers" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Carrières
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
