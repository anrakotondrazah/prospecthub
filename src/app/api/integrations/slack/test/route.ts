import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { SlackClient } from '@/lib/slack'
import type { SlackConfig } from '@/lib/slack'

export async function POST() {
  try {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
    }

    // Recuperer la configuration
    const { data: integration } = await supabase
      .from('integrations')
      .select('config')
      .eq('user_id', user.id)
      .eq('type', 'slack')
      .single()

    if (!integration) {
      return NextResponse.json(
        { success: false, message: 'Integration non configuree' },
        { status: 400 }
      )
    }

    const config = integration.config as SlackConfig

    if (!config.webhookUrl) {
      return NextResponse.json(
        { success: false, message: 'Webhook URL non configure' },
        { status: 400 }
      )
    }

    // Creer le client et tester
    const client = new SlackClient(config)
    const result = await client.testConnection()

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: result.error || 'Erreur de connexion' },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Message de test envoye avec succes',
    })
  } catch (error: unknown) {
    console.error('[Slack Test] Erreur:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Erreur interne',
      },
      { status: 500 }
    )
  }
}
