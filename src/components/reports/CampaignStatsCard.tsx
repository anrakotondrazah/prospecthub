'use client'

import type { CampaignAggregateStats } from './types'

interface CampaignStatsCardProps {
  stats: CampaignAggregateStats
  title?: string
}

function formatNumber(value: number): string {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`
  return value.toString()
}

function getRateColor(rate: number, threshold: number): string {
  return rate >= threshold ? '#147A3A' : '#F59E0B'
}

// Icons as components for clarity
function SendIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  )
}

function CheckCircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}

function EyeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function MousePointerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
      <path d="M13 13l6 6" />
    </svg>
  )
}

export function CampaignStatsCard({
  stats,
  title = 'Performance des campagnes',
}: CampaignStatsCardProps) {
  const isEmpty = stats.totalSent === 0

  const statItems = [
    {
      label: 'Envoyes',
      value: formatNumber(stats.totalSent),
      rate: null,
      icon: <SendIcon />,
      bgColor: 'bg-[#E3F2FD]',
      iconColor: '#1565C0',
    },
    {
      label: 'Delivres',
      value: formatNumber(stats.totalDelivered),
      rate: stats.deliveryRate,
      rateThreshold: 95,
      icon: <CheckCircleIcon />,
      bgColor: 'bg-[#E8F5E9]',
      iconColor: '#147A3A',
    },
    {
      label: 'Ouverts',
      value: formatNumber(stats.totalOpened),
      rate: stats.openRate,
      rateThreshold: 20,
      icon: <EyeIcon />,
      bgColor: 'bg-[#FFF3E0]',
      iconColor: '#E65100',
    },
    {
      label: 'Cliques',
      value: formatNumber(stats.totalClicked),
      rate: stats.clickRate,
      rateThreshold: 5,
      icon: <MousePointerIcon />,
      bgColor: 'bg-[#F3E8FF]',
      iconColor: '#7C3AED',
    },
  ]

  return (
    <div className="bg-card rounded-[14px] border border-border p-5">
      <h3 className="text-base font-semibold text-foreground mb-4">{title}</h3>

      {isEmpty ? (
        <div className="h-[180px] flex items-center justify-center">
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
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
            <p className="text-sm text-muted-foreground">
              Aucune campagne envoyee
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {statItems.map((item) => (
            <div
              key={item.label}
              className="bg-background rounded-[10px] border border-border p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">{item.label}</span>
                <div
                  className={`w-7 h-7 rounded-[10px] ${item.bgColor} flex items-center justify-center`}
                  style={{ color: item.iconColor }}
                >
                  {item.icon}
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold text-foreground">
                  {item.value}
                </span>
                {item.rate !== null && item.rateThreshold !== undefined && (
                  <span
                    className="text-sm font-medium"
                    style={{ color: getRateColor(item.rate, item.rateThreshold) }}
                  >
                    {item.rate.toFixed(1)}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
