import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Detecter le type d'appareil depuis le user-agent
function detectDeviceType(userAgent: string): 'desktop' | 'mobile' | 'tablet' {
  const ua = userAgent.toLowerCase()
  if (/tablet|ipad|playbook|silk/i.test(ua)) {
    return 'tablet'
  }
  if (/mobile|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) {
    return 'mobile'
  }
  return 'desktop'
}

// GET - Liste des sessions (managers only)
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

    // Validate page and limit as positive integers with max cap
    const pageParam = searchParams.get('page')
    const limitParam = searchParams.get('limit')

    const page = pageParam ? Math.max(1, parseInt(pageParam, 10) || 1) : 1
    const limit = limitParam ? Math.min(1000, Math.max(1, parseInt(limitParam, 10) || 20)) : 20
    const offset = (page - 1) * limit

    // Construire la requete
    let query = supabase
      .from('user_sessions')
      .select(
        `
        id,
        user_id,
        started_at,
        ended_at,
        is_active,
        ip_address,
        user_agent,
        device_type,
        created_at,
        profiles!inner(id, first_name, last_name)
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

    const { data: sessions, error: sessionsError, count } = await query

    if (sessionsError) {
      console.error('WFM sessions GET error:', sessionsError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des sessions' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      sessions,
      pagination: {
        page,
        limit,
        total: count ?? 0,
        totalPages: Math.ceil((count ?? 0) / limit),
      },
    })
  } catch (error: unknown) {
    console.error('WFM sessions GET error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

// POST - Demarrer une nouvelle session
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

    // Extraire les infos de la requete
    const userAgent = request.headers.get('user-agent') || ''
    const forwarded = request.headers.get('x-forwarded-for')
    const ipAddress = forwarded ? forwarded.split(',')[0].trim() : request.headers.get('x-real-ip') || ''
    const deviceType = detectDeviceType(userAgent)

    // Transaction atomique: fermer session precedente + creer nouvelle
    // Note: Pour une vraie atomicite, utiliser une fonction PostgreSQL RPC
    const now = new Date().toISOString()

    // Fermer toute session active existante
    const { error: closeError } = await supabase
      .from('user_sessions')
      .update({
        ended_at: now,
        is_active: false,
      })
      .eq('user_id', user.id)
      .eq('is_active', true)

    if (closeError) {
      console.error('WFM sessions close error:', closeError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la fermeture de la session precedente' },
        { status: 500 }
      )
    }

    // Creer nouvelle session
    const { data: session, error: createError } = await supabase
      .from('user_sessions')
      .insert({
        user_id: user.id,
        organization_id: profile.organization_id,
        ip_address: ipAddress.substring(0, 45),
        user_agent: userAgent.substring(0, 500),
        device_type: deviceType,
        started_at: now,
        is_active: true,
      })
      .select('id, started_at, ip_address, user_agent, device_type, is_active')
      .single()

    if (createError) {
      console.error('WFM sessions create error:', createError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation de la session' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Session demarree',
      session: {
        ...session,
        session_id: session.id, // Alias pour compatibilite
      },
    })
  } catch (error: unknown) {
    console.error('WFM sessions POST error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

// PATCH - Fermer session active (ou session specifique par ID)
export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    // Lire le body optionnel pour session_id explicite
    let body: { session_id?: string } | null = null

    try {
      const text = await request.text()
      if (text.trim()) {
        body = JSON.parse(text)
      }
    } catch {
      // Malformed JSON - return 400
      return NextResponse.json(
        { success: false, error: 'Invalid JSON body' },
        { status: 400 }
      )
    }

    // Now body is null (empty request) or valid object
    // Fall back to active session only if body is null or body.session_id is undefined
    const sessionId = body?.session_id

    // Validate session_id if provided
    if (sessionId !== undefined) {
      if (typeof sessionId !== 'string' || sessionId.trim() === '') {
        return NextResponse.json(
          { success: false, error: 'Invalid session_id' },
          { status: 400 }
        )
      }
    }

    // Use validated session_id (string or undefined) - undefined means fall back to active session
    const finalSessionId = sessionId || null

    const now = new Date().toISOString()

    // Construire la requete de fermeture
    const baseQuery = supabase
      .from('user_sessions')
      .update({
        ended_at: now,
        is_active: false,
      })
      .eq('user_id', user.id)
      .eq('is_active', true)

    let session: { id: string; started_at: string; ended_at: string | null; is_active: boolean } | null = null

    if (finalSessionId) {
      // Session ID fourni: fermer cette session specifique
      const { data, error: updateError } = await baseQuery
        .eq('id', finalSessionId)
        .select('id, started_at, ended_at, is_active')
        .single()

      if (updateError) {
        if (updateError.code === 'PGRST116') {
          return NextResponse.json({
            success: true,
            message: 'Session non trouvee ou deja fermee',
          })
        }
        console.error('WFM sessions PATCH error:', updateError)
        return NextResponse.json(
          { success: false, message: 'Erreur lors de la fermeture de la session' },
          { status: 500 }
        )
      }
      session = data
    } else {
      // Pas de session ID: fermer toutes les sessions actives de l'utilisateur
      const { data: sessions, error: updateError } = await baseQuery
        .select('id, started_at, ended_at, is_active')

      if (updateError) {
        console.error('WFM sessions PATCH error:', updateError)
        return NextResponse.json(
          { success: false, message: 'Erreur lors de la fermeture de la session' },
          { status: 500 }
        )
      }

      if (!sessions || sessions.length === 0) {
        return NextResponse.json({
          success: true,
          message: 'Aucune session active a fermer',
        })
      }

      if (sessions.length > 1) {
        // Multiple sessions closed - log but continue
        console.warn(`WFM: Closed ${sessions.length} active sessions for user ${user.id}`)
      }

      session = sessions[0]
    }

    // Also close the user's open presence_history row with same timestamp for atomicity
    const { error: presenceCloseError } = await supabase
      .from('presence_history')
      .update({
        ended_at: now,
      })
      .eq('user_id', user.id)
      .is('ended_at', null)

    if (presenceCloseError) {
      console.error('WFM presence_history close error:', presenceCloseError)
      // Log but don't fail the request - session was already closed
    }

    return NextResponse.json({
      success: true,
      message: 'Session fermee',
      session,
    })
  } catch (error: unknown) {
    console.error('WFM sessions PATCH error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
