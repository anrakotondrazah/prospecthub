import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import type { SlackConfig } from '@/lib/slack'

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
      .eq('type', 'slack')
      .single()

    if (!integration) {
      return NextResponse.json({
        success: true,
        config: {
          webhookUrl: '',
          channel: '#general',
          enabled: false,
        },
        hasWebhookUrl: false,
      })
    }

    const config = integration.config as SlackConfig
    const hasWebhookUrl = !!config.webhookUrl

    // Masquer le webhook URL dans la reponse
    return NextResponse.json({
      success: true,
      config: {
        webhookUrl: hasWebhookUrl ? '••••••••••••••••••••••••••••••••' : '',
        channel: config.channel,
        enabled: integration.enabled,
      },
      hasWebhookUrl,
    })
  } catch (error: unknown) {
    console.error('[Slack Config GET] Erreur:', error)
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
    const config: SlackConfig = {
      webhookUrl: body.webhookUrl || '',
      channel: body.channel || '#general',
      enabled: body.enabled || false,
    }

    // Validation basique
    if (config.webhookUrl && !config.webhookUrl.startsWith('https://hooks.slack.com/services/')) {
      return NextResponse.json(
        { success: false, message: 'Webhook URL invalide' },
        { status: 400 }
      )
    }

    // Verifier si l'integration existe
    const { data: existing } = await supabase
      .from('integrations')
      .select('id, config')
      .eq('user_id', user.id)
      .eq('type', 'slack')
      .single()

    let finalConfig = config

    // Si le webhook URL est masque, garder l'ancien
    if (config.webhookUrl === '••••••••••••••••••••••••••••••••' && existing) {
      const oldConfig = existing.config as SlackConfig
      finalConfig = {
        ...config,
        webhookUrl: oldConfig.webhookUrl,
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
        type: 'slack',
        config: finalConfig,
        enabled: config.enabled,
      })
    }

    const hasWebhookUrl = !!finalConfig.webhookUrl

    return NextResponse.json({
      success: true,
      config: {
        webhookUrl: hasWebhookUrl ? '••••••••••••••••••••••••••••••••' : '',
        channel: finalConfig.channel,
        enabled: config.enabled,
      },
      hasWebhookUrl,
    })
  } catch (error: unknown) {
    console.error('[Slack Config POST] Erreur:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur interne' },
      { status: 500 }
    )
  }
}
