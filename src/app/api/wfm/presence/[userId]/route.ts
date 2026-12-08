import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

interface RouteParams {
  params: Promise<{ userId: string }>
}

// Normalize UUID to lowercase for consistent comparison
const normalizeUuid = (uuid: string): string => uuid.toLowerCase().trim()

// GET - Historique presence d'un utilisateur specifique (self ou manager)
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { userId: rawTargetUserId } = await params
    // Normalize UUID to handle casing differences
    const targetUserId = normalizeUuid(rawTargetUserId)
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    // Recuperer le profil de l'utilisateur connecte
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
    const isSelf = normalizeUuid(user.id) === targetUserId
    const isManager = hierarchyLevel >= 70

    // Verifier l'acces: soit c'est soi-meme, soit manager
    if (!isSelf && !isManager) {
      return NextResponse.json(
        { success: false, message: 'Acces refuse: vous ne pouvez voir que votre propre historique' },
        { status: 403 }
      )
    }

    // Si manager, verifier que l'utilisateur cible est dans la meme organisation
    if (!isSelf) {
      const { data: targetProfile, error: targetError } = await supabase
        .from('profiles')
        .select('id, organization_id')
        .eq('id', targetUserId)
        .single()

      if (targetError || !targetProfile) {
        return NextResponse.json(
          { success: false, message: 'Utilisateur non trouve' },
          { status: 404 }
        )
      }

      if (targetProfile.organization_id !== profile.organization_id) {
        return NextResponse.json(
          { success: false, message: 'Acces refuse: utilisateur dans une autre organisation' },
          { status: 403 }
        )
      }
    }

    // Query params
    const searchParams = request.nextUrl.searchParams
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
        .eq('user_id', targetUserId)
        .not('duration_seconds', 'is', null)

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
        userId: targetUserId,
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
        created_at
      `,
        { count: 'exact' }
      )
      .eq('user_id', targetUserId)
      .order('started_at', { ascending: false })
      .range(offset, offset + limit - 1)

    // Filtres optionnels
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
      userId: targetUserId,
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
