'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import { Users, Building2, DollarSign, ArrowLeftRight, Info } from 'lucide-react'

interface Association {
  id: string
  from: 'contact' | 'company' | 'deal'
  to: 'contact' | 'company' | 'deal'
  label: string
  reverseLabel: string
  limit: number | null
  description: string
}

const OBJECT_ICONS = {
  contact: <Users className="w-5 h-5" />,
  company: <Building2 className="w-5 h-5" />,
  deal: <DollarSign className="w-5 h-5" />,
}

const OBJECT_COLORS = {
  contact: 'bg-blue-100 dark:bg-blue-900/30 text-blue-500',
  company: 'bg-purple-100 dark:bg-purple-900/30 text-purple-500',
  deal: 'bg-green-100 dark:bg-green-900/30 text-green-500',
}

const OBJECT_LABELS = {
  contact: 'Contact',
  company: 'Entreprise',
  deal: 'Transaction',
}

const mockAssociations: Association[] = [
  {
    id: '1',
    from: 'contact',
    to: 'company',
    label: 'Employe de',
    reverseLabel: 'Emploie',
    limit: null,
    description: 'Lien entre un contact et son entreprise',
  },
  {
    id: '2',
    from: 'contact',
    to: 'deal',
    label: 'Associe a',
    reverseLabel: 'Contacts associes',
    limit: 10,
    description: 'Contacts lies a une transaction',
  },
  {
    id: '3',
    from: 'company',
    to: 'deal',
    label: 'Client pour',
    reverseLabel: 'Transaction avec',
    limit: null,
    description: 'Entreprise concernee par une transaction',
  },
  {
    id: '4',
    from: 'contact',
    to: 'contact',
    label: 'Reporte a',
    reverseLabel: 'Manager de',
    limit: 1,
    description: 'Hierarchie entre contacts',
  },
  {
    id: '5',
    from: 'company',
    to: 'company',
    label: 'Filiale de',
    reverseLabel: 'Societe mere de',
    limit: 1,
    description: 'Structure de groupe entreprise',
  },
]

export default function AssociationsPage() {
  const [associations, setAssociations] = useState<Association[]>(mockAssociations)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const handleLimitChange = (id: string, value: string) => {
    const numValue = value === '' ? null : parseInt(value, 10)
    setAssociations((prev) =>
      prev.map((a) => (a.id === id ? { ...a, limit: numValue } : a))
    )
  }

  const handleLabelChange = (id: string, field: 'label' | 'reverseLabel', value: string) => {
    setAssociations((prev) =>
      prev.map((a) => (a.id === id ? { ...a, [field]: value } : a))
    )
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setSaveMessage({ type: 'success', text: 'Associations enregistrees' })
    setIsSaving(false)
    setTimeout(() => setSaveMessage(null), 3000)
  }

  return (
    <>
      <SettingsHeader
        title="Associations"
        description="Configurez les relations entre vos objets CRM"
        breadcrumbs={[{ label: 'Data', href: '/settings/data/properties' }]}
      />

      <div className="space-y-6">
        {/* Visual schema */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-6">
            Schema relationnel
          </h2>

          <div className="flex items-center justify-center gap-8 py-8">
            {/* Contact */}
            <div className="flex flex-col items-center gap-2">
              <div className={`w-16 h-16 rounded-[14px] flex items-center justify-center ${OBJECT_COLORS.contact}`}>
                {OBJECT_ICONS.contact}
              </div>
              <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Contact</span>
            </div>

            {/* Arrow */}
            <ArrowLeftRight className="w-6 h-6 text-[#9BA0A6] dark:text-[#6E7681]" />

            {/* Company */}
            <div className="flex flex-col items-center gap-2">
              <div className={`w-16 h-16 rounded-[14px] flex items-center justify-center ${OBJECT_COLORS.company}`}>
                {OBJECT_ICONS.company}
              </div>
              <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Entreprise</span>
            </div>

            {/* Arrow */}
            <ArrowLeftRight className="w-6 h-6 text-[#9BA0A6] dark:text-[#6E7681]" />

            {/* Deal */}
            <div className="flex flex-col items-center gap-2">
              <div className={`w-16 h-16 rounded-[14px] flex items-center justify-center ${OBJECT_COLORS.deal}`}>
                {OBJECT_ICONS.deal}
              </div>
              <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Transaction</span>
            </div>
          </div>
        </div>

        {/* Associations list */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22]">
          <div className="flex items-center justify-between p-6 border-b border-[#E2E4E6] dark:border-[#30363D]">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Configuration des associations
            </h2>
            <div className="flex items-center gap-3">
              {saveMessage && (
                <span
                  className={`text-sm ${
                    saveMessage.type === 'success' ? 'text-[#147A3A]' : 'text-[#B42318]'
                  }`}
                >
                  {saveMessage.text}
                </span>
              )}
              <SaveButton onClick={handleSave} disabled={isSaving}>
                {isSaving ? 'Enregistrement...' : 'Enregistrer'}
              </SaveButton>
            </div>
          </div>

          <div className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
            {associations.map((assoc) => (
              <div key={assoc.id} className="p-6">
                <div className="flex items-start gap-6">
                  {/* Objects visual */}
                  <div className="flex items-center gap-3 shrink-0">
                    <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${OBJECT_COLORS[assoc.from]}`}>
                      {OBJECT_ICONS[assoc.from]}
                    </div>
                    <ArrowLeftRight className="w-4 h-4 text-[#9BA0A6]" />
                    <div className={`w-10 h-10 rounded-[10px] flex items-center justify-center ${OBJECT_COLORS[assoc.to]}`}>
                      {OBJECT_ICONS[assoc.to]}
                    </div>
                  </div>

                  {/* Configuration */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Label */}
                    <div>
                      <label className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-1.5">
                        Label ({OBJECT_LABELS[assoc.from]} vers {OBJECT_LABELS[assoc.to]})
                      </label>
                      <input
                        type="text"
                        value={assoc.label}
                        onChange={(e) => handleLabelChange(assoc.id, 'label', e.target.value)}
                        className="w-full h-9 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
                      />
                    </div>

                    {/* Reverse label */}
                    <div>
                      <label className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-1.5">
                        Label inverse ({OBJECT_LABELS[assoc.to]} vers {OBJECT_LABELS[assoc.from]})
                      </label>
                      <input
                        type="text"
                        value={assoc.reverseLabel}
                        onChange={(e) => handleLabelChange(assoc.id, 'reverseLabel', e.target.value)}
                        className="w-full h-9 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
                      />
                    </div>

                    {/* Limit */}
                    <div>
                      <label className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-1.5 flex items-center gap-1">
                        Limite par association
                        <span title="Laisser vide pour illimite" className="cursor-help">
                          <Info className="w-3 h-3" />
                        </span>
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={assoc.limit ?? ''}
                        onChange={(e) => handleLimitChange(assoc.id, e.target.value)}
                        placeholder="Illimite"
                        className="w-full h-9 px-3 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-3 text-sm text-[#4E525A] dark:text-[#8B949E] ml-[136px]">
                  {assoc.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Info box */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F7F9] dark:bg-[#0D1117] p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
              Les associations definissent comment vos objets CRM peuvent etre lies entre eux.
              La limite par association permet de controler le nombre maximum de liens (ex: un contact ne peut avoir qu&apos;un seul manager).
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
