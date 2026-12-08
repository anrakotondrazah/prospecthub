/**
 * Zapier Integration Types
 * Documentation: https://platform.zapier.com/
 */

export interface ZapierConfig {
  apiKey: string
  enabled: boolean
}

export type ZapierTrigger = 'new_lead' | 'new_deal' | 'deal_won' | 'deal_lost'

export type ZapierAction = 'create_lead' | 'update_lead' | 'create_deal'

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

// Payload types pour les triggers
export interface NewLeadTrigger {
  id: string
  nom: string
  prenom: string
  entreprise?: string
  email?: string
  telephone?: string
  source?: string
  created_at: string
}

export interface NewDealTrigger {
  id: string
  nom: string
  montant: number
  devise: string
  probabilite?: number
  etape?: string
  lead_id?: string
  created_at: string
}

export interface DealWonTrigger extends NewDealTrigger {
  closed_at: string
}

export interface DealLostTrigger extends NewDealTrigger {
  closed_at: string
  raison?: string
}

// Payload types pour les actions
export interface CreateLeadAction {
  nom: string
  prenom: string
  entreprise?: string
  email?: string
  telephone?: string
  source?: string
}

export interface UpdateLeadAction {
  id: string
  nom?: string
  prenom?: string
  entreprise?: string
  email?: string
  telephone?: string
  source?: string
}

export interface CreateDealAction {
  nom: string
  montant: number
  devise?: string
  probabilite?: number
  etape?: string
  lead_id?: string
}
