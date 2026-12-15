'use client'

import { useState } from 'react'
import { ModernSelect } from '@/components/ui/modern-select'

const SUBJECT_OPTIONS = [
 { value: 'demo', label: 'Demande de demonstration' },
 { value: 'pricing', label: 'Question sur les tarifs' },
 { value: 'support', label: 'Support technique' },
 { value: 'feature', label: 'Demande de fonctionnalite' },
 { value: 'partnership', label: 'Partenariat' },
 { value: 'other', label: 'Autre' },
]

export function ContactForm() {
 const [subject, setSubject] = useState('')

 return (
  <form className="space-y-6">
   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
      Email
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
    <label className="block text-sm font-medium text-[#0D0F14] dark:text-white mb-2">
     Sujet
    </label>
    <input type="hidden" name="subject" value={subject} />
    <ModernSelect
     value={subject}
     onChange={setSubject}
     options={SUBJECT_OPTIONS}
     placeholder="Choisissez un sujet"
     ariaLabel="Sujet du message"
    />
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
     placeholder="Decrivez votre demande..."
    />
   </div>

   <button
    type="submit"
    className="w-full px-6 py-3 bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-semibold rounded-[10px] transition-all duration-200 shadow-lg shadow-[#7C3AED]/25 hover:shadow-[#7C3AED]/35"
   >
    Envoyer le message
   </button>
  </form>
 )
}
