import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import type { ZapierConfig } from '@/lib/zapier'
import crypto from 'crypto'

/**
 * Authentification Zapier
 * Verifie l'API key fournie dans les headers
 *
 * Appele par: Zapier lors de la configuration des Zaps et avant chaque trigger/action
 * Schema: Lit integrations.config (ZapierConfig) pour valider l'API key
 * Instruction utilisateur: "src/app/api/zapier/auth/route.ts - Authentification API key"
 *
 * SECURITE: Utilise timingSafeEqual pour eviter les timing attacks
 */
export async function POST(request: NextRequest) {
  try {
    const apiKey = request.headers.get('x-api-key')

    if (!apiKey) {
      return NextResponse.json(
        { success: false, message: 'API key manquante' },
        { status: 401 }
      )
    }

    const supabase = await createClient()

    // Chercher TOUTES les integrations Zapier enabled
    const { data: integrations } = await supabase
      .from('integrations')
      .select('user_id, config, enabled')
      .eq('type', 'zapier')
      .eq('enabled', true)

    if (!integrations || integrations.length === 0) {
      return NextResponse.json(
        { success: false, message: 'API key invalide' },
        { status: 401 }
      )
    }

    // Trouver l'integration qui match l'API key avec timingSafeEqual
    const integration = integrations.find((i) => {
      const cfg = i.config as ZapierConfig
      if (!cfg.apiKey || cfg.apiKey.length !== apiKey.length) return false

      return crypto.timingSafeEqual(Buffer.from(cfg.apiKey), Buffer.from(apiKey))
    })

    if (!integration) {
      return NextResponse.json(
        { success: false, message: 'API key invalide' },
        { status: 401 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Authentifie',
      user_id: integration.user_id,
    })
  } catch (error: unknown) {
    console.error('[Zapier Auth] Erreur:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur interne' },
      { status: 500 }
    )
  }
}
