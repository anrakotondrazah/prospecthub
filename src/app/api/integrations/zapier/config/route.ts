import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import type { ZapierConfig } from '@/lib/zapier'

export async function GET() {
  try {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
    }

    // Recuperer la configuration depuis la table integrations
    const { data: integration } = await supabase
      .from('integrations')
      .select('config, enabled')
      .eq('user_id', user.id)
      .eq('type', 'zapier')
      .single()

    if (!integration) {
      return NextResponse.json({
        success: true,
        config: {
          apiKey: '',
          enabled: false,
        },
        hasApiKey: false,
      })
    }

    const config = integration.config as ZapierConfig
    const hasApiKey = !!config.apiKey

    // Masquer l'API key dans la reponse
    return NextResponse.json({
      success: true,
      config: {
        apiKey: hasApiKey ? '••••••••••••••••••••••••••••••••' : '',
        enabled: integration.enabled,
      },
      hasApiKey,
    })
  } catch (error: unknown) {
    console.error('[Zapier Config GET] Erreur:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur interne' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const config: ZapierConfig = {
      apiKey: body.apiKey || '',
      enabled: body.enabled || false,
    }

    // Validation basique
    if (config.apiKey && !config.apiKey.startsWith('zpk_')) {
      return NextResponse.json(
        { success: false, message: 'API Key invalide' },
        { status: 400 }
      )
    }

    // Verifier si l'integration existe
    const { data: existing } = await supabase
      .from('integrations')
      .select('id, config')
      .eq('user_id', user.id)
      .eq('type', 'zapier')
      .single()

    let finalConfig = config

    // Si l'API key est masquee, garder l'ancienne
    if (config.apiKey === '••••••••••••••••••••••••••••••••' && existing) {
      const oldConfig = existing.config as ZapierConfig
      finalConfig = {
        ...config,
        apiKey: oldConfig.apiKey,
      }
    }

    if (existing) {
      // Mettre a jour
      await supabase
        .from('integrations')
        .update({
          config: finalConfig,
          enabled: config.enabled,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id)
    } else {
      // Creer
      await supabase.from('integrations').insert({
        user_id: user.id,
        type: 'zapier',
        config: finalConfig,
        enabled: config.enabled,
      })
    }

    const hasApiKey = !!finalConfig.apiKey

    return NextResponse.json({
      success: true,
      config: {
        apiKey: hasApiKey ? '••••••••••••••••••••••••••••••••' : '',
        enabled: config.enabled,
      },
      hasApiKey,
    })
  } catch (error: unknown) {
    console.error('[Zapier Config POST] Erreur:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur interne' },
      { status: 500 }
    )
  }
}
