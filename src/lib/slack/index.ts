/**
 * Slack API Client
 * Integration via Incoming Webhooks
 */

import { z } from 'zod'
import type {
  SlackConfig,
  SlackMessage,
  ApiResponse,
  Lead,
  Deal,
  SlackBlock,
} from './types'

export * from './types'

/**
 * Schema de validation pour la configuration Slack
 */
const SlackConfigSchema = z.object({
  webhookUrl: z.string().url('Webhook URL doit etre une URL valide')
    .refine(
      (url) => url.startsWith('https://'),
      'HTTPS requis'
    )
    .refine(
      (url) => {
        try {
          const parsed = new URL(url)
          // Verifier que c'est bien un webhook Slack
          return parsed.hostname === 'hooks.slack.com' && url.includes('/services/')
        } catch {
          return false
        }
      },
      'Webhook URL doit etre un webhook Slack valide (hooks.slack.com/services/...)'
    ),
  channel: z.string().min(1, 'Channel requis'),
})

export class SlackClient {
  private webhookUrl: string
  private channel: string

  constructor(config: SlackConfig) {
    // Validation startup
    const validated = SlackConfigSchema.parse(config)
    this.webhookUrl = validated.webhookUrl
    this.channel = validated.channel
  }

  /**
   * Envoyer un message Slack
   */
  async sendMessage(message: SlackMessage): Promise<ApiResponse> {
    try {
      // Ajouter le channel si non specifie dans les blocks
      const payload = {
        ...message,
        channel: this.channel,
      }

      const response = await fetch(this.webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const error = await response.text()
        return { success: false, error: error || `HTTP ${response.status}` }
      }

      return { success: true }
    } catch (error: unknown) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erreur inconnue',
      }
    }
  }

  /**
   * Notification: nouveau lead cree
   */
  async postLeadCreated(lead: Lead): Promise<ApiResponse> {
    const blocks: SlackBlock[] = [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: 'Nouveau Lead',
        },
      },
      {
        type: 'section',
        fields: [
          {
            type: 'mrkdwn',
            text: `*Nom:*\n${lead.prenom} ${lead.nom}`,
          },
          {
            type: 'mrkdwn',
            text: `*Entreprise:*\n${lead.entreprise || 'Non renseigne'}`,
          },
        ],
      },
    ]

    if (lead.email || lead.telephone) {
      blocks.push({
        type: 'section',
        fields: [
          ...(lead.email
            ? [
                {
                  type: 'mrkdwn' as const,
                  text: `*Email:*\n${lead.email}`,
                },
              ]
            : []),
          ...(lead.telephone
            ? [
                {
                  type: 'mrkdwn' as const,
                  text: `*Telephone:*\n${lead.telephone}`,
                },
              ]
            : []),
        ],
      })
    }

    if (lead.source) {
      blocks.push({
        type: 'context',
        elements: [
          {
            type: 'mrkdwn',
            text: `Source: ${lead.source}`,
          },
        ],
      })
    }

    return this.sendMessage({
      text: `Nouveau lead: ${lead.prenom} ${lead.nom}`,
      blocks,
    })
  }

  /**
   * Notification: deal gagne
   */
  async postDealWon(deal: Deal): Promise<ApiResponse> {
    const blocks: SlackBlock[] = [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: 'Deal Gagne',
        },
      },
      {
        type: 'section',
        fields: [
          {
            type: 'mrkdwn',
            text: `*Deal:*\n${deal.nom}`,
          },
          {
            type: 'mrkdwn',
            text: `*Montant:*\n${deal.montant.toLocaleString('fr-FR')} ${deal.devise}`,
          },
        ],
      },
    ]

    if (deal.lead) {
      blocks.push({
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*Contact:* ${deal.lead.prenom} ${deal.lead.nom}${
            deal.lead.entreprise ? ` (${deal.lead.entreprise})` : ''
          }`,
        },
      })
    }

    return this.sendMessage({
      text: `Deal gagne: ${deal.nom} - ${deal.montant} ${deal.devise}`,
      blocks,
    })
  }

  /**
   * Notification: deal perdu
   */
  async postDealLost(deal: Deal): Promise<ApiResponse> {
    const blocks: SlackBlock[] = [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: 'Deal Perdu',
        },
      },
      {
        type: 'section',
        fields: [
          {
            type: 'mrkdwn',
            text: `*Deal:*\n${deal.nom}`,
          },
          {
            type: 'mrkdwn',
            text: `*Montant:*\n${deal.montant.toLocaleString('fr-FR')} ${deal.devise}`,
          },
        ],
      },
    ]

    return this.sendMessage({
      text: `Deal perdu: ${deal.nom}`,
      blocks,
    })
  }

  /**
   * Tester la connexion
   */
  async testConnection(): Promise<ApiResponse> {
    return this.sendMessage({
      text: 'Test de connexion ProspectHub - Slack',
      blocks: [
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: 'Connexion etablie avec succes!',
          },
        },
      ],
    })
  }
}

/**
 * Factory pour creer un client Slack
 */
export function createSlackClient(
  config?: Partial<SlackConfig>
): SlackClient {
  const webhookUrl = config?.webhookUrl || process.env.SLACK_WEBHOOK_URL
  const channel = config?.channel || process.env.SLACK_CHANNEL || '#general'

  if (!webhookUrl) {
    throw new Error('SLACK_WEBHOOK_URL non configure')
  }

  return new SlackClient({ webhookUrl, channel, enabled: true })
}
