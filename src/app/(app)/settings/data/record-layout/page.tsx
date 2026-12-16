'use client'

import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { LayoutGrid, Columns, Eye, Settings } from 'lucide-react'

export default function RecordLayoutPage() {
  return (
    <div className="space-y-6">
      <SettingsHeader
        title="Disposition des fiches"
        description="Personnalisez l'affichage des fiches contacts, entreprises et deals"
      />

      <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
        <div className="text-center max-w-lg mx-auto py-8">
          <div className="mx-auto w-16 h-16 rounded-full bg-[#7C3AED]/10 flex items-center justify-center mb-4">
            <LayoutGrid className="w-8 h-8 text-[#7C3AED]" />
          </div>
          <h2 className="text-lg font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
            Editeur de disposition
          </h2>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-6">
            L&apos;editeur de disposition des fiches sera bientot disponible. Vous pourrez personnaliser l&apos;ordre et la visibilite des champs sur chaque type de fiche.
          </p>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F7F9] dark:bg-[#21262D]">
              <Columns className="w-5 h-5 text-[#7C3AED] mx-auto mb-2" />
              <p className="text-xs font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Sections</p>
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Organiser les groupes</p>
            </div>
            <div className="p-4 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F7F9] dark:bg-[#21262D]">
              <Eye className="w-5 h-5 text-[#7C3AED] mx-auto mb-2" />
              <p className="text-xs font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Visibilite</p>
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Masquer des champs</p>
            </div>
            <div className="p-4 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F7F9] dark:bg-[#21262D]">
              <Settings className="w-5 h-5 text-[#7C3AED] mx-auto mb-2" />
              <p className="text-xs font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Options</p>
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Parametres avances</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
