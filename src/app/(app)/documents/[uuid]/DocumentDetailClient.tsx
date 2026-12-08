'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'

interface DocumentData {
 id: number
 uuid: string
 name: string
 description: string | null
 file_url: string
 file_type: string | null
 file_size: number
 mime_type: string | null
 storage_path: string | null
 visibility: 'private' | 'team' | 'organization'
 version: number
 created_at: string
 updated_at: string
 organization_id: number
 uploaded_by?: {
  first_name: string
  last_name: string
  avatar_url: string | null
 }
 associated_lead_id: number | null
 associated_company_id: number | null
 associated_deal_id: number | null
 tags: string[] | null
 metadata: Record<string, unknown> | null
}

interface DocumentDetailClientProps {
 document: DocumentData
}

const FILE_TYPE_CONFIG: Record<string, { icon: string; color: string; bg: string }> = {
 pdf: {
  icon: 'M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  color: '#B42318',
  bg: '#FDE8E5',
 },
 doc: {
  icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  color: '#2563EB',
  bg: '#DBEAFE',
 },
 docx: {
  icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  color: '#2563EB',
  bg: '#DBEAFE',
 },
 xls: {
  icon: 'M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
  color: '#16A34A',
  bg: '#DCFCE7',
 },
 xlsx: {
  icon: 'M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
  color: '#16A34A',
  bg: '#DCFCE7',
 },
 png: {
  icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
  color: '#7C3AED',
  bg: '#EDE9FE',
 },
 jpg: {
  icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
  color: '#7C3AED',
  bg: '#EDE9FE',
 },
 jpeg: {
  icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
  color: '#7C3AED',
  bg: '#EDE9FE',
 },
 default: {
  icon: 'M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z',
  color: '#6B7280',
  bg: '#F3F4F6',
 },
}

