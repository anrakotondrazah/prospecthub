/**
 * OpenSign API Client
 * Signature electronique open-source
 */

import { z } from 'zod'
import type {
  OpenSignConfig,
  CreateDocumentParams,
  Document,
  SignatureRequest,
  SignatureStatus,
  ApiResponse,
  Signer,
} from './types'

export * from './types'

/**
 * Schema de validation pour la configuration OpenSign
 * P0-8: Validation startup avec min lengths et domain whitelist
 * P1-1: SSRF protection via baseUrl validation
 * P1: localhost/127.0.0.1 interdit en production
 * P1: baseUrl force HTTPS en production
 */
const OpenSignConfigSchema = z.object({
  apiKey: z.string().min(32, 'API key doit contenir au moins 32 caracteres'),
  baseUrl: z.string().url('Base URL doit etre une URL valide')
    .refine(
      (url) => url.startsWith('https://') || url.includes('localhost'),
      'HTTPS requis en production'
    )
    .refine(
      (url) => {
        try {
          const parsed = new URL(url)
          // Whitelist de domaines autorises selon NODE_ENV
          const allowedDomains = process.env.NODE_ENV === 'production'
            ? ['app.opensignlabs.com', 'opensignlabs.com']
            : ['app.opensignlabs.com', 'opensignlabs.com', 'localhost', '127.0.0.1']
          // Accepter les sous-domaines opensignlabs.com et localhost
          return allowedDomains.some(domain =>
            parsed.hostname === domain ||
            parsed.hostname.endsWith(`.${domain}`)
          )
        } catch {
          return false
        }
      },
      'Base URL doit etre un domaine OpenSign autorise (opensignlabs.com ou localhost en dev)'
    ),
})

export class OpenSignClient {
  private apiKey: string
  private baseUrl: string

