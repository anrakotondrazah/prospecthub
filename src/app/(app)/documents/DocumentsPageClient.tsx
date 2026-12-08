'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { DocumentList } from '@/components/documents/DocumentList'
import { UploadDocumentModal, type Document as UploadDocument } from '@/components/documents/UploadDocumentModal'
import type { DocumentItemData } from '@/components/documents/DocumentItem'
import { FillButton } from '@/components/ui/buttons'

interface DocumentsPageClientProps {
 initialDocuments: DocumentItemData[]
 organizationId: number
 userId: string
}

export function DocumentsPageClient({
 initialDocuments,
 organizationId,
 userId,
}: DocumentsPageClientProps) {
 const router = useRouter()
 const [documents, setDocuments] = useState<DocumentItemData[]>(initialDocuments)
 const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
 const [isDeleting, setIsDeleting] = useState<number | null>(null)

 const handleView = (document: DocumentItemData) => {
  router.push(`/documents/${document.uuid}`)
 }

 const handleDownload = async (document: DocumentItemData) => {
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

 const handleDelete = async (document: DocumentItemData) => {
  if (!confirm(`Voulez-vous vraiment supprimer le document "${document.name}" ?`)) {
   return
  }

  setIsDeleting(document.id)

  try {
   const response = await fetch(`/api/documents?id=${document.id}`, {
    method: 'DELETE',
   })

   if (!response.ok) {
    throw new Error('Echec de la suppression')
   }

   // Remove from local state
   setDocuments((prev) => prev.filter((doc) => doc.id !== document.id))
  } catch (error) {
   console.error('Error deleting document:', error)
   alert('Erreur lors de la suppression du document')
  } finally {
   setIsDeleting(null)
  }
 }

 const handleDocumentUploaded = (uploadedDocument: UploadDocument) => {
  // Transform to DocumentItemData format
  const newDocument: DocumentItemData = {
   id: uploadedDocument.id,
   uuid: uploadedDocument.uuid,
   name: uploadedDocument.name,
   description: uploadedDocument.description,
   file_url: uploadedDocument.file_url,
   file_type: uploadedDocument.file_type,
   file_size: uploadedDocument.file_size,
   mime_type: uploadedDocument.mime_type,
   visibility: uploadedDocument.visibility,
   version: 1,
   created_at: uploadedDocument.created_at,
  }

  // Add to the top of the list
  setDocuments((prev) => [newDocument, ...prev])
 }

 return (
  <div>
   {/* Header */}
   <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <div>
     <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Documents</h1>
     <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Gestion de vos documents et fichiers</p>
    </div>
    <FillButton onClick={() => setIsUploadModalOpen(true)}>
     <svg 
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="mr-2"
      aria-hidden="true"
     >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
     </svg>
     Nouveau document
    </FillButton>
   </div>

   {/* Document List */}
   <DocumentList
    documents={documents}
    onView={handleView}
    onDownload={handleDownload}
    onDelete={handleDelete}
    emptyMessage="Aucun document. Ajoutez votre premier document en cliquant sur le bouton ci-dessus."
   />

   {/* Upload Modal */}
   <UploadDocumentModal
    isOpen={isUploadModalOpen}
    onClose={() => setIsUploadModalOpen(false)}
    onDocumentUploaded={handleDocumentUploaded}
    organizationId={organizationId}
    userId={userId}
   />
  </div>
 )
}
