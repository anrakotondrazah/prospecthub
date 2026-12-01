'use client'

import { useState, useCallback } from 'react'
import { format } from 'date-fns'
import { fr } from 'date-fns/locale'
import {
  Mail,
  MessageSquare,
  Layers,
  FileEdit,
  Clock,
  Loader2,
  CheckCircle2,
  Pause,
  XCircle,
  MoreHorizontal,
  Copy,
  Trash2,
  Edit3,
} from 'lucide-react'

export type CampaignStatus = 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused' | 'cancelled'
export type CampaignType = 'email' | 'sms' | 'multi_channel'

export interface CampaignData {
  id: number
  uuid: string
  name: string
  subject?: string | null
  type: CampaignType
  status: CampaignStatus
  lists?: { name: string } | null
  stats?: {
    sent: number
    opened: number
    clicked: number
  } | null
  scheduled_at?: string | null
  sent_at?: string | null
  created_at: string
}

interface CampaignCardProps {
  campaign: CampaignData
  onEdit?: (campaign: CampaignData) => void
  onDuplicate?: (campaign: CampaignData) => void
  onDelete?: (campaign: CampaignData) => void
  onClick?: (campaign: CampaignData) => void
}

const TYPE_CONFIG: Record<CampaignType, { icon: typeof Mail; label: string; bg: string; iconColor: string }> = {
  email: {
    icon: Mail,
    label: 'Email',
    bg: 'bg-[#E3F2FD] dark:bg-[#1565C0]/10',
    iconColor: 'text-[#1565C0]',
  },
  sms: {
    icon: MessageSquare,
    label: 'SMS',
    bg: 'bg-[#E8F5E9] dark:bg-[#2E7D32]/10',
    iconColor: 'text-[#2E7D32]',
  },
  multi_channel: {
    icon: Layers,
    label: 'Multi-canal',
    bg: 'bg-[#F3E5F5] dark:bg-[#7B1FA2]/10',
    iconColor: 'text-[#7B1FA2]',
  },
}

const STATUS_CONFIG: Record<CampaignStatus, { icon: typeof FileEdit; label: string; bg: string; text: string; darkBg: string }> = {
  draft: {
    icon: FileEdit,
    label: 'Brouillon',
    bg: 'bg-[#F5F7F9]',
    text: 'text-[#4E525A]',
    darkBg: 'dark:bg-[#21262D] dark:text-[#8B949E]',
  },
  scheduled: {
    icon: Clock,
    label: 'Programmee',
    bg: 'bg-[#FFF3E0]',
    text: 'text-[#E65100]',
    darkBg: 'dark:bg-[#E65100]/10',
  },
  sending: {
    icon: Loader2,
    label: 'En cours',
    bg: 'bg-[#E3F2FD]',
    text: 'text-[#1565C0]',
    darkBg: 'dark:bg-[#1565C0]/10',
  },
  sent: {
    icon: CheckCircle2,
    label: 'Envoyee',
    bg: 'bg-[#DCFCE7]',
    text: 'text-[#147A3A]',
    darkBg: 'dark:bg-[#16A34A]/10 dark:text-[#16A34A]',
  },
  paused: {
    icon: Pause,
    label: 'En pause',
    bg: 'bg-[#FFF8E1]',
    text: 'text-[#F9A825]',
    darkBg: 'dark:bg-[#F9A825]/10',
  },
  cancelled: {
    icon: XCircle,
    label: 'Annulee',
    bg: 'bg-[#FDE8E5]',
    text: 'text-[#B42318]',
    darkBg: 'dark:bg-[#B42318]/10',
  },
}

