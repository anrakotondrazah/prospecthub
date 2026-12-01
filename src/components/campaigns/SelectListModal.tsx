'use client'

import { useState, useCallback, useMemo } from 'react'
import { Search, Users, Filter, X } from 'lucide-react'
import { FillButton } from '@/components/ui/buttons'
import { Loader } from '@/components/ui/Loader'

export type ListType = 'static' | 'dynamic'

export interface ListItem {
  id: number
  uuid: string
  name: string
  type: ListType
  member_count: number
}

interface SelectListModalProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (list: ListItem) => void
  lists: ListItem[]
  isLoading?: boolean
  error?: string | null
  currentListId?: number | null
}

export function SelectListModal({
  isOpen,
  onClose,
  onSelect,
  lists,
  isLoading = false,
  error = null,
  currentListId = null,
}: SelectListModalProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedId, setSelectedId] = useState<number | null>(currentListId)
  const [typeFilter, setTypeFilter] = useState<'all' | ListType>('all')

  // Track previous isOpen state to reset on open
  const [wasOpen, setWasOpen] = useState(false)

  // Reset selection when modal opens (using derived state pattern)
  if (isOpen && !wasOpen) {
    setWasOpen(true)
    setSelectedId(currentListId)
    setSearchQuery('')
    setTypeFilter('all')
  } else if (!isOpen && wasOpen) {
    setWasOpen(false)
  }

  const filteredLists = useMemo(() => {
    let result = lists

    // Filter by type
    if (typeFilter !== 'all') {
      result = result.filter((list) => list.type === typeFilter)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter((list) =>
        list.name.toLowerCase().includes(query)
      )
    }

    return result
  }, [lists, searchQuery, typeFilter])

  const handleSelect = useCallback(() => {
    const selectedList = lists.find((list) => list.id === selectedId)
    if (selectedList) {
      onSelect(selectedList)
      onClose()
    }
  }, [selectedId, lists, onSelect, onClose])

  const getTypeLabel = (type: ListType) => {
    return type === 'static' ? 'Statique' : 'Dynamique'
  }

  const getTypeBadgeStyle = (type: ListType) => {
    return type === 'static'
      ? 'bg-[#E3F2FD] dark:bg-[#1565C0]/10 text-[#1565C0]'
      : 'bg-[#F3E5F5] dark:bg-[#7B1FA2]/10 text-[#7B1FA2]'
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative bg-white dark:bg-[#161B22] rounded-[14px] shadow-2xl max-w-lg w-full max-h-[80vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E2E4E6] dark:border-[#30363D]">
          <div>
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Selectionner une liste
            </h2>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mt-1">
              Choisissez la liste de destinataires pour cette campagne
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] flex items-center justify-center transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" />
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mx-6 mt-4 p-3 bg-[#FDE8E5] dark:bg-[#B42318]/10 border border-[#B42318]/20 rounded-[14px] flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B42318" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p className="text-sm text-[#B42318]">{error}</p>
          </div>
        )}

        {/* Search & Filter */}
        <div className="p-6 pb-4 border-b border-[#E2E4E6] dark:border-[#30363D] space-y-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9BA0A6]" />
            <input
              type="text"
              placeholder="Rechercher une liste..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] placeholder:text-[#9BA0A6] focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] text-sm"
            />
          </div>

          {/* Type Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#9BA0A6]" />
            <div className="flex items-center gap-1">
              {(['all', 'static', 'dynamic'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setTypeFilter(type)}
                  className={`px-3 py-1.5 rounded-[10px] text-xs font-medium transition-all ${
                    typeFilter === type
                      ? 'bg-[#0D0F14] dark:bg-[#E6EDF3] text-white dark:text-[#0D0F14]'
                      : 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E5E7EB] dark:hover:bg-[#30363D]'
                  }`}
                >
                  {type === 'all' && 'Toutes'}
                  {type === 'static' && 'Statiques'}
                  {type === 'dynamic' && 'Dynamiques'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lists */}
        <div className="flex-1 overflow-y-auto p-6">
          {isLoading ? (
            <div className="flex items-center justify-center py-12" role="status">
              <Loader size="md" />
            </div>
          ) : filteredLists.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] flex items-center justify-center">
                <Users className="w-7 h-7 text-[#9BA0A6] dark:text-[#8B949E]" />
              </div>
              <p className="text-[#0D0F14] dark:text-[#E6EDF3] font-medium mb-1">
                {searchQuery || typeFilter !== 'all' ? 'Aucune liste trouvee' : 'Aucune liste disponible'}
              </p>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                {searchQuery || typeFilter !== 'all'
                  ? 'Modifiez votre recherche ou vos filtres'
                  : 'Creez une liste de contacts pour commencer'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredLists.map((list) => (
                <button
                  key={list.id}
                  onClick={() => setSelectedId(list.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-[14px] border-2 transition-all ${
                    selectedId === list.id
                      ? 'border-[#0066FF] bg-[#0066FF]/5'
                      : 'border-[#E2E4E6] dark:border-[#30363D] hover:border-[#0066FF]/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Radio */}
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        selectedId === list.id
                          ? 'border-[#0066FF] bg-[#0066FF]'
                          : 'border-[#C5C9CE] dark:border-[#484F58]'
                      }`}
                    >
                      {selectedId === list.id && (
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>

                    {/* Info */}
                    <div className="text-left">
                      <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] block">
                        {list.name}
                      </span>
                      <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                        {list.member_count} membre{list.member_count > 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>

                  {/* Type Badge */}
                  <span className={`px-2 py-1 rounded-full text-[10px] font-semibold uppercase ${getTypeBadgeStyle(list.type)}`}>
                    {getTypeLabel(list.type)}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 p-6 border-t border-[#E2E4E6] dark:border-[#30363D]">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] text-[#4E525A] dark:text-[#8B949E] font-medium hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
          >
            Annuler
          </button>
          <FillButton
            onClick={handleSelect}
            disabled={!selectedId}
            className="flex-1"
          >
            Selectionner
          </FillButton>
        </div>
      </div>
    </div>
  )
}
