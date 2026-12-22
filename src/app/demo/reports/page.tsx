'use client'

import { useState } from 'react'
import Link from 'next/link'

const STATS = [
  { label: 'CA Total', value: '147 500 EUR', change: '+23%', positive: true },
  { label: 'Leads generes', value: '342', change: '+12%', positive: true },
  { label: 'Taux conversion', value: '18%', change: '+3%', positive: true },
  { label: 'Deals clotures', value: '28', change: '+8%', positive: true },
]

const MONTHLY_DATA = [
  { month: 'Jan', leads: 28, revenue: 12000 },
  { month: 'Fev', leads: 35, revenue: 15000 },
  { month: 'Mar', leads: 42, revenue: 18500 },
  { month: 'Avr', leads: 38, revenue: 14000 },
  { month: 'Mai', leads: 55, revenue: 22000 },
  { month: 'Jun', leads: 48, revenue: 19500 },
  { month: 'Jul', leads: 62, revenue: 25000 },
  { month: 'Aou', leads: 34, revenue: 21500 },
]

const PIPELINE_STAGES = [
  { name: 'Prospection', value: 45000, color: '#6B7280', count: 12 },
  { name: 'Qualification', value: 38000, color: '#3B82F6', count: 8 },
  { name: 'Proposition', value: 52000, color: '#8B5CF6', count: 6 },
  { name: 'Negociation', value: 28000, color: '#F59E0B', count: 4 },
  { name: 'Gagne', value: 147500, color: '#10B981', count: 28 },
]

const ACTIVITIES = [
  { type: 'Appels', count: 156, color: '#147A3A' },
  { type: 'Emails', count: 423, color: '#E65100' },
  { type: 'Reunions', count: 48, color: '#3949AB' },
  { type: 'Notes', count: 89, color: '#1565C0' },
]

export default function DemoReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState(1)
  const maxLeads = Math.max(...MONTHLY_DATA.map(d => d.leads))
  const maxRevenue = Math.max(...MONTHLY_DATA.map(d => d.revenue))
  const maxPipelineValue = Math.max(...PIPELINE_STAGES.map(s => s.value))
  const totalActivities = ACTIVITIES.reduce((sum, a) => sum + a.count, 0)

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
            Rapports
          </h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Analysez vos performances (mode demo)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-[#F5F7F9] dark:bg-[#21262D] rounded-[10px] p-1">
            {['7j', '30j', '90j', 'Annee'].map((period, i) => (
              <button
                key={period}
                data-demo-safe
                onClick={() => setSelectedPeriod(i)}
                className={`px-3 py-1.5 text-sm font-medium rounded-[8px] transition-colors ${
                  i === selectedPeriod
                    ? 'bg-white dark:bg-[#161B22] text-[#0D0F14] dark:text-[#E6EDF3] shadow-sm'
                    : 'text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] text-[#0D0F14] dark:text-[#E6EDF3]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Exporter
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5"
          >
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                {stat.value}
              </span>
              <span className={`text-xs font-medium ${stat.positive ? 'text-[#147A3A]' : 'text-[#B42318]'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row 1: Leads & Revenue Over Time */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Leads Over Time */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Leads generes</h2>
          <div className="flex items-end gap-2 h-40">
            {MONTHLY_DATA.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full h-32 flex items-end">
                  <div
                    className="w-full bg-[#7C3AED] rounded-t-sm transition-all"
                    style={{ height: `${(d.leads / maxLeads) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Over Time */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Chiffre d&apos;affaires</h2>
          <div className="flex items-end gap-2 h-40">
            {MONTHLY_DATA.map((d) => (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full h-32 flex items-end">
                  <div
                    className="w-full bg-[#147A3A] rounded-t-sm transition-all"
                    style={{ height: `${(d.revenue / maxRevenue) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">{d.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row 2: Pipeline & Activities */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pipeline */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Pipeline commercial</h2>
          <div className="space-y-3">
            {PIPELINE_STAGES.map((stage) => (
              <div key={stage.name} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#0D0F14] dark:text-[#E6EDF3]">{stage.name}</span>
                  <span className="text-[#4E525A] dark:text-[#8B949E]">
                    {stage.count} deals - {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(stage.value)}
                  </span>
                </div>
                <div className="h-2 bg-[#F5F7F9] dark:bg-[#21262D] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(stage.value / maxPipelineValue) * 100}%`,
                      backgroundColor: stage.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activities */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Activites</h2>
          <div className="flex items-center justify-center h-40">
            {/* Simple donut chart using conic-gradient */}
            <div className="relative w-32 h-32">
              <div
                className="w-full h-full rounded-full"
                style={{
                  background: `conic-gradient(
                    ${ACTIVITIES[0].color} 0% ${(ACTIVITIES[0].count / totalActivities) * 100}%,
                    ${ACTIVITIES[1].color} ${(ACTIVITIES[0].count / totalActivities) * 100}% ${((ACTIVITIES[0].count + ACTIVITIES[1].count) / totalActivities) * 100}%,
                    ${ACTIVITIES[2].color} ${((ACTIVITIES[0].count + ACTIVITIES[1].count) / totalActivities) * 100}% ${((ACTIVITIES[0].count + ACTIVITIES[1].count + ACTIVITIES[2].count) / totalActivities) * 100}%,
                    ${ACTIVITIES[3].color} ${((ACTIVITIES[0].count + ACTIVITIES[1].count + ACTIVITIES[2].count) / totalActivities) * 100}% 100%
                  )`,
                }}
              >
                <div className="absolute inset-4 bg-white dark:bg-[#161B22] rounded-full flex items-center justify-center">
                  <span className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{totalActivities}</span>
                </div>
              </div>
            </div>
            <div className="ml-6 space-y-2">
              {ACTIVITIES.map((a) => (
                <div key={a.type} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: a.color }} />
                  <span className="text-[#4E525A] dark:text-[#8B949E]">{a.type}</span>
                  <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{a.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="p-6 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">
          Creez votre compte pour acceder aux rapports complets et exporter vos donnees.
        </p>
        <Link
          href="/auth/register"
          className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          Creer un compte gratuit
        </Link>
      </div>
    </div>
  )
}
