/**
 * Definitions des declencheurs d'automatisation
 * Sprint 8 - ProspectHub CRM
 */

import {
  UserPlus,
  Edit,
  Handshake,
  ArrowRightLeft,
  Clock,
  FileText,
  CheckSquare,
  type LucideIcon,
} from 'lucide-react'
import type { TriggerType } from './types'

// Definition complete d'un declencheur
export interface TriggerDefinition {
  /** Type technique du declencheur */
  type: TriggerType
  /** Label affiche a l'utilisateur */
  label: string
  /** Description du declencheur */
  description: string
  /** Icone Lucide */
  icon: LucideIcon
  /** Type d'entite concerne */
  entityType: 'lead' | 'deal' | 'form' | 'task'
  /** Champs disponibles pour les conditions */
  availableFields: string[]
  /** Champs configurables dans l'editor (optionnels, affiches selon contexte) */
  configFields?: string[]
  /** Champs strictement requis pour validation (doivent etre remplis) */
  requiredConfig?: string[]
}

// Definitions de tous les declencheurs disponibles
export const TRIGGER_DEFINITIONS: Record<TriggerType, TriggerDefinition> = {
  lead_created: {
    type: 'lead_created',
    label: 'Nouveau lead',
    description: 'Se declenche quand un lead est cree',
    icon: UserPlus,
    entityType: 'lead',
    availableFields: [
      'first_name',
      'last_name',
      'email',
      'phone',
      'company_name',
      'company_siret',
      'source',
      'status',
      'score',
      'is_hot',
      'estimated_value',
      'tags',
    ],
  },

  lead_updated: {
    type: 'lead_updated',
    label: 'Lead modifie',
    description: 'Se declenche quand un lead est mis a jour',
    icon: Edit,
    entityType: 'lead',
    availableFields: [
      'first_name',
      'last_name',
      'email',
      'phone',
      'company_name',
      'company_siret',
      'source',
      'status',
      'score',
      'is_hot',
      'estimated_value',
      'owner_id',
      'tags',
    ],
    // field_changed est optionnel: si absent, declenche sur tout changement
    configFields: ['field_changed'],
  },

  deal_created: {
    type: 'deal_created',
    label: 'Nouveau deal',
    description: 'Se declenche quand un deal est cree',
    icon: Handshake,
    entityType: 'deal',
    availableFields: [
      'name',
      'value',
      'currency',
      'probability',
      'priority',
      'deal_type',
      'source',
      'stage_id',
      'owner_id',
      'company_id',
      'lead_id',
      'expected_close_date',
      'tags',
    ],
  },

  deal_stage_changed: {
    type: 'deal_stage_changed',
    label: 'Changement etape deal',
    description: 'Se declenche quand un deal change d\'etape pipeline',
    icon: ArrowRightLeft,
    entityType: 'deal',
    availableFields: [
      'name',
      'value',
      'currency',
      'probability',
      'priority',
      'deal_type',
      'source',
      'stage_id',
      'owner_id',
      'company_id',
      'lead_id',
      'expected_close_date',
      'tags',
    ],
    // from_stage_id et to_stage_id sont optionnels: si absents, declenche sur tout changement d'etape
    configFields: ['from_stage_id', 'to_stage_id'],
  },

  deal_stale: {
    type: 'deal_stale',
    label: 'Deal inactif',
    description: 'Se declenche quand un deal n\'a pas ete modifie depuis X jours',
    icon: Clock,
    entityType: 'deal',
    availableFields: [
      'name',
      'value',
      'currency',
      'probability',
      'priority',
      'deal_type',
      'source',
      'stage_id',
      'owner_id',
      'company_id',
      'lead_id',
      'expected_close_date',
      'tags',
    ],
    requiredConfig: ['stale_days'],
  },

  form_submitted: {
    type: 'form_submitted',
    label: 'Formulaire soumis',
    description: 'Se declenche quand un formulaire est soumis',
    icon: FileText,
    entityType: 'form',
    availableFields: [
      'form_id',
      'form_name',
      'submission_data',
      'source_url',
      'lead_id',
    ],
    requiredConfig: ['form_id'],
  },

  task_completed: {
    type: 'task_completed',
    label: 'Tache terminee',
    description: 'Se declenche quand une tache est marquee comme terminee',
    icon: CheckSquare,
    entityType: 'task',
    availableFields: [
      'title',
      'task_type',
      'priority',
      'assigned_to',
      'associated_lead_id',
      'associated_company_id',
      'associated_deal_id',
    ],
  },
}

/**
 * Recupere la definition d'un declencheur par son type
 */
export function getTriggerDefinition(type: TriggerType): TriggerDefinition {
  return TRIGGER_DEFINITIONS[type]
}

/**
 * Recupere la liste des declencheurs disponibles
 */
export function getAvailableTriggers(): TriggerDefinition[] {
  return Object.values(TRIGGER_DEFINITIONS)
}

/**
 * Recupere les declencheurs par type d'entite
 */
export function getTriggersByEntityType(
  entityType: TriggerDefinition['entityType']
): TriggerDefinition[] {
  return Object.values(TRIGGER_DEFINITIONS).filter(
    (trigger) => trigger.entityType === entityType
  )
}

/**
 * Verifie si un declencheur necessite une configuration
 * Retourne true si configFields OU requiredConfig sont definis
 */
export function triggerRequiresConfig(type: TriggerType): boolean {
  const definition = TRIGGER_DEFINITIONS[type]
  const hasConfigFields = Boolean(definition.configFields && definition.configFields.length > 0)
  const hasRequiredConfig = Boolean(definition.requiredConfig && definition.requiredConfig.length > 0)
  return hasConfigFields || hasRequiredConfig
}
