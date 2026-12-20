'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useDemo } from '@/components/demo/DemoProvider'

type DemoDocument = {
  id: number
  name: string
  file_type: 'pdf' | 'doc' | 'xls' | 'img' | 'other'
  file_size: number
  created_at: string
  uploaded_by: string
  visibility: 'private' | 'team' | 'public'
}

const DEMO_DOCUMENTS: DemoDocument[] = [
  { id: 1, name: 'Contrat_TechCorp_2026.pdf', file_type: 'pdf', file_size: 245000, created_at: '2026-12-18', uploaded_by: 'Marie Demo', visibility: 'team' },
  { id: 2, name: 'Devis_StartupLab_Premium.pdf', file_type: 'pdf', file_size: 128000, created_at: '2026-12-15', uploaded_by: 'Marie Demo', visibility: 'private' },
  { id: 3, name: 'Presentation_Produit.pptx', file_type: 'doc', file_size: 3200000, created_at: '2026-12-10', uploaded_by: 'Marie Demo', visibility: 'team' },
  { id: 4, name: 'Tarifs_2026.xlsx', file_type: 'xls', file_size: 85000, created_at: '2026-12-05', uploaded_by: 'Marie Demo', visibility: 'team' },
  { id: 5, name: 'Logo_Client.png', file_type: 'img', file_size: 450000, created_at: '2026-12-01', uploaded_by: 'Marie Demo', visibility: 'private' },
]

const FILE_ICONS: Record<string, { icon: string; color: string; bg: string }> = {
  pdf: { icon: 'M7 21h10a2 2 0 002-2V9l-5-5H7a2 2 0 00-2 2v12a2 2 0 002 2z M14 3v5h5', color: '#B42318', bg: 'bg-[#FDE8E5]' },
  doc: { icon: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8', color: '#1565C0', bg: 'bg-[#E3F2FD]' },
  xls: { icon: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M8 13h2 M14 13h2 M8 17h2 M14 17h2', color: '#147A3A', bg: 'bg-[#E8F5E9]' },
  img: { icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', color: '#7C3AED', bg: 'bg-[#7C3AED]/10' },
  other: { icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', color: '#4E525A', bg: 'bg-[#F5F7F9]' },
}

const VISIBILITY_LABELS: Record<string, string> = {
  private: 'Prive',
  team: 'Equipe',
  public: 'Public',
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} o`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`
}

export default function DemoDocumentsPage() {
  const { triggerAction } = useDemo()
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filterType, setFilterType] = useState<string>('all')

  const filteredDocuments = DEMO_DOCUMENTS.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = filterType === 'all' || doc.file_type === filterType
    return matchesSearch && matchesType
  })

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Documents</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Gerez vos fichiers et documents (mode demo)</p>
        </div>
        <button
          onClick={() => triggerAction('upload')}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
          </svg>
          Importer
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4E525A] dark:text-[#8B949E]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="search"
            placeholder="Rechercher un document..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 text-sm bg-white dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-[#0D0F14] dark:text-[#E6EDF3]"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            data-demo-safe
            className="h-10 px-3 text-sm bg-white dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-[#0D0F14] dark:text-[#E6EDF3]"
          >
            <option value="all">Tous les types</option>
            <option value="pdf">PDF</option>
            <option value="doc">Documents</option>
            <option value="xls">Tableurs</option>
            <option value="img">Images</option>
          </select>

          {/* View toggle */}
          <div className="flex border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              data-demo-safe
              aria-label="Vue grille"
              className={`p-2.5 ${viewMode === 'grid' ? 'bg-[#7C3AED] text-white' : 'bg-white dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E]'}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              data-demo-safe
              aria-label="Vue liste"
              className={`p-2.5 ${viewMode === 'list' ? 'bg-[#7C3AED] text-white' : 'bg-white dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E]'}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Documents Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredDocuments.map((doc) => {
            const fileStyle = FILE_ICONS[doc.file_type] || FILE_ICONS.other
            return (
              <button
                key={doc.id}
                onClick={() => triggerAction('view_document')}
                aria-label={`Voir le document ${doc.name}`}
                className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-4 hover:shadow-md hover:border-[#7C3AED]/30 transition-all cursor-pointer text-left w-full"
              >
                <div className={`w-12 h-12 ${fileStyle.bg} rounded-[10px] flex items-center justify-center mb-3`}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={fileStyle.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={fileStyle.icon} />
                  </svg>
                </div>
                <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate mb-1">{doc.name}</h3>
                <div className="flex items-center gap-2 text-xs text-[#4E525A] dark:text-[#8B949E]">
                  <span>{formatFileSize(doc.file_size)}</span>
                  <span>-</span>
                  <span>{doc.created_at.split('-').reverse().join('/')}</span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#E2E4E6] dark:border-[#30363D]">
                  <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">{doc.uploaded_by}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    doc.visibility === 'private' ? 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A]' :
                    doc.visibility === 'team' ? 'bg-[#E3F2FD] text-[#1565C0]' :
                    'bg-[#E8F5E9] text-[#147A3A]'
                  }`}>
                    {VISIBILITY_LABELS[doc.visibility]}
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      ) : (
        <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Nom</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase hidden md:table-cell">Taille</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase hidden lg:table-cell">Modifie</th>
                <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Visibilite</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocuments.map((doc) => {
                const fileStyle = FILE_ICONS[doc.file_type] || FILE_ICONS.other
                return (
                  <tr
                    key={doc.id}
                    onClick={() => triggerAction('view_document')}
                    onKeyDown={(e) => e.key === 'Enter' && triggerAction('view_document')}
                    tabIndex={0}
                    role="button"
                    aria-label={`Voir le document ${doc.name}`}
                    className="border-b border-[#E2E4E6] dark:border-[#30363D] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 ${fileStyle.bg} rounded-[8px] flex items-center justify-center flex-shrink-0`}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={fileStyle.color} strokeWidth="2" aria-hidden="true">
                            <path d={fileStyle.icon} />
                          </svg>
                        </div>
                        <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate">{doc.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#4E525A] dark:text-[#8B949E] hidden md:table-cell">{formatFileSize(doc.file_size)}</td>
                    <td className="px-4 py-3 text-sm text-[#4E525A] dark:text-[#8B949E] hidden lg:table-cell">{doc.created_at.split('-').reverse().join('/')}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        doc.visibility === 'private' ? 'bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A]' :
                        doc.visibility === 'team' ? 'bg-[#E3F2FD] text-[#1565C0]' :
                        'bg-[#E8F5E9] text-[#147A3A]'
                      }`}>
                        {VISIBILITY_LABELS[doc.visibility]}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {filteredDocuments.length === 0 && (
        <div className="text-center py-12">
          <p className="text-[#4E525A] dark:text-[#8B949E]">Aucun document trouve</p>
        </div>
      )}

      {/* CTA */}
      <div className="mt-8 p-6 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">
          Creez un compte pour importer et partager vos documents en toute securite.
        </p>
        <Link
          href="/auth/register"
          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          Creer un compte gratuit
        </Link>
      </div>
    </div>
  )
}
