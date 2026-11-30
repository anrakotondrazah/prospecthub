'use client'

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import type { ActivityBreakdown } from './types'
import { ACTIVITY_COLORS, ACTIVITY_LABELS } from './types'

interface ActivitiesOverviewChartProps {
  data: ActivityBreakdown[]
  title?: string
}

export function ActivitiesOverviewChart({
  data,
  title = 'Activites par type',
}: ActivitiesOverviewChartProps) {
  const isEmpty = data.length === 0 || data.every((d) => d.count === 0)
  const total = data.reduce((sum, d) => sum + d.count, 0)

  if (isEmpty) {
    return (
      <div className="bg-card rounded-[14px] border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">{title}</h3>
        <div className="h-[280px] flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-muted-foreground"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a10 10 0 0 1 10 10" />
              </svg>
            </div>
            <p className="text-sm text-muted-foreground">
              Aucune activite enregistree
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Prepare data with colors from constants
  const chartData = data
    .filter((d) => d.count > 0)
    .map((d) => ({
      ...d,
      color: d.color || ACTIVITY_COLORS[d.type] || '#9BA0A6',
      label: d.label || ACTIVITY_LABELS[d.type] || d.type,
    }))

  return (
    <div className="bg-card rounded-[14px] border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">{title}</h3>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="80%"
              paddingAngle={2}
              dataKey="count"
              nameKey="label"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
              labelStyle={{ color: 'var(--foreground)', fontWeight: 600 }}
              itemStyle={{ color: 'var(--muted-foreground)' }}
              formatter={(value, name) => {
                const numValue = Number(value) || 0
                const percentage = total > 0 ? ((numValue / total) * 100).toFixed(1) : 0
                return [`${numValue} (${percentage}%)`, String(name)]
              }}
            />
            <Legend
              verticalAlign="bottom"
              align="center"
              iconType="circle"
              iconSize={10}
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value: string) => (
                <span style={{ color: 'var(--muted-foreground)', fontSize: '12px' }}>
                  {value}
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
