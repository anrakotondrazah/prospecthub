import { redirect, notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { MeetingDetailClient } from './MeetingDetailClient'

interface PageProps {
 params: Promise<{ uuid: string }>
}

export default async function MeetingDetailPage({ params }: PageProps) {
 const { uuid } = await params
 const supabase = await createClient()

 const { data: { user } } = await supabase.auth.getUser()
 if (!user) {
  redirect('/auth/login')
 }

 const { data: profile } = await supabase
  .from('profiles')
  .select('organization_id')
  .eq('id', user.id)
  .single()

 if (!profile?.organization_id) {
  redirect('/onboarding')
 }

 const { data: meeting, error } = await supabase
  .from('meetings')
  .select('*')
  .eq('uuid', uuid)
  .eq('organization_id', profile.organization_id)
  .single()

 if (error || !meeting) {
  notFound()
 }

 return (
  <MeetingDetailClient
   meeting={meeting}
   organizationId={profile.organization_id}
  />
 )
}
