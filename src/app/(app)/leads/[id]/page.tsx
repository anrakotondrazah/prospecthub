import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LeadActions } from '@/components/activities/LeadActions'
import { ActivityTimeline } from '@/components/activities/ActivityTimeline'

export const instant = false

interface LeadPageProps {
  params: Promise<{ id: string }>
}

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  new: { bg: 'bg-[#E3F2FD] dark:bg-[#1565C0]/20', text: 'text-[#1565C0] dark:text-[#64B5F6]' },
  contacted: { bg: 'bg-[#FFF3E0] dark:bg-[#E65100]/20', text: 'text-[#E65100] dark:text-[#FFB74D]' },
  qualified: { bg: 'bg-[#E8F5E9] dark:bg-[#147A3A]/20', text: 'text-[#147A3A] dark:text-[#81C784]' },
  unqualified: { bg: 'bg-[#F5F5F5] dark:bg-[#616161]/20', text: 'text-[#616161] dark:text-[#9E9E9E]' },
  nurturing: { bg: 'bg-[#E8EAF6] dark:bg-[#3949AB]/20', text: 'text-[#3949AB] dark:text-[#9FA8DA]' },
  converted: { bg: 'bg-[#E8F5E9] dark:bg-[#147A3A]/20', text: 'text-[#147A3A] dark:text-[#81C784]' },
  lost: { bg: 'bg-[#F5F5F5] dark:bg-[#616161]/20', text: 'text-[#616161] dark:text-[#9E9E9E]' },
}

const STATUS_LABELS: Record<string, string> = {
  new: 'Nouveau',
  contacted: 'Contacté',
  qualified: 'Qualifié',
  unqualified: 'Non qualifié',
  nurturing: 'En maturation',
  converted: 'Converti',
  lost: 'Perdu',
}

const SCORE_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  hot: { bg: 'bg-[#FFEBEE] dark:bg-[#C62828]/20', text: 'text-[#C62828] dark:text-[#EF9A9A]', label: 'Chaud' },
  warm: { bg: 'bg-[#FFF3E0] dark:bg-[#E65100]/20', text: 'text-[#E65100] dark:text-[#FFB74D]', label: 'Tiede' },
  cold: { bg: 'bg-[#F5F5F5] dark:bg-[#616161]/20', text: 'text-[#616161] dark:text-[#9E9E9E]', label: 'Froid' },
}

function getScoreTier(score: number | null): 'hot' | 'warm' | 'cold' {
  if (!score || score < 50) return 'cold'
  if (score < 80) return 'warm'
  return 'hot'
}

export default async function LeadDetailPage({ params }: LeadPageProps) {
  const { id } = await params
  const leadId = parseInt(id, 10)

  if (isNaN(leadId)) {
    notFound()
  }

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
          <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Organisation non configurée</h2>
          <p className="text-[#4E525A] dark:text-[#8B949E]">Complétez votre onboarding.</p>
        </div>
      </div>
    )
  }

  const { data: lead, error } = await supabase
    .from('leads')
    .select('*')
    .eq('id', leadId)
    .eq('organization_id', profile.organization_id)
    .single()

  if (error || !lead) {
    notFound()
  }

  const { data: activities } = await supabase
    .from('activities')
    .select('id, activity_type, subject, body, activity_date, created_at')
    .eq('organization_id', profile.organization_id)
    .eq('associated_lead_id', leadId)
    .order('activity_date', { ascending: false })
    .limit(10)

  const statusStyle = STATUS_COLORS[lead.status] || STATUS_COLORS.new
  const scoreTier = getScoreTier(lead.score)
  const scoreStyle = SCORE_COLORS[scoreTier]
  const initials = `${lead.first_name?.[0] || ''}${lead.last_name?.[0] || ''}`.toUpperCase() || '?'
  const fullName = `${lead.first_name || ''} ${lead.last_name || ''}`.trim() || 'Sans nom'
  const createdDate = new Date(lead.created_at).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div>
      <div className="mb-6">
        <Link
          href="/leads"
          className="inline-flex items-center gap-2 text-sm text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Retour aux leads
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-full bg-[#17191F] dark:bg-[#30363D] flex items-center justify-center text-white text-xl font-semibold flex-shrink-0">
                {initials}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-xl lg:text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{fullName}</h1>
                    {lead.company_name && (
                      <p className="text-[#4E525A] dark:text-[#8B949E] mt-1">{lead.company_name}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded ${statusStyle.bg} ${statusStyle.text}`}>
                      {STATUS_LABELS[lead.status] || 'Nouveau'}
                    </span>
                    {lead.is_hot && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded bg-[#FFEBEE] dark:bg-[#C62828]/20 text-[#C62828] dark:text-[#EF9A9A]">
                        Chaud
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <LeadActions leadId={lead.id} />

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#F5F7F9] dark:bg-[#21262D] rounded-[10px]">
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Email</p>
                <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{lead.email || '-'}</p>
              </div>
              <div className="p-4 bg-[#F5F7F9] dark:bg-[#21262D] rounded-[10px]">
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Telephone</p>
                <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{lead.phone || '-'}</p>
              </div>
              <div className="p-4 bg-[#F5F7F9] dark:bg-[#21262D] rounded-[10px]">
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Ville</p>
                <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                  {lead.address_city || '-'}
                  {lead.address_postal_code && ` (${lead.address_postal_code})`}
                </p>
              </div>
              <div className="p-4 bg-[#F5F7F9] dark:bg-[#21262D] rounded-[10px]">
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Source</p>
                <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{lead.source || '-'}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] uppercase tracking-wider mb-4">
              Historique des activites
            </h2>
            <ActivityTimeline
              activities={(activities || []).map((a) => ({
                id: a.id,
                activity_type: a.activity_type as 'note' | 'call' | 'email' | 'meeting' | 'task' | 'other',
                subject: a.subject,
                body: a.body,
                activity_date: a.activity_date,
                created_at: a.created_at,
              }))}
              emptyMessage="Aucune activité"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] uppercase tracking-wider mb-4">
              Score & Qualification
            </h2>
            <div className="flex flex-col items-center mb-4">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#F5F7F9] dark:bg-[#21262D] mb-3">
                <span className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3]">{lead.score ?? '-'}</span>
              </div>
              <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${scoreStyle.bg} ${scoreStyle.text}`}>
                {scoreStyle.label}
              </span>
            </div>
            <div className="w-full h-2 bg-[#E2E4E6] dark:bg-[#30363D] rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  scoreTier === 'hot' ? 'bg-[#C62828]' :
                  scoreTier === 'warm' ? 'bg-[#E65100]' : 'bg-[#9BA0A6]'
                }`}
                style={{ width: `${lead.score || 0}%` }}
              />
            </div>
          </div>

          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
            <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] uppercase tracking-wider mb-4">
              Informations
            </h2>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Reference</p>
                <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">{lead.uuid.slice(0, 8).toUpperCase()}</p>
              </div>
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">SIRET</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{lead.company_siret || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Cree le</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{createdDate}</p>
              </div>
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">Derniere mise a jour</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                  {new Date(lead.updated_at).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>

          {lead.shared_company_id && (
            <div className="bg-[#E8F5E9] dark:bg-[#147A3A]/20 rounded-[14px] border border-[#A5D6A7] dark:border-[#147A3A]/50 p-4">
              <div className="flex items-center gap-2 mb-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#147A3A] dark:text-[#81C784]">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <p className="text-sm font-medium text-[#147A3A] dark:text-[#81C784]">Lead debloque</p>
              </div>
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                Ce lead provient de la Base Entreprises
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
