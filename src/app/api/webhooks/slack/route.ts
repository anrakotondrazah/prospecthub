import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'

const SLACK_SIGNING_SECRET = process.env.SLACK_SIGNING_SECRET

function verifySlackSignature(
  timestamp: string,
  body: string,
  signature: string
): boolean {
  if (!SLACK_SIGNING_SECRET) {
    console.error('SLACK_SIGNING_SECRET non configure')
    return false
  }

  const fiveMinutesAgo = Math.floor(Date.now() / 1000) - 60 * 5

  if (parseInt(timestamp) < fiveMinutesAgo) {
    return false
  }

  const signatureBaseString = `v0:${timestamp}:${body}`
  const mySignature =
    'v0=' +
    crypto
      .createHmac('sha256', SLACK_SIGNING_SECRET)
      .update(signatureBaseString)
      .digest('hex')

  const myBuffer = Buffer.from(mySignature)
  const sigBuffer = Buffer.from(signature)

  if (myBuffer.length !== sigBuffer.length) {
    return false
  }

  return crypto.timingSafeEqual(myBuffer, sigBuffer)
}

export async function POST(request: NextRequest) {
  try {
    const slackSignature = request.headers.get('x-slack-signature')
    const slackTimestamp = request.headers.get('x-slack-request-timestamp')

    if (!slackSignature || !slackTimestamp) {
      return NextResponse.json(
        { success: false, message: 'Signature manquante' },
        { status: 401 }
      )
    }

    const rawBody = await request.text()

    if (!verifySlackSignature(slackTimestamp, rawBody, slackSignature)) {
      return NextResponse.json(
        { success: false, message: 'Signature invalide' },
        { status: 401 }
      )
    }

    const payload = JSON.parse(rawBody)
    const supabase = await createClient()

    // Challenge de verification Slack
    if (payload.type === 'url_verification') {
      return NextResponse.json({ challenge: payload.challenge })
    }

    // Event callback
    if (payload.type === 'event_callback') {
      // P0-1 FIX: Recuperer organization_id depuis team_id pour isolation multi-tenant
      const teamId = typeof payload.team_id === 'string' ? payload.team_id : null
      let organizationId: number | null = null

      if (teamId) {
        const { data: integration } = await supabase
          .from('integrations')
          .select('user_id')
          .eq('type', 'slack')
          .eq('enabled', true)
          .contains('config', { team_id: teamId })
          .single()

        if (integration) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('organization_id')
            .eq('id', integration.user_id)
            .single()

          organizationId = profile?.organization_id || null
        }
      }

      // Logger l'event avec organization_id pour isolation multi-tenant
      await supabase.from('webhook_logs').insert({
        source: 'slack',
        event_type: payload.event?.type || 'unknown',
        organization_id: organizationId,
        payload: {
          type: String(payload.type || '').slice(0, 50),
          event_type: String(payload.event?.type || '').slice(0, 50),
          event_ts: String(payload.event?.ts || '').slice(0, 30),
          team_id: String(teamId || '').slice(0, 20),
        },
      })

      // Traiter l'event selon le type
      // A implementer selon les besoins
    }

    return NextResponse.json({ success: true, received: true })
  } catch (error: unknown) {
    console.error('[Slack Webhook] Erreur:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur interne' },
      { status: 500 }
    )
  }
}
