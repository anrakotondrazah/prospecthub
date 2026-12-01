'use client'

import { FileEdit, CheckCircle2, Archive, Copy } from 'lucide-react'
import type { FormRow } from '@/types/database'

interface FormCardProps {
  form: FormRow
  onEdit: () => void
  onDuplicate: () => void
  onArchive: () => void
}

export function FormCard({ form, onEdit, onDuplicate, onArchive }: FormCardProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'draft':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] text-xs font-medium">
            <FileEdit className="w-3 h-3" />
            Brouillon
          </span>
        )
      case 'published':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] dark:bg-[#16A34A]/10 text-[#147A3A] dark:text-[#16A34A] text-xs font-medium">
            <CheckCircle2 className="w-3 h-3" />
            Publie
          </span>
        )
      case 'archived':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] text-xs font-medium">
            <Archive className="w-3 h-3" />
            Archive
          </span>
        )
      default:
        return null
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  // Mock stats - replace with real data when available
  const totalSubmissions = 0
  const lastSubmission = null

  return (
    <div className="relative bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-5 hover:shadow-md transition-shadow group focus-within:ring-2 focus-within:ring-[#0066FF] focus-within:ring-offset-2">
      <button
        onClick={onEdit}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-0 focus:outline-none"
        aria-label={`Modifier ${form.name}`}
      />
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-[14px] bg-[#E3F2FD] dark:bg-[#1565C0]/10 flex items-center justify-center text-[#1565C0] flex-shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="18" x2="12" y2="12" />
              <line x1="9" y1="15" x2="15" y2="15" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate">
              {form.name}
            </h3>
            {form.description && (
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E] truncate">
                {form.description}
              </p>
            )}
          </div>
        </div>
        {getStatusBadge(form.status)}
      </div>

      {form.slug && (
        <div className="mb-3">
          <code className="text-xs text-[#4E525A] dark:text-[#8B949E] bg-[#F5F7F9] dark:bg-[#21262D] px-2 py-1 rounded">
            /f/{form.slug}
          </code>
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-[#E2E4E6] dark:border-[#30363D]">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-[#9BA0A6]">
            Cree le {formatDate(form.created_at)}
          </span>
          {totalSubmissions > 0 && lastSubmission && (
            <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
              {totalSubmissions} soumissions
            </span>
          )}
        </div>

        {/* Action buttons */}
        <div className="relative z-10 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDuplicate()
            }}
            className="p-2 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
            aria-label="Dupliquer"
          >
            <Copy className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onArchive()
            }}
            className="p-2 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
            aria-label="Archiver"
          >
            <Archive className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
          </button>
        </div>
      </div>

      {/* Stats preview - shown when form has submissions */}
      {totalSubmissions > 0 && (
        <div className="mt-3 pt-3 border-t border-[#E2E4E6] dark:border-[#30363D]">
          <div className="grid grid-cols-2 gap-3 text-center">
            <div>
              <div className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                {totalSubmissions}
              </div>
              <div className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                Soumissions
              </div>
            </div>
            <div>
              <div className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                0%
              </div>
              <div className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                Conversion
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
