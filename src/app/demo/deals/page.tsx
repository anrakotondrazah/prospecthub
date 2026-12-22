'use client'

import { useDemo, type DemoDeal } from '@/components/demo/DemoProvider'

const STAGES = [
  { id: 'discovery', label: 'Decouverte', color: 'bg-[#E3F2FD]' },
  { id: 'proposal', label: 'Proposition', color: 'bg-[#FFF3E0]' },
  { id: 'negotiation', label: 'Negociation', color: 'bg-[#E8EAF6]' },
  { id: 'closed_won', label: 'Gagne', color: 'bg-[#E8F5E9]' },
  { id: 'closed_lost', label: 'Perdu', color: 'bg-[#FFEBEE]' },
]

export default function DemoDealsPage() {
  const { data } = useDemo()

  const getDealsByStage = (stageId: string): DemoDeal[] => {
    return data.deals.filter(d => d.stage === stageId)
  }

  const getLeadName = (leadId: number): string => {
    const lead = data.leads.find(l => l.id === leadId)
    return lead ? `${lead.first_name} ${lead.last_name}` : 'Inconnu'
  }

  const totalValue = data.deals.reduce((sum, d) => sum + d.value, 0)
  const wonValue = data.deals.filter(d => d.stage === 'closed_won').reduce((sum, d) => sum + d.value, 0)

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Deals</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Pipeline commercial (mode demo)</p>
        </div>
        <div className="flex gap-4 text-sm">
          <div className="bg-white dark:bg-[#161B22] rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] px-4 py-2">
            <span className="text-[#4E525A] dark:text-[#8B949E]">Pipeline: </span>
            <span className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(totalValue)}
            </span>
          </div>
          <div className="bg-white dark:bg-[#161B22] rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] px-4 py-2">
            <span className="text-[#4E525A] dark:text-[#8B949E]">Gagne: </span>
            <span className="font-semibold text-[#147A3A]">
              {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(wonValue)}
            </span>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {STAGES.map((stage) => {
          const deals = getDealsByStage(stage.id)
          const stageValue = deals.reduce((sum, d) => sum + d.value, 0)

          return (
            <div
              key={stage.id}
              className="flex-shrink-0 w-72 bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] overflow-hidden"
            >
              {/* Column Header */}
              <div className={`px-4 py-3 ${stage.color}`}>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm text-[#0D0F14]">{stage.label}</h3>
                  <span className="text-xs text-[#4E525A] font-medium">{deals.length}</span>
                </div>
                <p className="text-xs text-[#4E525A] mt-0.5">
                  {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(stageValue)}
                </p>
              </div>

              {/* Cards */}
              <div className="p-2 space-y-2 min-h-[200px]">
                {deals.map((deal) => (
                  <div
                    key={deal.id}
                    className="bg-white dark:bg-[#161B22] rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] p-3 cursor-pointer hover:border-[#7C3AED] dark:hover:border-[#7C3AED] transition-colors"
                  >
                    <h4 className="font-medium text-sm text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
                      {deal.name}
                    </h4>
                    <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-2">
                      {getLeadName(deal.lead_id)}
                    </p>
                    <p className="text-sm font-semibold text-[#7C3AED]">
                      {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(deal.value)}
                    </p>
                  </div>
                ))}

                {deals.length === 0 && (
                  <div className="flex items-center justify-center h-20 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                    Aucun deal
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Info */}
      <div className="mt-6 p-4 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px]">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          En mode demo, le drag-and-drop n&apos;est pas actif. Creez un compte pour acceder a toutes les fonctionnalites du pipeline.
        </p>
      </div>
    </div>
  )
}
