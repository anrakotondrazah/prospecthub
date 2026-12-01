'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import type { TimeSeriesPoint } from './types'

interface RevenueOverTimeChartProps {
  data: TimeSeriesPoint[]
  title?: string
  currency?: string
}

function formatValue(value: number, currency = 'EUR'): string {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M ${currency}`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K ${currency}`
  return `${value} ${currency}`
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })
}

interface TooltipPayloadItem {
  value: number
  payload: TimeSeriesPoint
}

interface CustomTooltipProps {
  active?: boolean
  payload?: TooltipPayloadItem[]
  currency: string
}

function CustomTooltip({ active, payload, currency }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null

  const data = payload[0]
  return (
    <div className="bg-card border border-border rounded-[14px] px-3 py-2 shadow-lg">
      <p className="text-xs text-muted-foreground mb-1">
        {formatDate(data.payload.date)}
      </p>
      <p className="text-sm font-semibold text-foreground">
        {formatValue(data.value, currency)}
      </p>
    </div>
  )
}

export function RevenueOverTimeChart({
  data,
  title = "Evolution du chiffre d'affaires",
  currency = 'EUR',
}: RevenueOverTimeChartProps) {
  const isEmpty = data.length === 0

  return (
    <div className="bg-card rounded-[14px] border border-border p-5">
      <h3 className="text-base font-semibold text-foreground mb-4">{title}</h3>

      {isEmpty ? (
        <div className="h-[280px] flex items-center justify-center">
          <div className="text-center">
            <svg
              className="mx-auto mb-3 text-muted-foreground"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M3 3v18h18" />
              <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
            </svg>
            <p className="text-sm text-muted-foreground">
              Aucune donnee disponible
            </p>
          </div>
        </div>
      ) : (
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#147A3A" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#147A3A" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                axisLine={{ stroke: 'var(--border)' }}
                tickLine={false}
                dy={8}
              />
              <YAxis
                tickFormatter={(value: number) => formatValue(value, currency)}
                tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                axisLine={false}
                tickLine={false}
                width={70}
              />
              <Tooltip
                content={<CustomTooltip currency={currency} />}
                cursor={{ stroke: 'var(--border)', strokeDasharray: '4 4' }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#147A3A"
                strokeWidth={2}
                fill="url(#revenueGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
