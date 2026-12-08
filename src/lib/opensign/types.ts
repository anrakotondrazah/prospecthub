/**
 * OpenSign API Types
 * Documentation: https://docs.opensignlabs.com
 */

export type SignatureStatus =
  | 'draft'
  | 'pending'
  | 'viewed'
  | 'partially_signed'
  | 'completed'
  | 'declined'
  | 'expired'
  | 'cancelled'

export type WebhookEvent =
  | 'created'
  | 'viewed'
  | 'signed'
  | 'completed'
  | 'declined'

export interface Signer {
  id: string
  name: string
  email: string
  role?: string
  order?: number
  status?: 'pending' | 'signed' | 'declined'
  signedAt?: string
}

export interface WebhookPayload {
  event: WebhookEvent
  objectId: string
  name: string
  createdAt: string
  signers?: Signer[]
  file?: string
}

export interface CreateDocumentParams {
  name: string
  file: File | Buffer | string
  signers: Omit<Signer, 'id' | 'status' | 'signedAt'>[]
  message?: string
  expiresAt?: string
  redirectUrl?: string
}

export interface Document {
  id: string
  name: string
  status: SignatureStatus
  fileUrl: string
  signers: Signer[]
  createdAt: string
  expiresAt?: string
}

export interface SignatureRequest {
  id: string
  documentId: string
  status: SignatureStatus
  signers: Signer[]
  signedDocumentUrl?: string
  createdAt: string
  completedAt?: string
}

export interface OpenSignConfig {
  apiKey: string
  baseUrl: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}
