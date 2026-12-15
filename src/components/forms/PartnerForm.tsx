'use client'

import { useState } from 'react'
import { ModernSelect } from '@/components/ui/modern-select'

const PARTNERSHIP_OPTIONS = [
 { value: 'revendeur', label: 'Revendeur' },
 { value: 'integrateur', label: 'Integrateur' },
 { value: 'technologique', label: 'Technologique' },
]

export function PartnerForm() {
 const [partnershipType, setPartnershipType] = useState('')

 return (
  <div className="max-w-md mx-auto space-y-4">
   <input
    type="text"
    placeholder="Nom de votre entreprise"
    className="w-full px-4 py-3 rounded-[10px] border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50"
   />
   <input
    type="email"
    placeholder="Email professionnel"
    className="w-full px-4 py-3 rounded-[10px] border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50"
   />
   <input type="hidden" name="partnership_type" value={partnershipType} />
   <ModernSelect
    value={partnershipType}
    onChange={setPartnershipType}
    options={PARTNERSHIP_OPTIONS}
    placeholder="Type de partenariat souhaite"
    ariaLabel="Type de partenariat"
   />
   <textarea
    placeholder="Presentez votre projet en quelques lignes..."
    rows={4}
    className="w-full px-4 py-3 rounded-[10px] border border-border bg-background focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/50 resize-none"
   />
   <button type="button" disabled className="w-full px-6 py-3 rounded-[10px] bg-primary/50 text-white/70 font-medium cursor-not-allowed">
    Bientot disponible
   </button>
   <p className="text-xs text-muted-foreground">
    Ou contactez-nous directement : <a href="mailto:partners@urcrm.fr" className="text-[#7C3AED] hover:underline">partners@urcrm.fr</a>
   </p>
  </div>
 )
}
