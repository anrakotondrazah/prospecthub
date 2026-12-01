'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { FillButton } from '@/components/ui/buttons'
import { Plus, GripVertical, Pencil, Trash2, ChevronDown, ChevronRight } from 'lucide-react'

type PropertyType = 'text' | 'number' | 'email' | 'phone' | 'date' | 'select' | 'multiselect' | 'boolean' | 'url'

interface Property {
  id: string
  name: string
  fieldName: string
  type: PropertyType
  group: string
  required: boolean
  description?: string
}

const TYPE_BADGES: Record<PropertyType, { label: string; className: string }> = {
  text: { label: 'Texte', className: 'bg-[#F5F6F8] dark:bg-[#0D1117] text-[#9BA0A6] dark:text-[#8B949E]' },
  number: { label: 'Nombre', className: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
  email: { label: 'Email', className: 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400' },
  phone: { label: 'Telephone', className: 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400' },
  date: { label: 'Date', className: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' },
  select: { label: 'Selection', className: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' },
  multiselect: { label: 'Multi-selection', className: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400' },
  boolean: { label: 'Oui/Non', className: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400' },
  url: { label: 'URL', className: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' },
}

const GROUPS = ['Informations', 'Coordonnees', 'Qualification', 'Custom']

const mockProperties: Property[] = [
  { id: '1', name: 'Prenom', fieldName: 'first_name', type: 'text', group: 'Informations', required: true },
  { id: '2', name: 'Nom', fieldName: 'last_name', type: 'text', group: 'Informations', required: true },
  { id: '3', name: 'Poste', fieldName: 'job_title', type: 'text', group: 'Informations', required: false },
  { id: '4', name: 'Email', fieldName: 'email', type: 'email', group: 'Coordonnees', required: true },
  { id: '5', name: 'Telephone', fieldName: 'phone', type: 'phone', group: 'Coordonnees', required: false },
  { id: '6', name: 'LinkedIn', fieldName: 'linkedin_url', type: 'url', group: 'Coordonnees', required: false },
  { id: '7', name: 'Score Lead', fieldName: 'lead_score', type: 'number', group: 'Qualification', required: false },
  { id: '8', name: 'Statut', fieldName: 'status', type: 'select', group: 'Qualification', required: true },
  { id: '9', name: 'Date premier contact', fieldName: 'first_contact_date', type: 'date', group: 'Qualification', required: false },
  { id: '10', name: 'Tags', fieldName: 'tags', type: 'multiselect', group: 'Custom', required: false },
  { id: '11', name: 'VIP', fieldName: 'is_vip', type: 'boolean', group: 'Custom', required: false },
]

export default function ContactPropertiesPage() {
  const [properties] = useState<Property[]>(mockProperties)
  const [expandedGroups, setExpandedGroups] = useState<string[]>(GROUPS)
  const [draggedId, setDraggedId] = useState<string | null>(null)

  const toggleGroup = (group: string) => {
    setExpandedGroups((prev) =>
      prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group]
    )
  }

  const groupedProperties = GROUPS.reduce((acc, group) => {
    acc[group] = properties.filter((p) => p.group === group)
    return acc
  }, {} as Record<string, Property[]>)

  return (
    <>
      <SettingsHeader
        title="Proprietes Contact"
        description="Configurez les champs disponibles pour vos fiches contacts"
        breadcrumbs={[
          { label: 'Data', href: '/settings/data/properties' },
          { label: 'Proprietes', href: '/settings/data/properties' },
        ]}
      />

      <div className="space-y-6">
        {/* Actions */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            {properties.length} proprietes au total
          </p>
          <FillButton>
            <span className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Ajouter propriete
            </span>
          </FillButton>
        </div>

        {/* Properties table by group */}
        <div className="space-y-4">
          {GROUPS.map((group) => {
            const groupProps = groupedProperties[group]
            const isExpanded = expandedGroups.includes(group)

            return (
              <div
                key={group}
                className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] overflow-hidden"
              >
                {/* Group header */}
                <button
                  onClick={() => toggleGroup(group)}
                  className="w-full flex items-center justify-between p-4 hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-[#9BA0A6]" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[#9BA0A6]" />
                    )}
                    <span className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{group}</span>
                    <span className="px-2 py-0.5 text-xs rounded-full bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E]">
                      {groupProps.length}
                    </span>
                  </div>
                </button>

                {/* Properties table */}
                {isExpanded && groupProps.length > 0 && (
                  <div className="border-t border-[#E2E4E6] dark:border-[#30363D]">
                    <table className="w-full">
                      <thead className="bg-[#F5F7F9] dark:bg-[#0D1117]">
                        <tr>
                          <th className="w-10 px-4 py-3"></th>
                          <th className="text-left px-4 py-3 text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wider">
                            Nom
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wider">
                            Champ
                          </th>
                          <th className="text-left px-4 py-3 text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wider">
                            Type
                          </th>
                          <th className="text-center px-4 py-3 text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wider">
                            Obligatoire
                          </th>
                          <th className="w-24 px-4 py-3 text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase tracking-wider text-right">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
                        {groupProps.map((prop) => {
                          const typeBadge = TYPE_BADGES[prop.type]
                          return (
                            <tr
                              key={prop.id}
                              draggable
                              onDragStart={() => setDraggedId(prop.id)}
                              onDragEnd={() => setDraggedId(null)}
                              className={`hover:bg-[#F5F7F9] dark:hover:bg-[#0D1117] transition-colors ${
                                draggedId === prop.id ? 'opacity-50' : ''
                              }`}
                            >
                              <td className="px-4 py-3">
                                <GripVertical className="w-4 h-4 text-[#9BA0A6] dark:text-[#6E7681] cursor-grab" />
                              </td>
                              <td className="px-4 py-3">
                                <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                                  {prop.name}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <code className="text-sm text-[#4E525A] dark:text-[#8B949E] bg-[#F5F7F9] dark:bg-[#21262D] px-2 py-0.5 rounded">
                                  {prop.fieldName}
                                </code>
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${typeBadge.className}`}
                                >
                                  {typeBadge.label}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-center">
                                {prop.required ? (
                                  <span className="inline-flex w-5 h-5 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30 text-green-600">
                                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                      <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                  </span>
                                ) : (
                                  <span className="text-[#9BA0A6] dark:text-[#6E7681]">-</span>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    className="p-1.5 rounded-[10px] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E8EAED] dark:hover:bg-[#30363D] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
                                    title="Modifier"
                                  >
                                    <Pencil className="w-4 h-4" />
                                  </button>
                                  <button
                                    className="p-1.5 rounded-[10px] text-[#4E525A] dark:text-[#8B949E] hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-600 transition-colors"
                                    title="Supprimer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                )}

                {isExpanded && groupProps.length === 0 && (
                  <div className="border-t border-[#E2E4E6] dark:border-[#30363D] p-8 text-center">
                    <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                      Aucune propriete dans ce groupe
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
