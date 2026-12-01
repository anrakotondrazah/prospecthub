import { createClient } from '@/lib/supabase/server'
import { subDays, startOfYear, format } from 'date-fns'
import {
  StatsCards,
  LeadFunnelChart,
  PipelineChart,
  ReportDateFilter,
  LeadsOverTimeChart,
  ActivitiesOverviewChart,
  RevenueOverTimeChart,
  TasksCompletionChart,
  CampaignStatsCard,
} from '@/components/reports'
import type {
  DateRangePreset,
  TimeSeriesPoint,
  ActivityBreakdown,
  TasksTimeSeriesPoint,
  CampaignAggregateStats,
} from '@/components/reports/types'
import { DownloadButton } from '@/components/ui/buttons'

export const instant = false

const VALID_RANGES: readonly DateRangePreset[] = ['7d', '30d', '90d', '365d', 'ytd']

function parseRange(value: string | string[] | undefined): DateRangePreset {
  const v = Array.isArray(value) ? value[0] : value
  return VALID_RANGES.find((r) => r === v) ?? '30d'
}

interface SearchParams {
  range?: string
}

interface PipelineStageRow {
  id: number
  name: string
  color: string
  is_won?: boolean
  is_lost?: boolean
}

interface DealRow {
  id: number
  stage_id: number
  value: number | null
  lead_id: number | null
  pipeline_stages: PipelineStageRow | null
}