export function CampaignCard({
  campaign,
  onEdit,
  onDuplicate,
  onDelete,
  onClick,
}: CampaignCardProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  const typeConfig = TYPE_CONFIG[campaign.type] || TYPE_CONFIG.email
  const statusConfig = STATUS_CONFIG[campaign.status] || STATUS_CONFIG.draft
  const TypeIcon = typeConfig.icon
  const StatusIcon = statusConfig.icon

  const handleMenuToggle = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    setMenuOpen((prev) => !prev)
  }, [])

  const handleAction = useCallback((action: () => void) => (e: React.MouseEvent) => {
    e.stopPropagation()
    setMenuOpen(false)
    action()
  }, [])

  const openRate = campaign.stats && campaign.stats.sent > 0
    ? Math.round((campaign.stats.opened / campaign.stats.sent) * 100)
    : 0

  const clickRate = campaign.stats && campaign.stats.sent > 0
    ? Math.round((campaign.stats.clicked / campaign.stats.sent) * 100)
    : 0

  const displayDate = campaign.sent_at || campaign.scheduled_at || campaign.created_at
  const dateLabel = campaign.sent_at
    ? 'Envoyee le'
    : campaign.scheduled_at
      ? 'Programmee le'
      : 'Creee le'

  return (
    <div
      className="group relative p-5 bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm border border-black/[0.08] dark:border-[#30363D] rounded-[14px] hover:bg-white dark:hover:bg-[#161B22] hover:shadow-md hover:border-black/[0.12] dark:hover:border-[#30363D] transition-all duration-200 cursor-pointer"
      onClick={() => onClick?.(campaign)}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          {/* Type Icon */}
          <div className={`flex-shrink-0 w-10 h-10 rounded-[14px] ${typeConfig.bg} flex items-center justify-center`}>
            <TypeIcon className={`w-5 h-5 ${typeConfig.iconColor}`} />
          </div>

          {/* Title & List */}
          <div className="min-w-0 flex-1">
            <h4 className="font-medium text-sm text-[#0D0F14] dark:text-[#E6EDF3] line-clamp-1">
              {campaign.name}
            </h4>
            {campaign.lists?.name && (
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E] line-clamp-1 mt-0.5">
                Liste: {campaign.lists.name}
              </p>
            )}
            {campaign.subject && !campaign.lists?.name && (
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E] line-clamp-1 mt-0.5">
                {campaign.subject}
              </p>
            )}
          </div>
        </div>

        {/* Status Badge */}
        <span className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.darkBg} ${statusConfig.text}`}>
          <StatusIcon className={`w-3 h-3 ${campaign.status === 'sending' ? 'animate-spin' : ''}`} />
          {statusConfig.label}
        </span>
      </div>

      {/* Stats Row (only for sent campaigns) */}
      {campaign.status === 'sent' && campaign.stats && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="text-center p-2 rounded-[14px] bg-[#F5F7F9] dark:bg-[#0D1117]">
            <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              {campaign.stats.sent}
            </p>
            <p className="text-[10px] text-[#9BA0A6] dark:text-[#8B949E] uppercase">Envoyes</p>
          </div>
          <div className="text-center p-2 rounded-[14px] bg-[#F5F7F9] dark:bg-[#0D1117]">
            <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              {openRate}%
            </p>
            <p className="text-[10px] text-[#9BA0A6] dark:text-[#8B949E] uppercase">Ouverture</p>
          </div>
          <div className="text-center p-2 rounded-[14px] bg-[#F5F7F9] dark:bg-[#0D1117]">
            <p className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              {clickRate}%
            </p>
            <p className="text-[10px] text-[#9BA0A6] dark:text-[#8B949E] uppercase">Clics</p>
          </div>
        </div>
      )}

      {/* Meta Info */}
      <div className="mt-4 flex items-center gap-4 text-xs text-[#4E525A] dark:text-[#8B949E]">
        <div className="flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>{dateLabel} {format(new Date(displayDate), 'd MMM yyyy', { locale: fr })}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <TypeIcon className="w-3.5 h-3.5" />
          <span>{typeConfig.label}</span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-4 pt-3 border-t border-black/[0.04] dark:border-[#30363D] flex items-center justify-between">
        <button
          onClick={(e) => {
            e.stopPropagation()
            onClick?.(campaign)
          }}
          className="text-xs font-medium text-[#7C3AED] hover:text-[#6D28D9] transition-colors"
        >
          Voir les details
        </button>

        {/* Actions Menu */}
        <div className="relative">
          <button
            onClick={handleMenuToggle}
            className="p-1.5 rounded-[10px] hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors opacity-0 group-hover:opacity-100"
            aria-label="Actions"
          >
            <MoreHorizontal className="w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
          </button>

          {menuOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={(e) => {
                  e.stopPropagation()
                  setMenuOpen(false)
                }}
              />
              <div className="absolute right-0 top-full mt-1 z-20 w-40 bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] shadow-lg py-1">
                {onEdit && campaign.status !== 'sent' && (
                  <button
                    onClick={handleAction(() => onEdit(campaign))}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                    Modifier
                  </button>
                )}
                {onDuplicate && (
                  <button
                    onClick={handleAction(() => onDuplicate(campaign))}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    Dupliquer
                  </button>
                )}
                {onDelete && (
                  <button
                    onClick={handleAction(() => onDelete(campaign))}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#B42318] hover:bg-[#FDE8E5] transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    Supprimer
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
