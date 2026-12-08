import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { DocumentDetailClient } from './DocumentDetailClient'

export const instant = false

interface DocumentDetailPageProps {
 params: Promise<{ uuid: string }>
}

export default async function DocumentDetailPage({ params }: DocumentDetailPageProps) {
 const { uuid } = await params

 const supabase = await createClient()
 const { data: { user } } = await supabase.auth.getUser()

 if (!user) return null

 const { data: profile } = await supabase
  .from('profiles')
  .select('organization_id')
  .eq('id', user.id)
  .single()

 if (!profile?.organization_id) {
  return (
   <div className="flex items-center justify-center h-[60vh]">
    <div className="text-center">
     <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Organisation non configuree</h2>
     <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Completez votre onboarding.</p>
    </div>
   </div>
  )
 }

 const { data: rawDocument, error } = await supabase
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
   storage_path,
   visibility,
   version,
   created_at,
   updated_at,
   organization_id,
   uploaded_by (
    first_name,
    last_name,
    avatar_url
   ),
   associated_lead_id,
   associated_company_id,
   associated_deal_id,
   tags,
   metadata
  `)
  .eq('uuid', uuid)
  .eq('organization_id', profile.organization_id)
  .is('deleted_at', null)
  .single()

 if (error || !rawDocument) {
  notFound()
 }

 // Transform uploaded_by from array to single object
 const document = {
  ...rawDocument,
  uploaded_by: Array.isArray(rawDocument.uploaded_by)
   ? (rawDocument.uploaded_by.length > 0 ? rawDocument.uploaded_by[0] : undefined)
   : (rawDocument.uploaded_by || undefined),
 }

 return <DocumentDetailClient document={document as never} />
}
