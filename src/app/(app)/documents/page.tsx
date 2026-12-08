import { createClient } from '@/lib/supabase/server'
import { DocumentsPageClient } from './DocumentsPageClient'
import type { DocumentItemData } from '@/components/documents/DocumentItem'

export const instant = false

export default async function DocumentsPage() {
 const supabase = await createClient()
 const { data: { user } } = await supabase.auth.getUser()

 if (!user) return null

 const { data: profile, error: profileError } = await supabase
  .from('profiles')
  .select('organization_id')
  .eq('id', user.id)
  .single()

 if (profileError || !profile?.organization_id) {
  return (
   <div className="flex items-center justify-center h-[60vh]">
    <div className="text-center">
     <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#FDE8E5] dark:bg-[#B42318]/10 flex items-center justify-center">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B42318" strokeWidth="2" aria-hidden="true">
       <circle cx="12" cy="12" r="10" />
       <line x1="12" y1="8" x2="12" y2="12" />
       <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
     </div>
     <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Organisation non configuree</h2>
     <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Completez votre onboarding pour acceder aux documents.</p>
    </div>
   </div>
  )
 }

 // Fetch documents
 const { data: rawDocuments, error: documentsError } = await supabase
  .from('documents')
  .select(`
   id,
   uuid,
   name,
   description,
   file_url,
   file_type,
   file_size,
   mime_type,
   visibility,
   version,
   created_at,
   uploaded_by (
    first_name,
    last_name,
    avatar_url
   )
  `)
  .eq('organization_id', profile.organization_id)
  .is('deleted_at', null)
  .order('created_at', { ascending: false })

 // Transform to match DocumentItemData type (uploaded_by is an array from Supabase)
 const documents = (rawDocuments?.map((doc: any) => ({
  ...doc,
  uploaded_by: Array.isArray(doc.uploaded_by)
   ? (doc.uploaded_by.length > 0 ? doc.uploaded_by[0] : undefined)
   : (doc.uploaded_by || undefined),
 })) || []) as DocumentItemData[]

 if (documentsError) {
  return (
   <div>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
     <div>
      <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Documents</h1>
      <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Gestion de vos documents</p>
     </div>
    </div>
    <div className="bg-white dark:bg-[#161B22] border border-black/[0.08] dark:border-[#30363D] rounded-[14px] p-12">
     <div className="text-center">
      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#FDE8E5] dark:bg-[#B42318]/10 flex items-center justify-center">
       <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B42318" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
       </svg>
      </div>
      <p className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Erreur de chargement</p>
      <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Impossible de charger les documents.</p>
     </div>
    </div>
   </div>
  )
 }

 return (
  <DocumentsPageClient
   initialDocuments={documents || []}
   organizationId={profile.organization_id}
   userId={user.id}
  />
 )
}
