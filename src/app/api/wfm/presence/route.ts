import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Statuts valides - aligne avec contrainte CHECK de la table presence_history
// Note: 'recording', 'typing', 'in-call' sont des etats UI temporaires, pas stockes en DB
const VALID_STATUSES = ['online', 'busy', 'away', 'break', 'do-not-disturb', 'offline'] as const
type PresenceStatus = (typeof VALID_STATUSES)[number]

// GET - Historique presence (managers only)
export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    // Verifier que l'utilisateur a un role manager (hierarchy_level >= 70)
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, organization_id, role_id, roles(hierarchy_level)')
      .eq('id', user.id)
      .single()

    if (profileError || !profile) {
      return NextResponse.json(
        { success: false, message: 'Profil non trouve' },
        { status: 404 }
      )
    }

    // roles peut etre un objet ou un tableau selon la config Supabase
    const rolesData = profile.roles as { hierarchy_level: number } | { hierarchy_level: number }[] | null
    const hierarchyLevel = Array.isArray(rolesData)
      ? (rolesData[0]?.hierarchy_level ?? 0)
      : (rolesData?.hierarchy_level ?? 0)
    if (hierarchyLevel < 70) {
      return NextResponse.json(
        { success: false, message: 'Acces refuse: role manager requis' },
        { status: 403 }
      )
    }

    // Query params
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get('user_id')
    const from = searchParams.get('from')
    const to = searchParams.get('to')
    const status = searchParams.get('status')
    const summary = searchParams.get('summary') === 'true'
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = parseInt(searchParams.get('limit') || '50', 10)
    const offset = (page - 1) * limit

    // Si summary demande, retourner les totaux par statut
    if (summary) {
      let summaryQuery = supabase
        .from('presence_history')
        .select('status, duration_seconds')
        .eq('organization_id', profile.organization_id)
        .not('duration_seconds', 'is', null)

      if (userId) {
        summaryQuery = summaryQuery.eq('user_id', userId)
      }
      if (from) {
        summaryQuery = summaryQuery.gte('started_at', from)
      }
      if (to) {
        summaryQuery = summaryQuery.lte('started_at', to)
      }
      if (status) {
        summaryQuery = summaryQuery.eq('status', status)
      }

      const { data: presenceData, error: summaryError } = await summaryQuery

      if (summaryError) {
        console.error('WFM presence summary error:', summaryError)
        return NextResponse.json(
          { success: false, message: 'Erreur lors du calcul du resume' },
          { status: 500 }
        )
      }

      // Calculer les totaux par statut
      const totals: Record<string, number> = {}
      let totalDuration = 0
      for (const record of presenceData || []) {
        const recordStatus = record.status as string
        const duration = record.duration_seconds as number
        totals[recordStatus] = (totals[recordStatus] || 0) + duration
        totalDuration += duration
      }

      return NextResponse.json({
        success: true,
        summary: {
          totals,
          totalDuration,
          recordCount: presenceData?.length ?? 0,
        },
      })
    }

    // Construire la requete pour l'historique
    let query = supabase
      .from('presence_history')
      .select(
        `
        id,
        user_id,
        session_id,
        status,
        started_at,
        ended_at,
        duration_seconds,
        created_at,
        profiles!inner(id, first_name, last_name, avatar_url)
      `,
        { count: 'exact' }
      )
      .eq('organization_id', profile.organization_id)
      .order('started_at', { ascending: false })
      .range(offset, offset + limit - 1)

    // Filtres optionnels
    if (userId) {
      query = query.eq('user_id', userId)
    }
    if (from) {
      query = query.gte('started_at', from)
    }
    if (to) {
      query = query.lte('started_at', to)
    }
    if (status) {
      query = query.eq('status', status)
    }

    const { data: presence, error: presenceError, count } = await query

    if (presenceError) {
      console.error('WFM presence GET error:', presenceError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation de l\'historique' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      presence,
      pagination: {
        page,
        limit,
        total: count ?? 0,
        totalPages: Math.ceil((count ?? 0) / limit),
      },
    })
  } catch (error: unknown) {
    console.error('WFM presence GET error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

// POST - Logger changement de statut
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    // Recuperer le profil pour organization_id
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('id, organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile) {
      return NextResponse.json(
        { success: false, message: 'Profil non trouve' },
        { status: 404 }
      )
    }

    // Lire le body
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide' },
        { status: 400 }
      )
    }

    const { status } = body as { status: string }

    // Valider le statut
    if (!status || !VALID_STATUSES.includes(status as PresenceStatus)) {
      return NextResponse.json(
        { success: false, message: `Statut invalide. Valeurs acceptees: ${VALID_STATUSES.join(', ')}` },
        { status: 400 }
      )
    }

    // Recuperer la session active si elle existe
    const { data: activeSession, error: sessionError } = await supabase
      .from('user_sessions')
      .select('id')
      .eq('user_id', user.id)
      .eq('is_active', true)
      .maybeSingle()

    if (sessionError) {
      console.error('Session lookup error:', sessionError)
    }

    const sessionId = activeSession?.id ?? null

    // Check if current open interval has same status and session - no-op if so
    const { data: currentInterval } = await supabase
      .from('presence_history')
      .select('id, status, session_id, started_at')
      .eq('user_id', user.id)
      .is('ended_at', null)
      .maybeSingle()

    if (currentInterval &&
        currentInterval.status === status &&
        currentInterval.session_id === sessionId) {
      // Same status and session - no change needed
      return NextResponse.json({
        success: true,
        message: 'Statut inchange',
        presence: {
          ...currentInterval,
          presence_history_id: currentInterval.id,
        },
      })
    }

    // Transaction atomique: fermer le statut precedent + creer nouveau
    // Note: Pour une vraie atomicite, utiliser une fonction PostgreSQL RPC
    const now = new Date().toISOString()

    // Fermer le statut precedent (ended_at = NOW())
    const { error: closeError } = await supabase
      .from('presence_history')
      .update({ ended_at: now })
      .eq('user_id', user.id)
      .is('ended_at', null)

    if (closeError) {
      console.error('WFM presence close error:', closeError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la fermeture du statut precedent' },
        { status: 500 }
      )
    }

    // Creer nouveau record avec nouveau statut
    const { data: newPresence, error: createError } = await supabase
      .from('presence_history')
      .insert({
        user_id: user.id,
        organization_id: profile.organization_id,
        session_id: sessionId,
        status,
        started_at: now,
      })
      .select('id, status, started_at, session_id')
      .single()

    if (createError) {
      console.error('WFM presence create error:', createError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation du statut' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Statut mis a jour',
      presence: {
        ...newPresence,
        presence_history_id: newPresence.id, // Alias pour compatibilite
      },
    })
  } catch (error: unknown) {
    console.error('WFM presence POST error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
