import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { AutomationsPageClient } from './AutomationsPageClient'
import type { TriggerType, AutomationData } from '@/lib/automations/types'

export const instant = false

interface AutomationRow {
  id: number
  uuid: string
  organization_id: number
  created_by: string | null
  name: string
  description: string | null
  status: 'draft' | 'active' | 'paused' | 'archived'
  trigger_type: string
  trigger_config: Record<string, unknown> | null
  settings: Record<string, unknown>
  stats: {
    triggered: number
    completed: number
    failed: number
  }
  last_triggered_at: string | null
  created_at: string
  updated_at: string
  conditions: { count: number }[]
  actions: { count: number }[]
}

export default async function AutomationsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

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
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#FDE8E5] dark:bg-[#B42318]/10 flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B42318" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
            {profileError ? 'Erreur de chargement' : 'Organisation non configuree'}
          </h2>
          <p className="text-[#4E525A] dark:text-[#8B949E]">
            {profileError ? 'Impossible de charger votre profil.' : 'Completez votre onboarding pour acceder aux automations.'}
          </p>
        </div>
      </div>
    )
  }

  const orgId = profile.organization_id as number

  // Fetch automations with counts
  const { data: automationsRaw, error: automationsError } = await supabase
    .from('automations')
    .select(`
      id,
      uuid,
      organization_id,
      created_by,
      name,
      description,
      status,
      trigger_type,
      trigger_config,
      settings,
      stats,
      last_triggered_at,
      created_at,
      updated_at,
      conditions:automation_conditions(count),
      actions:automation_actions(count)
    `)
    .eq('organization_id', orgId)
    .neq('status', 'archived')
    .order('created_at', { ascending: false })
    .limit(500)

  // Transform data to include counts
  const automations: AutomationData[] = (automationsRaw as unknown as AutomationRow[] || []).map((a) => ({
    id: a.id,
    uuid: a.uuid,
    organization_id: a.organization_id,
    created_by: a.created_by,
    name: a.name,
    description: a.description,
    status: a.status,
    trigger_type: a.trigger_type as TriggerType,
    trigger_config: a.trigger_config || {},
    settings: a.settings || {},
    stats: a.stats || { triggered: 0, completed: 0, failed: 0 },
    last_triggered_at: a.last_triggered_at,
    created_at: a.created_at,
    updated_at: a.updated_at,
    conditions_count: a.conditions?.[0]?.count || 0,
    actions_count: a.actions?.[0]?.count || 0,
  }))

  return (
    <AutomationsPageClient
      initialAutomations={automations}
      organizationId={orgId}
      userId={user.id}
      error={automationsError?.message}
    />
  )
}
