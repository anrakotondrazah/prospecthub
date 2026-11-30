'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { TrendingUp } from 'lucide-react'
import type { TimeSeriesPoint } from './types'

interface LeadsOverTimeChartProps {
  data: TimeSeriesPoint[]
  title?: string
}

// Format date to short French format (e.g., "12 nov")
// Parse without UTC shift by extracting year/month/day components
function formatDateShort(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  const months = [
    'jan', 'fev', 'mar', 'avr', 'mai', 'juin',
    'juil', 'aout', 'sept', 'oct', 'nov', 'dec',
  ]
  return `${date.getDate()} ${months[date.getMonth()]}`
}

export function LeadsOverTimeChart({
  data,
  title = 'Évolution des leads',
}: LeadsOverTimeChartProps) {
  const isEmpty = !data || data.length === 0

  if (isEmpty) {
    return (
      <div className="bg-card rounded-[14px] border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">{title}</h3>
        <div className="h-[280px] flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">Aucune donnée</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-card rounded-[14px] border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">{title}</h3>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="leadGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#257de0" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#257de0" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
              tickFormatter={formatDateShort}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
              width={40}
              allowDecimals={false}
            />
            <Tooltip
              cursor={{ stroke: 'var(--border)', strokeWidth: 1 }}
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
              labelStyle={{ color: 'var(--foreground)', fontWeight: 600 }}
              itemStyle={{ color: 'var(--muted-foreground)' }}
              labelFormatter={(label) => formatDateShort(String(label))}
              formatter={(value) => [`${value}`, 'Leads']}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#257de0"
              strokeWidth={2}
              fill="url(#leadGradient)"
              dot={false}
              activeDot={{
                r: 5,
                fill: '#257de0',
                stroke: 'white',
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
