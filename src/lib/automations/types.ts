/**
 * Types principaux pour le module Automations
 * Sprint 8 - ProspectHub CRM
 */

// Types de declencheurs disponibles
export type TriggerType =
  | 'lead_created'
  | 'lead_updated'
  | 'deal_created'
  | 'deal_stage_changed'
  | 'deal_stale'
  | 'form_submitted'
  | 'task_completed'

// Types d'actions executables
export type ActionType =
  | 'send_email'
  | 'create_task'
  | 'update_lead'
  | 'update_deal'
  | 'add_to_sequence'
  | 'send_notification'
  | 'send_for_signature'
  | 'wait'

// Operateurs de comparaison pour les conditions
export type ConditionOperator =
  | 'equals'
  | 'not_equals'
  | 'contains'
  | 'not_contains'
  | 'starts_with'
  | 'ends_with'
  | 'gt'
  | 'gte'
  | 'lt'
  | 'lte'
  | 'is_empty'
  | 'is_not_empty'

// Statut du workflow d'automatisation
export type AutomationStatus = 'draft' | 'active' | 'paused' | 'archived'

// Operateur logique pour combiner les conditions
export type LogicOperator = 'AND' | 'OR'

// Statistiques d'execution d'une automatisation
export interface AutomationStats {
  triggered: number
  completed: number
  failed: number
}

// Configuration specifique au declencheur
export interface TriggerConfig {
  /** ID de l'etape source (pour deal_stage_changed) */
  from_stage_id?: number
  /** ID de l'etape cible (pour deal_stage_changed) */
  to_stage_id?: number
  /** Nombre de jours d'inactivite (pour deal_stale) */
  stale_days?: number
  /** ID du formulaire (pour form_submitted) */
  form_id?: number
  /** Champ modifie (pour lead_updated) */
  field_changed?: string
}

// Donnees d'une condition
export interface ConditionData {
  /** ID de la condition (optionnel pour creation) */
  id?: number
  /** Groupe de conditions (pour grouper avec AND/OR) */
  condition_group: number
  /** Type de champ (lead_field, deal_field, form_field, custom_field) */
  field_type?: 'lead_field' | 'deal_field' | 'form_field' | 'custom_field'
  /** Nom du champ (ex: status, email, company) */
  field_name: string
  /** Chemin du champ a evaluer (ex: lead.status) */
  field_path?: string
  /** Operateur de comparaison */
  operator: ConditionOperator
  /** Valeur a comparer */
  value: unknown
  /** Operateur logique avec la condition suivante */
  logic_operator: LogicOperator
  /** Ordre d'affichage dans le groupe */
  display_order: number
}

// Configuration specifique a chaque type d'action
export interface ActionConfig {
  // Email
  /** ID du template email */
  template_id?: number
  /** Sujet de l'email (override) */
  subject?: string
  /** Corps de l'email (override) */
  body?: string

  // Tache
  /** Titre de la tache */
  task_title?: string
  /** Description de la tache */
  task_description?: string
  /** Type de tache (call, email, meeting, etc.) */
  task_type?: string
  /** Priorite de la tache */
  task_priority?: string
  /** ID utilisateur assigne */
  assigned_to?: string
  /** Echeance en jours */
  due_days?: number

  // Mise a jour entite
  /** Champs a mettre a jour */
  field_updates?: Record<string, unknown>

  // Sequence
  /** ID de la sequence */
  sequence_id?: number

  // Notification
  /** Titre de la notification */
  notification_title?: string
  /** Message de la notification */
  notification_message?: string
  /** Notifier le proprietaire de l'entite */
  notify_owner?: boolean
  /** IDs des utilisateurs a notifier */
  notify_user_ids?: string[]

  // Delai
  /** Minutes d'attente */
  wait_minutes?: number
  /** Heures d'attente */
  wait_hours?: number
  /** Jours d'attente */
  wait_days?: number

  // Signature electronique
  /** ID du template de signature */
  signature_template_id?: string
  /** Champ email du signataire (lead_email, contact_email) */
  signer_field?: 'lead_email' | 'contact_email'
  /** Message accompagnant la demande de signature */
  signature_message?: string
  /** Jours avant expiration */
  signature_expires_days?: number
}

// Donnees d'une action
export interface ActionData {
  /** ID de l'action (optionnel pour creation) */
  id?: number
  /** Type d'action */
  action_type: ActionType
  /** Configuration de l'action */
  action_config: ActionConfig
  /** Delai avant execution (en minutes) */
  delay_minutes: number
  /** Ordre d'execution */
  display_order: number
  /** Action activee */
  is_enabled: boolean
}

// Donnees completes d'une automatisation
export interface AutomationData {
  id: number
  uuid: string
  organization_id: number
  created_by: string | null
  name: string
  description: string | null
  status: AutomationStatus
  trigger_type: TriggerType
  trigger_config: TriggerConfig
  settings: Record<string, unknown>
  stats: AutomationStats
  last_triggered_at: string | null
  created_at: string
  updated_at: string
  /** Conditions liees (optionnel, pour requetes avec jointures) */
  conditions?: ConditionData[]
  /** Actions liees (optionnel, pour requetes avec jointures) */
  actions?: ActionData[]
  /** Nombre de conditions (pour liste) */
  conditions_count?: number
  /** Nombre d'actions (pour liste) */
  actions_count?: number
}

// Statut d'execution d'un log
export type LogStatus = 'pending' | 'running' | 'completed' | 'failed' | 'skipped'

// Donnees d'un log d'execution
export interface AutomationLogData {
  id: number
  automation_id: number
  action_id: number | null
  triggered_by: string
  entity_type: string | null
  entity_id: number | null
  status: LogStatus
  started_at: string
  completed_at: string | null
  error_message: string | null
  input_data: Record<string, unknown>
  output_data: Record<string, unknown>
  metadata: Record<string, unknown>
}

// Types pour creation/update (sans champs auto-generes)
export type AutomationInsert = Omit<
  AutomationData,
  'id' | 'uuid' | 'created_at' | 'updated_at' | 'stats' | 'conditions' | 'actions' | 'conditions_count' | 'actions_count'
> & {
  stats?: AutomationStats
}

export type AutomationUpdate = Partial<AutomationInsert>

export type ConditionInsert = Omit<ConditionData, 'id'>

export type ConditionUpdate = Partial<ConditionInsert>

export type ActionInsert = Omit<ActionData, 'id'>

export type ActionUpdate = Partial<ActionInsert>

export type AutomationLogInsert = Omit<AutomationLogData, 'id' | 'started_at'> & {
  started_at?: string
}
