import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { CampaignDetailClient } from './CampaignDetailClient'
import type { CampaignStats } from '@/types/database'

export const instant = false

type PageProps = {
  params: Promise<{ id: string }>
}

export type CampaignRow = {
  id: number
  uuid: string
  organization_id: number
  name: string
  subject: string | null
  body: string | null
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused' | 'cancelled'
  type: 'email' | 'sms' | 'multi_channel'
  list_id: number | null
  scheduled_at: string | null
  sent_at: string | null
  stats: CampaignStats
  created_by: string | null
  created_at: string
  updated_at: string
}

export type CampaignWithList = CampaignRow & {
  lists: { id: number; name: string; member_count: number; type: 'static' | 'dynamic' } | null
}

export type ListItem = {
  id: number
  uuid: string
  name: string
  type: 'static' | 'dynamic'
  member_count: number
}

export default async function CampaignDetailPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()

  // Authenticate user
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  // Get user's organization
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('organization_id')
    .eq('id', user.id)
    .single()

  if (profileError || !profile?.organization_id) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
            Erreur de chargement
          </h2>
          <p className="text-[#4E525A] dark:text-[#8B949E]">Impossible de charger votre profil.</p>
        </div>
      </div>
    )
  }

  const orgId = profile.organization_id as number

  // Try to find campaign by uuid first, then by id
  let campaign: CampaignWithList | null = null

  // Helper to transform Supabase response to CampaignWithList
  // Supabase returns a single object for list_id FK relation, not an array
  type SupabaseRawCampaign = Omit<CampaignRow, 'lists'> & {
    lists: { id: number; name: string; member_count: number; type: 'static' | 'dynamic' } | null
  }

  const transformCampaign = (raw: SupabaseRawCampaign): CampaignWithList => ({
    ...raw,
    lists: raw.lists,
  })

  // Check if id is a uuid (contains hyphens)
  const isUuid = id.includes('-')

  if (isUuid) {
    const { data, error } = await supabase
      .from('campaigns')
      .select(`
        id,
        uuid,
        organization_id,
        name,
        subject,
        body,
        status,
        type,
        list_id,
        scheduled_at,
        sent_at,
        stats,
        created_by,
        created_at,
        updated_at,
        lists (
          id,
          name,
          member_count,
          type
        )
      `)
      .eq('uuid', id)
      .eq('organization_id', orgId)
      .single()

    if (!error && data) {
      campaign = transformCampaign(data as unknown as SupabaseRawCampaign)
    }
  } else {
    // Try by numeric id
    const numericId = parseInt(id, 10)
    if (!isNaN(numericId)) {
      const { data, error } = await supabase
        .from('campaigns')
        .select(`
          id,
          uuid,
          organization_id,
          name,
          subject,
          body,
          status,
          type,
          list_id,
          scheduled_at,
          sent_at,
          stats,
          created_by,
          created_at,
          updated_at,
          lists (
            id,
            name,
            member_count
          )
        `)
        .eq('id', numericId)
        .eq('organization_id', orgId)
        .single()

      if (!error && data) {
        campaign = transformCampaign(data as unknown as SupabaseRawCampaign)
      }
    }
  }

  if (!campaign) {
    notFound()
  }

  // Get all lists for the organization (for the SelectListModal)
  const { data: lists } = await supabase
    .from('lists')
    .select('id, uuid, name, type, member_count')
    .eq('organization_id', orgId)
    .order('name', { ascending: true })

  return (
    <CampaignDetailClient
      campaign={campaign}
      organizationId={orgId}
      userId={user.id}
      availableLists={(lists as ListItem[]) || []}
    />
  )
}
