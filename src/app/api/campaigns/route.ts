import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Allowed values for campaign fields (match database constraints)
const ALLOWED_STATUS = ['draft', 'scheduled', 'sending', 'sent', 'paused', 'cancelled'] as const
const ALLOWED_TYPE = ['email', 'sms', 'multi_channel'] as const

// Validation helper
function validateCampaignFields(
  data: Record<string, unknown>,
  isCreate: boolean
): { valid: true } | { valid: false; message: string } {
  // Name validation
  if (isCreate) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
      return { valid: false, message: 'Nom de la campagne obligatoire (string non vide)' }
    }
  } else if (data.name !== undefined) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
      return { valid: false, message: 'Nom invalide (doit etre une string non vide)' }
    }
  }

  // Status validation
  if (data.status !== undefined) {
    if (!ALLOWED_STATUS.includes(data.status as typeof ALLOWED_STATUS[number])) {
      return { valid: false, message: `Status invalide (valeurs autorisees: ${ALLOWED_STATUS.join(', ')})` }
    }
  }

  // Type validation
  if (data.type !== undefined) {
    if (!ALLOWED_TYPE.includes(data.type as typeof ALLOWED_TYPE[number])) {
      return { valid: false, message: `Type invalide (valeurs autorisees: ${ALLOWED_TYPE.join(', ')})` }
    }
  }

  // Subject validation (must be string or null/undefined)
  if (data.subject !== undefined && data.subject !== null && typeof data.subject !== 'string') {
    return { valid: false, message: 'Sujet invalide (doit etre une string ou null)' }
  }

  // Body validation (must be string or null/undefined)
  if (data.body !== undefined && data.body !== null && typeof data.body !== 'string') {
    return { valid: false, message: 'Corps invalide (doit etre une string ou null)' }
  }

  // list_id validation (must be number or null/undefined)
  if (data.list_id !== undefined && data.list_id !== null) {
    if (typeof data.list_id !== 'number' || !Number.isInteger(data.list_id)) {
      return { valid: false, message: 'list_id invalide (doit etre un entier ou null)' }
    }
  }

  return { valid: true }
}

// GET - Fetch all campaigns for the organization with pagination
export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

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

    // Parse pagination params
    const searchParams = request.nextUrl.searchParams
    const limit = Math.min(Math.max(parseInt(searchParams.get('limit') || '50', 10), 1), 100)
    const offset = Math.max(parseInt(searchParams.get('offset') || '0', 10), 0)

    // Fetch campaigns with list info
    const { data: campaigns, error: fetchError, count } = await supabase
      .from('campaigns')
      .select(`
        *,
        list:lists(id, name)
      `, { count: 'exact' })
      .eq('organization_id', profile.organization_id)
      .neq('status', 'cancelled')
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (fetchError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des campagnes' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      campaigns: campaigns || [],
      pagination: {
        total: count || 0,
        limit,
        offset,
        hasMore: (count || 0) > offset + limit,
      },
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// POST - Create a new campaign
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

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

    // Parse request body
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide' },
        { status: 400 }
      )
    }

    const { name, type, subject, body: campaignBody, list_id } = body

    // Validation
    const validation = validateCampaignFields(body, true)
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: 'message' in validation ? validation.message : 'Validation echouee' },
        { status: 400 }
      )
    }

    // Verify list belongs to organization if provided
    if (list_id) {
      const { data: list, error: listError } = await supabase
        .from('lists')
        .select('id')
        .eq('id', list_id)
        .eq('organization_id', profile.organization_id)
        .single()

      if (listError || !list) {
        return NextResponse.json(
          { success: false, message: 'Liste non trouvee ou non autorisee' },
          { status: 400 }
        )
      }
    }

    // Insert campaign
    const { data: campaign, error: insertError } = await supabase
      .from('campaigns')
      .insert({
        organization_id: profile.organization_id,
        created_by: user.id,
        name,
        type: type || 'email',
        subject: subject || null,
        body: campaignBody || null,
        list_id: list_id || null,
        status: 'draft',
        stats: { sent: 0, delivered: 0, opened: 0, clicked: 0, bounced: 0, unsubscribed: 0 },
      })
      .select('*')
      .single()

    if (insertError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation de la campagne', error: insertError.message, code: insertError.code },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      campaign,
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
