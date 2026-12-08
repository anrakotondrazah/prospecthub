import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import type { WebhookPayload } from '@/lib/opensign'

const WEBHOOK_SECRET = process.env.OPENSIGN_WEBHOOK_SECRET

function verifySignature(payload: string, signature: string): boolean {
  if (!WEBHOOK_SECRET) {
    console.error('OPENSIGN_WEBHOOK_SECRET non configure')
    return false
  }

  const expected = crypto
    .createHmac('sha256', WEBHOOK_SECRET)
    .update(payload)
    .digest('hex')

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expected)
  )
}

export async function POST(request: NextRequest) {
  try {
    const signature = request.headers.get('x-webhook-signature')
    if (!signature) {
      return NextResponse.json(
        { success: false, message: 'Signature manquante' },
        { status: 401 }
      )
    }

    const rawBody = await request.text()

    if (!verifySignature(rawBody, signature)) {
      return NextResponse.json(
        { success: false, message: 'Signature invalide' },
        { status: 401 }
      )
    }

    const payload = JSON.parse(rawBody) as WebhookPayload
    const supabase = await createClient()

    // Event logging removed for production

    switch (payload.event) {
      case 'created':
        await handleCreated(supabase, payload)
        break
      case 'viewed':
        await handleViewed(supabase, payload)
        break
      case 'signed':
        await handleSigned(supabase, payload)
        break
      case 'completed':
        await handleCompleted(supabase, payload)
        break
      case 'declined':
        await handleDeclined(supabase, payload)
        break
      default:
        // Unhandled event - silently ignored
        break
    }

    return NextResponse.json({ success: true, received: true })
  } catch (error: unknown) {
    console.error('[OpenSign Webhook] Erreur:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur interne' },
      { status: 500 }
    )
  }
}

async function handleCreated(
  supabase: Awaited<ReturnType<typeof createClient>>,
  payload: WebhookPayload
) {
  await supabase.from('signature_requests').upsert({
    opensign_id: payload.objectId,
    document_name: payload.name,
    status: 'pending',
    signers: payload.signers,
    created_at: new Date(payload.createdAt).toISOString(),
  })
}

async function handleViewed(
  supabase: Awaited<ReturnType<typeof createClient>>,
  payload: WebhookPayload
) {
  await supabase
    .from('signature_requests')
    .update({ status: 'viewed', viewed_at: new Date().toISOString() })
    .eq('opensign_id', payload.objectId)
}

async function handleSigned(
  supabase: Awaited<ReturnType<typeof createClient>>,
  payload: WebhookPayload
) {
  await supabase
    .from('signature_requests')
    .update({ status: 'partially_signed', updated_at: new Date().toISOString() })
    .eq('opensign_id', payload.objectId)
}

async function handleCompleted(
  supabase: Awaited<ReturnType<typeof createClient>>,
  payload: WebhookPayload
) {
  await supabase
    .from('signature_requests')
    .update({
      status: 'completed',
      signed_document_url: payload.file,
      completed_at: new Date().toISOString(),
    })
    .eq('opensign_id', payload.objectId)
}

async function handleDeclined(
  supabase: Awaited<ReturnType<typeof createClient>>,
  payload: WebhookPayload
) {
  await supabase
    .from('signature_requests')
    .update({ status: 'declined', declined_at: new Date().toISOString() })
    .eq('opensign_id', payload.objectId)
}
