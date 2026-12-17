'use client'

import { Workflow, Zap, GitBranch, Clock } from 'lucide-react'
import Link from 'next/link'

export default function NewWorkflowPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-[#4E525A] dark:text-[#8B949E] mb-2">
          <Link href="/automations" className="hover:text-[#7C3AED]">Automations</Link>
          <span>/</span>
          <span>Nouveau</span>
        </div>
        <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
          Créer un workflow
        </h1>
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          Automatisez vos processus metier
        </p>
      </div>

      <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-8">
        <div className="text-center max-w-md mx-auto">
          <div className="mx-auto w-16 h-16 rounded-full bg-[#7C3AED]/10 flex items-center justify-center mb-4">
            <Workflow className="w-8 h-8 text-[#7C3AED]" />
          </div>
          <h2 className="text-lg font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
            Editeur de workflows
          </h2>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-6">
            L&apos;editeur visuel de workflows sera bientot disponible. Vous pourrez creer des automatisations complexes avec des declencheurs, conditions et actions.
          </p>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 rounded-[10px] bg-[#F5F7F9] dark:bg-[#21262D]">
              <Zap className="w-5 h-5 text-[#7C3AED] mx-auto mb-2" />
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Declencheurs</p>
            </div>
            <div className="p-3 rounded-[10px] bg-[#F5F7F9] dark:bg-[#21262D]">
              <GitBranch className="w-5 h-5 text-[#7C3AED] mx-auto mb-2" />
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Conditions</p>
            </div>
            <div className="p-3 rounded-[10px] bg-[#F5F7F9] dark:bg-[#21262D]">
              <Clock className="w-5 h-5 text-[#7C3AED] mx-auto mb-2" />
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Delais</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
