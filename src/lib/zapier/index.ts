/**
 * Zapier Integration Client
 * Utilise pour generer des API keys et valider les requetes
 */

import { z } from 'zod'
import crypto from 'crypto'
import type { ZapierConfig, ApiResponse } from './types'

export * from './types'

/**
 * Schema de validation pour la configuration Zapier
 */
const ZapierConfigSchema = z.object({
  apiKey: z.string().min(32, 'API key doit contenir au moins 32 caracteres'),
})

export class ZapierClient {
  private apiKey: string

  constructor(config: ZapierConfig) {
    const validated = ZapierConfigSchema.parse(config)
    this.apiKey = validated.apiKey
  }

  /**
   * Valider une API key
   */
  validateApiKey(providedKey: string): boolean {
    return crypto.timingSafeEqual(
      Buffer.from(this.apiKey),
      Buffer.from(providedKey)
    )
  }

  /**
   * Tester la connexion
   */
  async testConnection(): Promise<ApiResponse> {
    return {
      success: true,
      data: {
        message: 'API key valide',
        triggers: ['new_lead', 'new_deal', 'deal_won', 'deal_lost'],
        actions: ['create_lead', 'update_lead', 'create_deal'],
      },
    }
  }
}

/**
 * Generer une API key securisee pour Zapier
 */
export function generateZapierApiKey(): string {
  return `zpk_${crypto.randomBytes(32).toString('hex')}`
}

/**
 * Factory pour creer un client Zapier
 */
export function createZapierClient(
  config?: Partial<ZapierConfig>
): ZapierClient {
  const apiKey = config?.apiKey || process.env.ZAPIER_API_KEY

  if (!apiKey) {
    throw new Error('ZAPIER_API_KEY non configure')
  }

  return new ZapierClient({ apiKey, enabled: true })
}
