'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { FillButton } from '@/components/ui/buttons'
import { Plus, Copy, Trash2, Settings, ChevronRight } from 'lucide-react'

interface PipelineStage {
  id: string
  name: string
  color: string
  dealsCount: number
}

interface Pipeline {
  id: string
  name: string
  description: string
  stages: PipelineStage[]
  dealsCount: number
  totalValue: number
  isDefault: boolean
}

const STAGE_COLORS = [
  'bg-[#9BA0A6]',
  'bg-[#7C3AED]',
  'bg-[#58A6FF]',
  'bg-[#8B5CF6]',
  'bg-[#147A3A]',
  'bg-[#B42318]',
]

const mockPipelines: Pipeline[] = [
  {
    id: '1',
    name: 'Pipeline Commercial',
    description: 'Pipeline principal pour les ventes B2B',
    isDefault: true,
    dealsCount: 42,
    totalValue: 185000,
    stages: [
      { id: 's1', name: 'Qualification', color: 'bg-[#9BA0A6]', dealsCount: 12 },
      { id: 's2', name: 'Découverte', color: 'bg-[#7C3AED]', dealsCount: 8 },
      { id: 's3', name: 'Proposition', color: 'bg-[#58A6FF]', dealsCount: 10 },
      { id: 's4', name: 'Négociation', color: 'bg-[#8B5CF6]', dealsCount: 7 },
      { id: 's5', name: 'Gagné', color: 'bg-[#147A3A]', dealsCount: 5 },
    ],
  },
  {
    id: '2',
    name: 'Pipeline Partenaires',
    description: 'Suivi des partenariats stratégiques',
    isDefault: false,
    dealsCount: 15,
    totalValue: 65000,
    stages: [
      { id: 's1', name: 'Premier contact', color: 'bg-[#9BA0A6]', dealsCount: 5 },
      { id: 's2', name: 'Discussion', color: 'bg-[#7C3AED]', dealsCount: 4 },
      { id: 's3', name: 'Accord', color: 'bg-[#58A6FF]', dealsCount: 3 },
      { id: 's4', name: 'Signature', color: 'bg-[#147A3A]', dealsCount: 3 },
    ],
  },
  {
    id: '3',
    name: 'Pipeline Renouvellement',
    description: 'Gestion des renouvellements clients',
    isDefault: false,
    dealsCount: 28,
    totalValue: 92000,
    stages: [
      { id: 's1', name: 'A recontacter', color: 'bg-[#9BA0A6]', dealsCount: 10 },
      { id: 's2', name: 'En discussion', color: 'bg-[#7C3AED]', dealsCount: 8 },
      { id: 's3', name: 'Renouvelé', color: 'bg-[#147A3A]', dealsCount: 7 },
      { id: 's4', name: 'Perdu', color: 'bg-[#B42318]', dealsCount: 3 },
    ],
  },
]

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export default function PipelinesPage() {
  const [pipelines] = useState<Pipeline[]>(mockPipelines)

  return (
    <>
      <SettingsHeader
        title="Pipelines de vente"
        description="Créez et configurez vos pipelines pour suivre vos transactions"
        breadcrumbs={[{ label: 'Data', href: '/settings/data/properties' }]}
      />

      <div className="space-y-6">
        {/* Actions */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            {pipelines.length} pipelines configurés
          </p>
          <FillButton>
            <span className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Créer pipeline
            </span>
          </FillButton>
        </div>

        {/* Pipeline cards */}
        <div className="grid gap-6">
          {pipelines.map((pipeline) => (
            <div
              key={pipeline.id}
              className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                      {pipeline.name}
                    </h3>
                    {pipeline.isDefault && (
                      <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-[#7C3AED]/10 text-[#7C3AED]">
                        Par défaut
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                    {pipeline.description}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="p-2 rounded-[10px] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
                    title="Paramètres"
                  >
                    <Settings className="w-4 h-4" />
                  </button>
                  <button
                    className="p-2 rounded-[10px] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
                    title="Dupliquer"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  {!pipeline.isDefault && (
                    <button
                      className="p-2 rounded-[10px] text-[#4E525A] dark:text-[#8B949E] hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-600 transition-colors"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 mb-6">
                <div>
                  <span className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                    {pipeline.dealsCount}
                  </span>
                  <span className="text-sm text-[#4E525A] dark:text-[#8B949E] ml-1">deals</span>
                </div>
                <div className="w-px h-6 bg-[#E2E4E6] dark:bg-[#30363D]" />
                <div>
                  <span className="text-2xl font-semibold text-[#7C3AED]">
                    {formatCurrency(pipeline.totalValue)}
                  </span>
                  <span className="text-sm text-[#4E525A] dark:text-[#8B949E] ml-1">total</span>
                </div>
                <div className="w-px h-6 bg-[#E2E4E6] dark:bg-[#30363D]" />
                <div>
                  <span className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                    {pipeline.stages.length}
                  </span>
                  <span className="text-sm text-[#4E525A] dark:text-[#8B949E] ml-1">étapes</span>
                </div>
              </div>

              {/* Mini Kanban preview */}
              <div className="relative">
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {pipeline.stages.map((stage, index) => (
                    <div
                      key={stage.id}
                      className="flex-shrink-0 w-[140px] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F7F9] dark:bg-[#0D1117] p-3"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-2 h-2 rounded-full ${stage.color}`} />
                        <span className="text-xs font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate">
                          {stage.name}
                        </span>
                      </div>
                      <div className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                        {stage.dealsCount} deals
                      </div>
                      {index < pipeline.stages.length - 1 && (
                        <ChevronRight className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6] dark:text-[#6E7681] hidden" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-4 pt-4 border-t border-[#E2E4E6] dark:border-[#30363D]">
                <button className="text-sm font-medium text-[#7C3AED] hover:underline flex items-center gap-1">
                  Modifier les étapes
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
