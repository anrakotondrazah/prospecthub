/**
 * Slack API Types
 * Documentation: https://api.slack.com/messaging/webhooks
 */

export interface SlackConfig {
  webhookUrl: string
  channel: string
  enabled: boolean
}

export interface SlackMessage {
  text: string
  blocks?: SlackBlock[]
  attachments?: SlackAttachment[]
}

export interface SlackBlock {
  type: 'section' | 'divider' | 'header' | 'context'
  text?: {
    type: 'mrkdwn' | 'plain_text'
    text: string
  }
  fields?: Array<{
    type: 'mrkdwn' | 'plain_text'
    text: string
  }>
  elements?: Array<{
    type: 'mrkdwn' | 'plain_text' | 'image'
    text?: string
    image_url?: string
    alt_text?: string
  }>
  accessory?: unknown
}

export interface SlackAttachment {
  color?: string
  title?: string
  title_link?: string
  text?: string
  fields?: Array<{
    title: string
    value: string
    short?: boolean
  }>
  footer?: string
  ts?: number
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

// Types metier pour les notifications
export interface Lead {
  id: string
  nom: string
  prenom: string
  entreprise?: string
  email?: string
  telephone?: string
  source?: string
  created_at?: string
}

export interface Deal {
  id: string
  nom: string
  montant: number
  devise: string
  probabilite?: number
  etape?: string
  lead?: Lead
  closed_at?: string
}