const DEFAULT_STAGES: PipelineStageRow[] = [
  { id: 1, name: 'Prospection', color: '#6B7280' },
  { id: 2, name: 'Qualification', color: '#3B82F6' },
  { id: 3, name: 'Proposition', color: '#8B5CF6' },
  { id: 4, name: 'Négociation', color: '#F59E0B' },
  { id: 5, name: 'Gagné', color: '#10B981', is_won: true },
]

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const range = parseRange(params.range)

  // Calculate date range
  const now = new Date()
  let startDate: Date

  switch (range) {
    case '7d':
      startDate = subDays(now, 7)
      break
    case '30d':
      startDate = subDays(now, 30)
      break
    case '90d':
      startDate = subDays(now, 90)
      break
    case '365d':
      startDate = subDays(now, 365)
      break
    case 'ytd':
      startDate = startOfYear(now)
      break
    default:
      startDate = subDays(now, 30)
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('organization_id')
    .eq('id', user.id)
    .single()

  const orgId = profile?.organization_id as number | null

  // Default stats
  let totalLeads = 0
  let qualifiedLeads = 0
  let convertedLeads = 0
  let leadsThisMonth = 0
  let totalRevenue = 0
  let tasksCompleted = 0
  let dealsWon = 0
  let conversionRate = 0
  let pipelineStages: { name: string; value: number; color: string }[] = []
  let hasError = false

  // New chart data
  let leadsOverTime: TimeSeriesPoint[] = []
  let activitiesByType: ActivityBreakdown[] = []
  let revenueOverTime: TimeSeriesPoint[] = []
  let tasksOverTime: TasksTimeSeriesPoint[] = []
  let campaignStats: CampaignAggregateStats = {
    totalSent: 0,
    totalDelivered: 0,
    totalOpened: 0,
    totalClicked: 0,
    deliveryRate: 0,
    openRate: 0,
    clickRate: 0,
  }

  if (orgId) {
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()
    const startDateISO = startDate.toISOString()

    // Execute all queries in parallel
    const [
      totalLeadsRes,
      qualifiedLeadsRes,
      leadsThisMonthRes,
      tasksCompletedRes,
      dealsRes,
      stagesRes,
      convertedLeadsRes,
      // New queries for charts
      leadsOverTimeRes,
      activitiesRes,
      dealsClosedRes,
      tasksRes,
      campaignsRes,
    ] = await Promise.all([
      supabase
        .from('leads')
        .select('*', { count: 'exact', head: true })
        .eq('organization_id', orgId),
      supabase
        .from('leads')
        .select('*', { count: 'exact', head: true })
        .eq('organization_id', orgId)
        .eq('status', 'qualified'),
      supabase
        .from('leads')
        .select('*', { count: 'exact', head: true })
        .eq('organization_id', orgId)
        .gte('created_at', startOfMonth),
      supabase
        .from('tasks')
        .select('*', { count: 'exact', head: true })
        .eq('organization_id', orgId)
        .eq('status', 'completed'),
      supabase
        .from('deals')
        .select('id, stage_id, value, lead_id, pipeline_stages(id, name, color, is_won)')
        .eq('organization_id', orgId),
      supabase
        .from('pipeline_stages')
        .select('id, name, color, is_won, is_lost')
        .eq('organization_id', orgId)
        .order('display_order'),
      // Count distinct leads that have been converted (status = converted)
      supabase
        .from('leads')
        .select('*', { count: 'exact', head: true })
        .eq('organization_id', orgId)
        .eq('status', 'converted'),
      // Leads over time (for chart)
      supabase
        .from('leads')
        .select('created_at')
        .eq('organization_id', orgId)
        .gte('created_at', startDateISO)
        .order('created_at', { ascending: true }),
      // Activities by type
      supabase
        .from('activities')
        .select('activity_type')
        .eq('organization_id', orgId)
        .gte('activity_date', startDateISO),
      // Deals closed (revenue over time)
      supabase
        .from('deals')
        .select('actual_close_date, value')
        .eq('organization_id', orgId)
        .eq('closed_won', true)
        .gte('actual_close_date', startDateISO)
        .order('actual_close_date', { ascending: true }),
      // Tasks over time
      supabase
        .from('tasks')
        .select('created_at, completed_at, status')
        .eq('organization_id', orgId)
        .gte('created_at', startDateISO)
        .order('created_at', { ascending: true }),
      // Campaigns stats
      supabase
        .from('campaigns')
        .select('stats')
        .eq('organization_id', orgId)
        .eq('status', 'sent'),
    ])

    // Check for errors (include all chart queries)
    if (
      totalLeadsRes.error ||
      dealsRes.error ||
      stagesRes.error ||
      leadsOverTimeRes.error ||
      activitiesRes.error ||
      dealsClosedRes.error ||
      tasksRes.error ||
      campaignsRes.error
    ) {
      hasError = true
    }

    // Only use data if queries succeeded
    if (!totalLeadsRes.error) totalLeads = totalLeadsRes.count || 0
    if (!qualifiedLeadsRes.error) qualifiedLeads = qualifiedLeadsRes.count || 0
    if (!leadsThisMonthRes.error) leadsThisMonth = leadsThisMonthRes.count || 0
    if (!tasksCompletedRes.error) tasksCompleted = tasksCompletedRes.count || 0
    if (!convertedLeadsRes.error) convertedLeads = convertedLeadsRes.count || 0

    const deals = !dealsRes.error ? ((dealsRes.data || []) as unknown as DealRow[]) : []
    const stages: PipelineStageRow[] = !stagesRes.error && stagesRes.data && stagesRes.data.length > 0
      ? (stagesRes.data as PipelineStageRow[])
      : DEFAULT_STAGES

    // Calculate deals won and total revenue
    dealsWon = deals.filter((d) => d.pipeline_stages?.is_won === true).length

    totalRevenue = deals
      .filter((d) => d.pipeline_stages?.is_won === true)
      .reduce((sum, d) => sum + (d.value || 0), 0)

    // Calculate conversion rate using converted leads count
    conversionRate = totalLeads > 0 ? Math.round((convertedLeads / totalLeads) * 100) : 0

    // Build pipeline stages data
    pipelineStages = stages
      .filter((s) => !s.is_lost)
      .map((stage) => {
        const stageDeals = deals.filter((d) => d.stage_id === stage.id)
        const stageValue = stageDeals.reduce((sum, d) => sum + (d.value || 0), 0)
        return {
          name: stage.name,
          value: stageValue,
          color: stage.color,
        }
      })

    // Transform data for new charts

    // Group leads by date
    if (!leadsOverTimeRes.error && leadsOverTimeRes.data) {
      const grouped: Record<string, number> = {}
      leadsOverTimeRes.data.forEach((item: { created_at: string }) => {
        const date = format(new Date(item.created_at), 'yyyy-MM-dd')
        grouped[date] = (grouped[date] || 0) + 1
      })
      leadsOverTime = Object.entries(grouped)
        .map(([date, value]) => ({ date, value }))
        .sort((a, b) => a.date.localeCompare(b.date))
    }

    // Group activities by type
    if (!activitiesRes.error && activitiesRes.data) {
      const COLORS: Record<string, string> = {
        call: '#147A3A',
        email: '#E65100',
        note: '#1565C0',
        meeting: '#3949AB',
        task: '#616161',
        other: '#9BA0A6',
      }
      const LABELS: Record<string, string> = {
        call: 'Appels',
        email: 'Emails',
        note: 'Notes',
        meeting: 'Reunions',
        task: 'Taches',
        other: 'Autres',
      }
      const grouped: Record<string, number> = {}
      activitiesRes.data.forEach((item: { activity_type: string | null }) => {
        const type = item.activity_type || 'other'
        grouped[type] = (grouped[type] || 0) + 1
      })
      activitiesByType = Object.entries(grouped).map(([type, count]) => ({
        type: type as ActivityBreakdown['type'],
        count,
        color: COLORS[type] || COLORS.other,
        label: LABELS[type] || LABELS.other,
      }))
    }

    // Group revenue by date
    if (!dealsClosedRes.error && dealsClosedRes.data) {
      const grouped: Record<string, number> = {}
      dealsClosedRes.data.forEach((item: { actual_close_date: string | null; value: number | null }) => {
        if (item.actual_close_date) {
          const date = format(new Date(item.actual_close_date), 'yyyy-MM-dd')
          grouped[date] = (grouped[date] || 0) + (item.value || 0)
        }
      })
      revenueOverTime = Object.entries(grouped)
        .map(([date, value]) => ({ date, value }))
        .sort((a, b) => a.date.localeCompare(b.date))
    }

    // Group tasks by date (use created_at as fallback for pending tasks)
    if (!tasksRes.error && tasksRes.data) {
      const grouped: Record<string, { completed: number; pending: number }> = {}
      tasksRes.data.forEach((item: { created_at: string; completed_at: string | null; status: string }) => {
        const dateKey = item.completed_at
          ? format(new Date(item.completed_at), 'yyyy-MM-dd')
          : format(new Date(item.created_at), 'yyyy-MM-dd')
        if (!grouped[dateKey]) {
          grouped[dateKey] = { completed: 0, pending: 0 }
        }
        if (item.status === 'completed') {
          grouped[dateKey].completed += 1
        } else {
          grouped[dateKey].pending += 1
        }
      })
      tasksOverTime = Object.entries(grouped)
        .map(([date, data]) => ({
          date,
          completed: data.completed,
          pending: data.pending,
        }))
        .sort((a, b) => a.date.localeCompare(b.date))
    }

    // Aggregate campaign stats
    if (!campaignsRes.error && campaignsRes.data) {
      let totalSent = 0
      let totalDelivered = 0
      let totalOpened = 0
      let totalClicked = 0

      campaignsRes.data.forEach((c: { stats: { sent?: number; delivered?: number; opened?: number; clicked?: number } | null }) => {
        if (c.stats) {
          totalSent += c.stats.sent || 0
          totalDelivered += c.stats.delivered || 0
          totalOpened += c.stats.opened || 0
          totalClicked += c.stats.clicked || 0
        }
      })

      campaignStats = {
        totalSent,
        totalDelivered,
        totalOpened,
        totalClicked,
        deliveryRate: totalSent > 0 ? Math.round((totalDelivered / totalSent) * 100) : 0,
        openRate: totalDelivered > 0 ? Math.round((totalOpened / totalDelivered) * 100) : 0,
        clickRate: totalOpened > 0 ? Math.round((totalClicked / totalOpened) * 100) : 0,
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* Header avec filtre */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            Rapports
          </h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Analysez vos performances
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ReportDateFilter currentRange={range} />
          <DownloadButton tooltip="Exporter PDF" disabled />
        </div>
      </div>

      {/* Error Banner */}
      {hasError && (
        <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-[14px]">
          <p className="text-sm text-amber-800 dark:text-amber-200">
            Certaines donnees n&apos;ont pas pu etre chargees. Les metriques affichees peuvent etre partielles.
          </p>
        </div>
      )}

      {/* Stats Cards */}
      <StatsCards
        totalLeads={totalLeads}
        conversionRate={conversionRate}
        totalRevenue={totalRevenue}
        tasksCompleted={tasksCompleted}
        leadsThisMonth={leadsThisMonth}
        dealsWon={dealsWon}
      />

      {/* Row 1: Evolution charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LeadsOverTimeChart data={leadsOverTime} />
        <RevenueOverTimeChart data={revenueOverTime} />
      </div>

      {/* Row 2: Funnel + Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LeadFunnelChart
          totalLeads={totalLeads}
          qualifiedLeads={qualifiedLeads}
          convertedLeads={convertedLeads}
        />
        <PipelineChart stages={pipelineStages} />
      </div>

      {/* Row 3: Activities + Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivitiesOverviewChart data={activitiesByType} />
        <TasksCompletionChart data={tasksOverTime} />
      </div>

      {/* Row 4: Campaigns (si donnees) */}
      {campaignStats.totalSent > 0 && (
        <CampaignStatsCard stats={campaignStats} />
      )}
    </div>
  )
}
