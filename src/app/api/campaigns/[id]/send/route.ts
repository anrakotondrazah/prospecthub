import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Helper to parse campaign ID (supports numeric id or uuid)
function parseIdParam(id: string): { type: 'id' | 'uuid'; value: string | number } {
  const numericId = parseInt(id, 10)
  if (!isNaN(numericId) && numericId > 0) {
    return { type: 'id', value: numericId }
  }
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  if (uuidRegex.test(id)) {
    return { type: 'uuid', value: id }
  }
  return { type: 'id', value: -1 }
}

interface RouteContext {
  params: Promise<{ id: string }>
}

// POST - Mark campaign as sending (mock for MVP) or schedule it
export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const supabase = await createClient()
    const { id } = await context.params

    // Auth check
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    // Get organization_id
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Parse ID
    const parsed = parseIdParam(id)
    if (parsed.value === -1) {
      return NextResponse.json(
        { success: false, message: 'Identifiant de campagne invalide' },
        { status: 400 }
      )
    }

    // Get campaign with list info
    let campaignQuery = supabase
      .from('campaigns')
      .select(`
        id,
        name,
        status,
        subject,
        body,
        list_id,
        type
      `)
      .eq('organization_id', profile.organization_id)

    if (parsed.type === 'id') {
      campaignQuery = campaignQuery.eq('id', parsed.value)
    } else {
      campaignQuery = campaignQuery.eq('uuid', parsed.value)
    }

    const { data: campaign, error: campaignError } = await campaignQuery.single()

    if (campaignError || !campaign) {
      return NextResponse.json(
        { success: false, message: 'Campagne non trouvee' },
        { status: 404 }
      )
    }

    // Validation checks
    if (campaign.status !== 'draft' && campaign.status !== 'scheduled') {
      return NextResponse.json(
        { success: false, message: 'Seules les campagnes en brouillon ou programmees peuvent etre envoyees' },
        { status: 400 }
      )
    }

    if (!campaign.subject || campaign.subject.trim() === '') {
      return NextResponse.json(
        { success: false, message: 'Le sujet de la campagne est obligatoire' },
        { status: 400 }
      )
    }

    if (!campaign.body || campaign.body.trim() === '') {
      return NextResponse.json(
        { success: false, message: 'Le corps de la campagne est obligatoire' },
        { status: 400 }
      )
    }

    if (!campaign.list_id) {
      return NextResponse.json(
        { success: false, message: 'Une liste de destinataires est obligatoire' },
        { status: 400 }
      )
    }

    // Parse request body for optional scheduling
    const body = await request.json().catch(() => ({}))
    const scheduledAt = body?.scheduled_at

    // Validate scheduled_at if provided
    if (scheduledAt) {
      if (typeof scheduledAt !== 'string') {
        return NextResponse.json(
          { success: false, message: 'scheduled_at invalide (doit etre une date ISO)' },
          { status: 400 }
        )
      }
      const scheduleDate = new Date(scheduledAt)
      if (isNaN(scheduleDate.getTime())) {
        return NextResponse.json(
          { success: false, message: 'scheduled_at invalide (format date ISO attendu)' },
          { status: 400 }
        )
      }
      if (scheduleDate <= new Date()) {
        return NextResponse.json(
          { success: false, message: 'La date de programmation doit etre dans le futur' },
          { status: 400 }
        )
      }
    }

    // Count recipients in list
    const { count: recipientCount } = await supabase
      .from('list_members')
      .select('*', { count: 'exact', head: true })
      .eq('list_id', campaign.list_id)

    if (!recipientCount || recipientCount === 0) {
      return NextResponse.json(
        { success: false, message: 'La liste de destinataires est vide' },
        { status: 400 }
      )
    }

    // Determine new status and timestamp
    const isScheduled = !!scheduledAt
    const newStatus = isScheduled ? 'scheduled' : 'sending'
    const now = new Date().toISOString()

    // Update campaign
    const updateData: Record<string, unknown> = {
      status: newStatus,
      updated_at: now,
    }

    if (isScheduled) {
      updateData.scheduled_at = scheduledAt
    } else {
      // For immediate send (mock), set sent_at
      updateData.sent_at = now
      // In real implementation, this would trigger actual email sending
      // For MVP, we just mark it as sending and update stats
      updateData.stats = {
        sent: recipientCount,
        delivered: 0,
        opened: 0,
        clicked: 0,
        bounced: 0,
        unsubscribed: 0,
      }
    }

    const { data: updatedCampaign, error: updateError } = await supabase
      .from('campaigns')
      .update(updateData)
      .eq('id', campaign.id)
      .select('*')
      .single()

    if (updateError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors du demarrage de la campagne' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      campaign: updatedCampaign,
      message: isScheduled
        ? `Campagne programmee pour ${scheduledAt}`
        : `Campagne en cours d'envoi vers ${recipientCount} destinataires`,
      stats: {
        recipientCount,
        status: newStatus,
        scheduledAt: scheduledAt || null,
      },
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
