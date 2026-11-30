// Types for Reports module

export type DateRangePreset = '7d' | '30d' | '90d' | '365d' | 'ytd' | 'custom'

export interface DateRange {
  from: Date
  to: Date
  preset: DateRangePreset
}

export interface TimeSeriesPoint {
  date: string // ISO date YYYY-MM-DD
  value: number
}

export interface ActivityBreakdown {
  type: 'call' | 'email' | 'meeting' | 'note' | 'task' | 'other'
  count: number
  color: string
  label: string
}

export interface KPIWithTrend {
  value: number
  previousValue: number
  trend: number // percentage change
  isPositive: boolean
}

export interface TasksTimeSeriesPoint {
  date: string
  completed: number
  pending: number
}

export interface CampaignAggregateStats {
  totalSent: number
  totalDelivered: number
  totalOpened: number
  totalClicked: number
  deliveryRate: number
  openRate: number
  clickRate: number
}

// Activity type colors (synced with ActivityFilters)
export const ACTIVITY_COLORS: Record<string, string> = {
  call: '#147A3A',
  email: '#E65100',
  note: '#1565C0',
  meeting: '#3949AB',
  task: '#616161',
  other: '#9BA0A6',
}

export const ACTIVITY_LABELS: Record<string, string> = {
  call: 'Appels',
  email: 'Emails',
  note: 'Notes',
  meeting: 'Reunions',
  task: 'Taches',
  other: 'Autres',
}