  constructor(config: OpenSignConfig) {
    // P0-8 + P1-1: Validation startup avec SSRF protection
    const validated = OpenSignConfigSchema.parse(config)
    this.apiKey = validated.apiKey
    this.baseUrl = validated.baseUrl.replace(/\/$/, '')
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      // P1-15: Content-Type conditionnel (ne pas ajouter si FormData)
      const headers: Record<string, string> = {
        'Authorization': `Bearer ${this.apiKey}`,
      }

      // Merger les headers existants
      if (options.headers) {
        const existingHeaders = options.headers as Record<string, string>
        Object.assign(headers, existingHeaders)
      }

      // Ajouter Content-Type seulement si ce n'est pas FormData
      if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json'
      }

      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers,
      })

      if (!response.ok) {
        const error = await response.text()
        return { success: false, error: error || `HTTP ${response.status}` }
      }

      const data = await response.json()
      return { success: true, data }
    } catch (error: unknown) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erreur inconnue'
      }
    }
  }

  /**
   * Creer un document a signer
   */
  async createDocument(params: CreateDocumentParams): Promise<ApiResponse<Document>> {
    const formData = new FormData()
    formData.append('name', params.name)
    formData.append('signers', JSON.stringify(params.signers))

    if (params.message) {
      formData.append('message', params.message)
    }
    if (params.expiresAt) {
      formData.append('expiresAt', params.expiresAt)
    }
    if (params.redirectUrl) {
      formData.append('redirectUrl', params.redirectUrl)
    }

    // P0-6: Gestion universelle Node.js/Browser
    if (params.file instanceof File) {
      formData.append('file', params.file)
    } else if (typeof Buffer !== 'undefined' && Buffer.isBuffer(params.file)) {
      // Node.js environment - convertir Buffer en ArrayBuffer standard
      const arrayBuffer = params.file.buffer.slice(
        params.file.byteOffset,
        params.file.byteOffset + params.file.byteLength
      ) as ArrayBuffer
      formData.append('file', new Blob([arrayBuffer]), 'document.pdf')
    } else if (params.file instanceof Uint8Array) {
      // Browser environment - Uint8Array -> ArrayBuffer standard
      const arrayBuffer = params.file.buffer.slice(
        params.file.byteOffset,
        params.file.byteOffset + params.file.byteLength
      ) as ArrayBuffer
      formData.append('file', new Blob([arrayBuffer]), 'document.pdf')
    } else if (ArrayBuffer.isView(params.file)) {
      // Browser environment - TypedArray -> ArrayBuffer standard
      const arrayBuffer = params.file.buffer.slice(
        params.file.byteOffset,
        params.file.byteOffset + params.file.byteLength
      ) as ArrayBuffer
      formData.append('file', new Blob([arrayBuffer]), 'document.pdf')
    } else if (typeof params.file === 'string') {
      // P1: Validation fileUrl SSRF
      try {
        const fileUrl = new URL(params.file)
        if (!fileUrl.protocol.startsWith('https')) {
          throw new Error('fileUrl doit utiliser HTTPS')
        }
      } catch (error) {
        if (error instanceof TypeError) {
          throw new Error('fileUrl invalide')
        }
        throw error
      }
      formData.append('fileUrl', params.file)
    } else {
      throw new Error('Format fichier non supporte: attendu File, Buffer, Uint8Array ou URL string')
    }

    // P0-7: Headers dupliques supprimes (deja dans request())
    return this.request<Document>('/api/v1/documents', {
      method: 'POST',
      body: formData,
    })
  }

  /**
   * Envoyer un document en signature
   */
  async sendForSignature(
    documentId: string,
    options?: { message?: string }
  ): Promise<ApiResponse<SignatureRequest>> {
    return this.request<SignatureRequest>(`/api/v1/documents/${documentId}/send`, {
      method: 'POST',
      body: JSON.stringify(options || {}),
    })
  }

  /**
   * Obtenir le statut d'une demande de signature
   */
  async getSignatureStatus(requestId: string): Promise<ApiResponse<SignatureRequest>> {
    return this.request<SignatureRequest>(`/api/v1/signature-requests/${requestId}`)
  }

  /**
   * Lister les documents
   */
  async listDocuments(params?: {
    status?: SignatureStatus
    limit?: number
    offset?: number
  }): Promise<ApiResponse<Document[]>> {
    const searchParams = new URLSearchParams()
    if (params?.status) searchParams.set('status', params.status)
    if (params?.limit) searchParams.set('limit', params.limit.toString())
    if (params?.offset) searchParams.set('offset', params.offset.toString())

    const query = searchParams.toString()
    return this.request<Document[]>(`/api/v1/documents${query ? `?${query}` : ''}`)
  }

  /**
   * Obtenir un document
   */
  async getDocument(documentId: string): Promise<ApiResponse<Document>> {
    return this.request<Document>(`/api/v1/documents/${documentId}`)
  }

  /**
   * Telecharger le document signe
   */
  async downloadSignedDocument(requestId: string): Promise<ApiResponse<Blob>> {
    try {
      const response = await fetch(
        `${this.baseUrl}/api/v1/signature-requests/${requestId}/download`,
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
          },
        }
      )

      if (!response.ok) {
        return { success: false, error: `HTTP ${response.status}` }
      }

      const blob = await response.blob()
      return { success: true, data: blob }
    } catch (error: unknown) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erreur inconnue'
      }
    }
  }

  /**
   * Annuler une demande de signature
   */
  async cancelSignatureRequest(requestId: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/api/v1/signature-requests/${requestId}/cancel`, {
      method: 'POST',
    })
  }

  /**
   * Envoyer un rappel aux signataires
   */
  async sendReminder(
    requestId: string,
    signerIds?: string[]
  ): Promise<ApiResponse<void>> {
    return this.request<void>(`/api/v1/signature-requests/${requestId}/remind`, {
      method: 'POST',
      body: JSON.stringify({ signerIds }),
    })
  }

  /**
   * Tester la connexion
   */
  async testConnection(): Promise<ApiResponse<{ valid: boolean }>> {
    return this.request<{ valid: boolean }>('/api/v1/auth/test')
  }
}

/**
 * Factory pour creer un client OpenSign
 */
export function createOpenSignClient(config?: Partial<OpenSignConfig>): OpenSignClient {
  const apiKey = config?.apiKey || process.env.OPENSIGN_API_KEY
  const baseUrl = config?.baseUrl || process.env.OPENSIGN_BASE_URL || 'https://app.opensignlabs.com'

  if (!apiKey) {
    throw new Error('OPENSIGN_API_KEY non configure')
  }

  return new OpenSignClient({ apiKey, baseUrl })
}
