'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import type { TasksTimeSeriesPoint } from './types'

interface TasksCompletionChartProps {
  data: TasksTimeSeriesPoint[]
  title?: string
}

const COLORS = {
  completed: '#147A3A',
  pending: '#F59E0B',
}

export function TasksCompletionChart({
  data,
  title = 'Completion des taches',
}: TasksCompletionChartProps) {
  const isEmpty =
    data.length === 0 || data.every((d) => d.completed === 0 && d.pending === 0)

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
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
              </svg>
            </div>
            <p className="text-sm text-muted-foreground">
              Aucune tache enregistree
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Format date for display (DD/MM)
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}`
  }

  const chartData = data.map((d) => ({
    ...d,
    dateLabel: formatDate(d.date),
  }))

  return (
    <div className="bg-card rounded-[14px] border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">{title}</h3>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <XAxis
              dataKey="dateLabel"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }}
              allowDecimals={false}
            />
            <Tooltip
              cursor={{ fill: 'var(--muted)', opacity: 0.3 }}
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '10px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
              labelStyle={{ color: 'var(--foreground)', fontWeight: 600 }}
              itemStyle={{ color: 'var(--muted-foreground)' }}
            />
            <Legend
              verticalAlign="bottom"
              align="center"
              iconType="rect"
              iconSize={12}
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value: string) => (
                <span style={{ color: 'var(--muted-foreground)', fontSize: '12px' }}>
                  {value === 'completed' ? 'Terminees' : 'En attente'}
                </span>
              )}
            />
            <Bar
              dataKey="completed"
              stackId="tasks"
              fill={COLORS.completed}
              radius={[0, 0, 0, 0]}
              name="completed"
            />
            <Bar
              dataKey="pending"
              stackId="tasks"
              fill={COLORS.pending}
              radius={[4, 4, 0, 0]}
              name="pending"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
