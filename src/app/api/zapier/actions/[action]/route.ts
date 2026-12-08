import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import type {
  ZapierConfig,
  ZapierAction,
  CreateLeadAction,
  UpdateLeadAction,
  CreateDealAction,
} from '@/lib/zapier'
import crypto from 'crypto'

/**
 * Zapier Actions
 * Zapier appelle ces endpoints pour creer/modifier des donnees
 *
 * Appele par: Zapier lors de l'execution d'une action dans un Zap
 * Schema: Ecrit dans leads/deals selon l'action
 * Instruction utilisateur: "/api/zapier/actions/[action]/route.ts - Actions Zapier"
 *
 * SECURITE: Filtre par organization_id pour isolation multi-tenant
 */

const VALID_ACTIONS: ZapierAction[] = ['create_lead', 'update_lead', 'create_deal']

interface ValidationResult {
  userId: string
  organizationId: number
}

async function validateApiKey(request: NextRequest): Promise<ValidationResult | null> {
  const apiKey = request.headers.get('x-api-key')
  if (!apiKey) return null

  const supabase = await createClient()

  // Chercher TOUTES les integrations Zapier enabled
  const { data: integrations } = await supabase
    .from('integrations')
    .select('user_id, config, enabled')
    .eq('type', 'zapier')
    .eq('enabled', true)

  if (!integrations || integrations.length === 0) return null

  // Trouver l'integration qui match l'API key avec timingSafeEqual
  const integration = integrations.find((i) => {
    const cfg = i.config as ZapierConfig
    if (!cfg.apiKey || cfg.apiKey.length !== apiKey.length) return false

    return crypto.timingSafeEqual(Buffer.from(cfg.apiKey), Buffer.from(apiKey))
  })

  if (!integration) return null

  // Recuperer organization_id du user
  const { data: profile } = await supabase
    .from('profiles')
    .select('organization_id')
    .eq('id', integration.user_id)
    .single()

  if (!profile?.organization_id) return null

  return {
    userId: integration.user_id,
    organizationId: profile.organization_id,
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ action: string }> }
) {
  try {
    const { action } = await params

    if (!VALID_ACTIONS.includes(action as ZapierAction)) {
      return NextResponse.json(
        { success: false, message: 'Action invalide' },
        { status: 404 }
      )
    }

    const validation = await validateApiKey(request)
    if (!validation) {
      return NextResponse.json(
        { success: false, message: 'Non autorise' },
        { status: 401 }
      )
    }

    const { userId, organizationId } = validation
    const body = await request.json()
    const supabase = await createClient()

    let result: unknown = null

    switch (action) {
      case 'create_lead': {
        const payload = body as CreateLeadAction

        // Validation
        if (!payload.nom || !payload.prenom) {
          return NextResponse.json(
            { success: false, message: 'Nom et prenom requis' },
            { status: 400 }
          )
        }

        const { data: lead, error } = await supabase
          .from('leads')
          .insert({
            organization_id: organizationId,
            owner_id: userId,
            first_name: payload.prenom,
            last_name: payload.nom,
            company_name: payload.entreprise,
            email: payload.email,
            phone: payload.telephone,
            source: payload.source || 'zapier',
          })
          .select()
          .single()

        if (error) throw error
        result = lead
        break
      }

      case 'update_lead': {
        const payload = body as UpdateLeadAction

        if (!payload.id) {
          return NextResponse.json(
            { success: false, message: 'ID requis' },
            { status: 400 }
          )
        }

        const updateData: Record<string, unknown> = {}
        if (payload.prenom !== undefined) updateData.first_name = payload.prenom
        if (payload.nom !== undefined) updateData.last_name = payload.nom
        if (payload.entreprise !== undefined) updateData.company_name = payload.entreprise
        if (payload.email !== undefined) updateData.email = payload.email
        if (payload.telephone !== undefined) updateData.phone = payload.telephone
        if (payload.source !== undefined) updateData.source = payload.source

        const { data: lead, error } = await supabase
          .from('leads')
          .update(updateData)
          .eq('id', payload.id)
          .eq('organization_id', organizationId)
          .select()
          .single()

        if (error) throw error
        result = lead
        break
      }

      case 'create_deal': {
        const payload = body as CreateDealAction

        if (!payload.nom || !payload.montant) {
          return NextResponse.json(
            { success: false, message: 'Nom et montant requis' },
            { status: 400 }
          )
        }

        // Trouver le premier stage du pipeline de l'organisation
        const { data: firstStage } = await supabase
          .from('pipeline_stages')
          .select('id')
          .eq('organization_id', organizationId)
          .eq('is_active', true)
          .order('display_order', { ascending: true })
          .limit(1)
          .single()

        if (!firstStage) {
          return NextResponse.json(
            { success: false, message: 'Aucun pipeline configure' },
            { status: 500 }
          )
        }

        // SECURITE: Verifier que lead_id appartient a l'organisation
        if (payload.lead_id) {
          const { data: leadExists, error: leadCheckError } = await supabase
            .from('leads')
            .select('id')
            .eq('id', payload.lead_id)
            .eq('organization_id', organizationId)
            .single()

          if (leadCheckError || !leadExists) {
            return NextResponse.json(
              { success: false, message: 'Lead non trouve ou acces refuse' },
              { status: 403 }
            )
          }
        }

        const { data: deal, error } = await supabase
          .from('deals')
          .insert({
            organization_id: organizationId,
            owner_id: userId,
            name: payload.nom,
            value: payload.montant,
            currency: payload.devise || 'EUR',
            probability: payload.probabilite,
            stage_id: firstStage.id,
            lead_id: payload.lead_id,
          })
          .select()
          .single()

        if (error) throw error
        result = deal
        break
      }
    }

    return NextResponse.json({
      success: true,
      data: result,
    })
  } catch (error: unknown) {
    console.error('[Zapier Action] Erreur:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erreur interne',
      },
      { status: 500 }
    )
  }
}
