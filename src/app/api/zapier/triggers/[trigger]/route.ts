import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import type { ZapierConfig, ZapierTrigger } from '@/lib/zapier'
import crypto from 'crypto'

/**
 * Zapier Triggers (Polling)
 * Zapier appelle ces endpoints regulierement pour recuperer les nouveaux elements
 *
 * Appele par: Zapier (polling toutes les 1-15 minutes selon le plan)
 * Schema: Lit leads/deals depuis Supabase selon le trigger type
 * Instruction utilisateur: "/api/zapier/triggers/[trigger]/route.ts - Polling triggers"
 *
 * SECURITE: Filtre par organization_id pour isolation multi-tenant
 */

const VALID_TRIGGERS: ZapierTrigger[] = ['new_lead', 'new_deal', 'deal_won', 'deal_lost']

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

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ trigger: string }> }
) {
  try {
    const { trigger } = await params

    if (!VALID_TRIGGERS.includes(trigger as ZapierTrigger)) {
      return NextResponse.json(
        { success: false, message: 'Trigger invalide' },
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

    const { organizationId } = validation
    const supabase = await createClient()

    // Paramètres de pagination avec limite max anti-DoS (P0-2 FIX)
    const url = new URL(request.url)
    const MAX_LIMIT = 100
    const requestedLimit = parseInt(url.searchParams.get('limit') || '10')
    const limit = isNaN(requestedLimit) ? 10 : Math.min(Math.max(1, requestedLimit), MAX_LIMIT)
    const since = url.searchParams.get('since') // ISO date

    // Validation date ISO si fournie
    if (since) {
      const date = new Date(since)
      if (isNaN(date.getTime())) {
        return NextResponse.json(
          { success: false, message: 'Date since invalide (format ISO requis)' },
          { status: 400 }
        )
      }
    }

    let data: unknown[] = []

    switch (trigger) {
      case 'new_lead': {
        let query = supabase
          .from('leads')
          .select(
            'id, first_name, last_name, company_name, email, phone, source, created_at'
          )
          .eq('organization_id', organizationId)
          .order('created_at', { ascending: false })
          .limit(limit)

        if (since) {
          query = query.gt('created_at', since)
        }

        const { data: leads, error: leadsError } = await query
        if (leadsError) {
          return NextResponse.json(
            { success: false, message: 'Erreur lors de la recuperation des leads' },
            { status: 500 }
          )
        }
        data = leads || []
        break
      }

      // Note: Seules les affaires actives (non supprimees) declenchent des evenements.
      // Si une affaire est supprimee avant la lecture Zapier, l'evenement ne sera pas livre.
      // Ce comportement est intentionnel pour eviter de traiter des donnees obsoletes.
      case 'new_deal': {
        let query = supabase
          .from('deals')
          .select(
            'id, name, value, currency, probability, stage_id, lead_id, created_at'
          )
          .eq('organization_id', organizationId)
          .is('deleted_at', null)
          .order('created_at', { ascending: false })
          .limit(limit)

        if (since) {
          query = query.gt('created_at', since)
        }

        const { data: deals, error: dealsError } = await query
        if (dealsError) {
          return NextResponse.json(
            { success: false, message: 'Erreur lors de la recuperation des deals' },
            { status: 500 }
          )
        }
        data = deals || []
        break
      }

      case 'deal_won': {
        let query = supabase
          .from('deals')
          .select(
            'id, name, value, currency, probability, stage_id, lead_id, created_at, actual_close_date'
          )
          .eq('organization_id', organizationId)
          .eq('closed_won', true)
          .is('deleted_at', null)
          .order('actual_close_date', { ascending: false })
          .limit(limit)

        if (since) {
          query = query.gt('actual_close_date', since)
        }

        const { data: deals, error: dealsError } = await query
        if (dealsError) {
          return NextResponse.json(
            { success: false, message: 'Erreur lors de la recuperation des deals' },
            { status: 500 }
          )
        }
        data = deals || []
        break
      }

      case 'deal_lost': {
        let query = supabase
          .from('deals')
          .select(
            'id, name, value, currency, probability, stage_id, lead_id, created_at, actual_close_date'
          )
          .eq('organization_id', organizationId)
          .eq('closed_won', false)
          .is('deleted_at', null)
          .not('actual_close_date', 'is', null)
          .order('actual_close_date', { ascending: false })
          .limit(limit)

        if (since) {
          query = query.gt('actual_close_date', since)
        }

        const { data: deals, error: dealsError } = await query
        if (dealsError) {
          return NextResponse.json(
            { success: false, message: 'Erreur lors de la recuperation des deals' },
            { status: 500 }
          )
        }
        data = deals || []
        break
      }
    }

    return NextResponse.json({
      success: true,
      data,
      count: data.length,
    })
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, message: 'Erreur interne' },
      { status: 500 }
    )
  }
}
