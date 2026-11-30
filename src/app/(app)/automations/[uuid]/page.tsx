import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { AutomationDetailClient } from './AutomationDetailClient'

export const instant = false

interface AutomationPageProps {
  params: Promise<{ uuid: string }>
}

export default async function AutomationDetailPage({ params }: AutomationPageProps) {
  const { uuid } = await params

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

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
          <p className="text-[#4E525A] dark:text-[#8B949E]">Completez votre onboarding.</p>
        </div>
      </div>
    )
  }

  // Fetch automation with conditions and actions
  const { data: automation, error } = await supabase
    .from('automations')
    .select(`
      *,
      conditions:automation_conditions(
        id,
        condition_group,
        field_path,
        operator,
        value,
        logic_operator,
        display_order
      ),
      actions:automation_actions(
        id,
        action_type,
        action_config,
        delay_minutes,
        display_order,
        is_enabled
      )
    `)
    .eq('uuid', uuid)
    .eq('organization_id', profile.organization_id)
    .single()

  if (error || !automation) {
    notFound()
  }

  // Sort conditions by group then display_order
  if (automation.conditions && Array.isArray(automation.conditions)) {
    automation.conditions.sort((a: { condition_group: number; display_order: number }, b: { condition_group: number; display_order: number }) => {
      if (a.condition_group !== b.condition_group) {
        return a.condition_group - b.condition_group
      }
      return a.display_order - b.display_order
    })
  }

  // Sort actions by display_order
  if (automation.actions && Array.isArray(automation.actions)) {
    automation.actions.sort((a: { display_order: number }, b: { display_order: number }) =>
      (a.display_order || 0) - (b.display_order || 0)
    )
  }

  // Fetch recent logs
  const { data: logs } = await supabase
    .from('automation_logs')
    .select(`
      id,
      action_id,
      triggered_by,
      entity_type,
      entity_id,
      status,
      started_at,
      completed_at,
      error_message
    `)
    .eq('automation_id', automation.id)
    .order('started_at', { ascending: false })
    .limit(20)

  // Fetch email templates for action selectors
  const { data: emailTemplates } = await supabase
    .from('email_templates')
    .select('id, name')
    .eq('organization_id', profile.organization_id)
    .order('name')

  // Fetch sequences for action selectors
  const { data: sequences } = await supabase
    .from('sequences')
    .select('id, name')
    .eq('organization_id', profile.organization_id)
    .order('name')

  return (
    <AutomationDetailClient
      initialAutomation={automation}
      initialLogs={logs || []}
      initialEmailTemplates={emailTemplates || []}
      initialSequences={sequences || []}
      organizationId={profile.organization_id}
      userId={user.id}
    />
  )
}