const VISIBILITY_CONFIG = {
 private: { label: 'Prive', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
 team: { label: 'Équipe', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
 organization: { label: 'Organisation', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
}

export function DocumentDetailClient({ document }: DocumentDetailClientProps) {
 const router = useRouter()
 const [isDeleting, setIsDeleting] = useState(false)

 const fileType = document.file_type?.toLowerCase() || 'default'
 const config = FILE_TYPE_CONFIG[fileType] || FILE_TYPE_CONFIG.default
 const visibilityConfig = VISIBILITY_CONFIG[document.visibility]

 const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
 }

 const timeAgo = formatDistanceToNow(new Date(document.created_at), {
  addSuffix: true,
  locale: fr,
 })

 const handleDownload = async () => {
  try {
   const response = await fetch(document.file_url)
   if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`)
   }
   const blob = await response.blob()
   const url = window.URL.createObjectURL(blob)
   const a = window.document.createElement('a')
   a.href = url
   a.download = document.name
   window.document.body.appendChild(a)
   a.click()
   window.URL.revokeObjectURL(url)
   window.document.body.removeChild(a)
  } catch (error) {
   console.error('Error downloading document:', error)
   alert('Erreur lors du telechargement du document')
  }
 }

 const handleDelete = async () => {
  if (!confirm(`Voulez-vous vraiment supprimer le document "${document.name}" ?`)) {
   return
  }

  setIsDeleting(true)

  try {
   const response = await fetch(`/api/documents?id=${document.id}`, {
    method: 'DELETE',
   })

   if (!response.ok) {
    throw new Error('Echec de la suppression')
   }

   // Redirect to documents list
   router.push('/documents')
  } catch (error) {
   console.error('Error deleting document:', error)
   alert('Erreur lors de la suppression du document')
   setIsDeleting(false)
  }
 }

 const isPDF = fileType === 'pdf'
 const isImage = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'].includes(fileType)

 return (
  <div>
   {/* Back Link */}
   <div className="mb-6">
    <Link
     href="/documents"
     className="inline-flex items-center gap-2 text-sm text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
    >
     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <polyline points="15 18 9 12 15 6" />
     </svg>
     Retour aux documents
    </Link>
   </div>

   {/* Header */}
   <div className="flex items-start gap-4 mb-6">
    <div
     className="flex-shrink-0 w-16 h-16 rounded-[14px] flex items-center justify-center"
     style={{ backgroundColor: config.bg }}
    >
     <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={config.color} strokeWidth="1.5" aria-hidden="true">
      <path d={config.icon} />
     </svg>
    </div>
    <div className="flex-1 min-w-0">
     <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1 break-words">
      {document.name}
     </h1>
     {document.description && (
      <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-2">{document.description}</p>
     )}
     <div className="flex items-center gap-3 text-xs text-[#9BA0A6] dark:text-[#8B949E]">
      <span className="uppercase font-medium">{document.file_type || 'File'}</span>
      <span className="w-1 h-1 rounded-full bg-[#9BA0A6] dark:bg-[#8B949E]" />
      <span>{formatFileSize(document.file_size)}</span>
      <span className="w-1 h-1 rounded-full bg-[#9BA0A6] dark:bg-[#8B949E]" />
      <span>{timeAgo}</span>
      {document.version > 1 && (
       <>
        <span className="w-1 h-1 rounded-full bg-[#9BA0A6] dark:bg-[#8B949E]" />
        <span>v{document.version}</span>
       </>
      )}
     </div>
    </div>
   </div>

   {/* Actions */}
   <div className="flex flex-wrap gap-3 mb-6">
    <button
     onClick={handleDownload}
     className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-[10px] font-medium transition-all duration-200 active:scale-[0.98]"
    >
     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
     </svg>
     Telecharger
    </button>
    <button
     onClick={handleDelete}
     disabled={isDeleting}
     className="inline-flex items-center gap-2 px-4 py-2.5 bg-transparent border border-[#B42318] text-[#B42318] hover:bg-[#FDE8E5] dark:hover:bg-[#B42318]/10 rounded-[10px] font-medium transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
    >
     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
     </svg>
     {isDeleting ? 'Suppression...' : 'Supprimer'}
    </button>
   </div>

   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    {/* Preview */}
    <div className="lg:col-span-2">
     <div className="bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-6">
      <h2 className="text-base font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Aperçu</h2>
      {isPDF ? (
       <div className="relative w-full h-[600px] bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] overflow-hidden">
        <iframe
         src={`${document.file_url}#toolbar=0`}
         className="w-full h-full"
         title={`Preview de ${document.name}`}
        />
       </div>
      ) : isImage ? (
       <div className="relative w-full bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] overflow-hidden p-4">
        <img
         src={document.file_url}
         alt={document.name}
         className="max-w-full h-auto mx-auto rounded-[10px]"
        />
       </div>
      ) : (
       <div className="text-center py-12">
        <div
         className="w-20 h-20 mx-auto mb-4 rounded-[14px] flex items-center justify-center"
         style={{ backgroundColor: config.bg }}
        >
         <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={config.color} strokeWidth="1.5" aria-hidden="true">
          <path d={config.icon} />
         </svg>
        </div>
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Aperçu non disponible pour ce type de fichier</p>
        <button
         onClick={handleDownload}
         className="mt-4 text-sm text-[#7C3AED] hover:underline font-medium"
        >
         Telecharger pour consulter
        </button>
       </div>
      )}
     </div>
    </div>

    {/* Information */}
    <div className="space-y-6">
     {/* Details */}
     <div className="bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-6">
      <h2 className="text-base font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Details</h2>
      <div className="space-y-3">
       <div>
        <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Type de fichier</p>
        <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] font-medium uppercase">{document.file_type || 'Inconnu'}</p>
       </div>
       <div>
        <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Taille</p>
        <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] font-medium">{formatFileSize(document.file_size)}</p>
       </div>
       <div>
        <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Visibilite</p>
        <div className="flex items-center gap-2">
         <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d={visibilityConfig.icon} />
         </svg>
         <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] font-medium">{visibilityConfig.label}</span>
        </div>
       </div>
       <div>
        <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Date de creation</p>
        <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] font-medium">
         {new Date(document.created_at).toLocaleDateString('fr-FR', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
         })}
        </p>
       </div>
       {document.uploaded_by && (
        <div>
         <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Uploade par</p>
         <div className="flex items-center gap-2">
          {document.uploaded_by.avatar_url ? (
           <img
            src={document.uploaded_by.avatar_url}
            alt=""
            className="w-6 h-6 rounded-full"
           />
          ) : (
           <div className="w-6 h-6 rounded-full bg-[#7C3AED]/10 flex items-center justify-center">
            <span className="text-xs font-medium text-[#7C3AED]">
             {document.uploaded_by.first_name?.[0]}{document.uploaded_by.last_name?.[0]}
            </span>
           </div>
          )}
          <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] font-medium">
           {document.uploaded_by.first_name} {document.uploaded_by.last_name}
          </span>
         </div>
        </div>
       )}
      </div>
     </div>

     {/* Tags */}
     {document.tags && document.tags.length > 0 && (
      <div className="bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-6">
       <h2 className="text-base font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-3">Tags</h2>
       <div className="flex flex-wrap gap-2">
        {document.tags.map((tag) => (
         <span
          key={tag}
          className="px-2.5 py-1 bg-[#7C3AED]/10 text-[#7C3AED] text-xs font-medium rounded-[10px]"
         >
          {tag}
         </span>
        ))}
       </div>
      </div>
     )}
    </div>
   </div>
  </div>
 )
}
