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
    let webhookUrl = body.webhookUrl || ''
    const config: SlackConfig = {
      webhookUrl,
      channel: body.channel || '#general',
      enabled: body.enabled || false,
    }

    // Verifier si l'integration existe AVANT validation
    const { data: existing } = await supabase
      .from('integrations')
      .select('id, config')
      .eq('user_id', user.id)
      .eq('type', 'slack')
      .single()

    // Detecter si l'URL est masquee
    const isMasked = webhookUrl.startsWith('•') || webhookUrl.includes('•••')
    
    // Si masquee et existante, recuperer l'URL reelle
    if (isMasked && existing) {
      const oldConfig = existing.config as SlackConfig
      webhookUrl = oldConfig.webhookUrl
      config.webhookUrl = webhookUrl
    }

    // Validation seulement si URL non masquee et fournie
    if (!isMasked && webhookUrl && !webhookUrl.startsWith('https://hooks.slack.com/services/')) {
      return NextResponse.json(
        { success: false, message: 'Webhook URL invalide' },
        { status: 400 }
      )
    }

    const finalConfig = config

    if (existing) {
      // Mettre a jour avec verification d'erreur
      const { error } = await supabase
        .from('integrations')
        .update({
          config: finalConfig,
          enabled: config.enabled,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existing.id)

      if (error) {
        console.error('[Slack Config POST] Erreur update:', error)
        return NextResponse.json(
          { success: false, message: 'Erreur lors de la mise a jour' },
          { status: 500 }
        )
      }
    } else {
      // Creer avec verification d'erreur
      const { error } = await supabase.from('integrations').insert({
        user_id: user.id,
        type: 'slack',
        config: finalConfig,
        enabled: config.enabled,
      })

      if (error) {
        console.error('[Slack Config POST] Erreur insert:', error)
        return NextResponse.json(
          { success: false, message: 'Erreur lors de la creation' },
          { status: 500 }
        )
      }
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
