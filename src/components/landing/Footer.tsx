import Link from 'next/link'
import { Logo, LogoText } from '@/components/ui/Logo'
import { X, Link2 } from 'lucide-react'

export function Footer() {
 return (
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
      <div className="w-8 h-8 bg-[#7C3AED] rounded-[10px] flex items-center justify-center shadow-sm">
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
 )
}
