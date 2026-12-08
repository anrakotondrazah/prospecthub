import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

type ExportType = 'sessions' | 'presence' | 'summary'

// Helper to format duration in HH:MM:SS
function formatDuration(seconds: number | null): string {
  if (seconds === null || seconds === undefined) return '-'
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

// Helper to format datetime for CSV
function formatDateTime(dateStr: string | null): string {
  if (!dateStr) return '-'
  const date = new Date(dateStr)
  return date.toLocaleString('fr-FR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

// Escape CSV value (handle quotes, commas, and formula injection)
function escapeCSV(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return ''
  let str = String(value)

  // Don't escape trusted placeholder
  if (str === '-') return str

  // Prefix formula chars (but continue to quoting logic)
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`
  }

  // Always apply quoting for special chars
  if (str.includes('"') || str.includes(',') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`
  }

  return str
}

// GET - Export WFM data as CSV (managers only)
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

    // Get user's organization and role
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select(`
        organization_id,
        role:roles(hierarchy_level)
      `)
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Check role hierarchy_level >= 70 (manager or above)
    const roleData = Array.isArray(profile.role) ? profile.role[0] : profile.role
    const hierarchyLevel = roleData?.hierarchy_level ?? 0

    if (hierarchyLevel < 70) {
      return NextResponse.json(
        { success: false, message: 'Acces refuse. Role manager requis.' },
        { status: 403 }
      )
    }

    // Parse query parameters
    const searchParams = request.nextUrl.searchParams
    const type = searchParams.get('type') as ExportType | null
    const from = searchParams.get('from')
    const to = searchParams.get('to')
    const userId = searchParams.get('user_id')
    const limitParam = searchParams.get('limit')
    const offsetParam = searchParams.get('offset')

    // Validate type
    if (!type || !['sessions', 'presence', 'summary'].includes(type)) {
      return NextResponse.json(
        { success: false, message: 'Type invalide. Valeurs acceptees: sessions, presence, summary' },
        { status: 400 }
      )
    }

    // Validate and parse limit and offset as safe integers
    const parsedLimit = limitParam ? parseInt(limitParam, 10) : null
    const parsedOffset = offsetParam ? parseInt(offsetParam, 10) : null

    if ((limitParam && (!Number.isInteger(parsedLimit) || parsedLimit! < 1)) ||
        (offsetParam && (!Number.isInteger(parsedOffset) || parsedOffset! < 0))) {
      return NextResponse.json(
        { success: false, message: 'Invalid limit or offset' },
        { status: 400 }
      )
    }

    const limit = parsedLimit ? Math.min(parsedLimit, 100000) : 10000
    const offset = parsedOffset ?? 0

    // Build date range filter
    const fromDate = from ? new Date(from) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Default: last 30 days
    const toDate = to ? new Date(to) : new Date()

    if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
      return NextResponse.json(
        { success: false, message: 'Format de date invalide' },
        { status: 400 }
      )
    }

    let result: { csvContent: string; hasMore: boolean; returnedCount: number }
    const dateStr = new Date().toISOString().split('T')[0]

    if (type === 'sessions') {
      result = await exportSessions(
        supabase,
        profile.organization_id,
        fromDate,
        toDate,
        userId,
        limit,
        offset
      )
    } else if (type === 'presence') {
      result = await exportPresence(
        supabase,
        profile.organization_id,
        fromDate,
        toDate,
        userId,
        limit,
        offset
      )
    } else if (type === 'summary') {
      result = await exportSummary(
        supabase,
        profile.organization_id,
        fromDate,
        toDate,
        userId,
        limit,
        offset
      )
    } else {
      return NextResponse.json({ success: false, message: 'Type invalide' }, { status: 400 })
    }

    // UTF-8 BOM for Excel compatibility
    const bom = '﻿'

    return new Response(bom + result.csvContent, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="wfm-${type}-${dateStr}.csv"`,
        'Cache-Control': 'no-store',
        'X-Has-More': result.hasMore.toString(),
        'X-Returned-Count': result.returnedCount.toString(),
        'X-Limit': limit.toString(),
        'X-Offset': offset.toString(),
      },
    })
  } catch (error: unknown) {
    console.error('WFM Export API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// Export sessions data
async function exportSessions(
  supabase: Awaited<ReturnType<typeof createClient>>,
  organizationId: number,
  from: Date,
  to: Date,
  userId: string | null,
  limit: number,
  offset: number
): Promise<{ csvContent: string; hasMore: boolean; returnedCount: number }> {
  let query = supabase
    .from('user_sessions')
    .select(`
      started_at,
      ended_at,
      duration_seconds,
      ip_address,
      device_type,
      user:profiles!user_sessions_user_id_fkey(first_name, last_name)
    `)
    .eq('organization_id', organizationId)
    .gte('started_at', from.toISOString())
    .lte('started_at', to.toISOString())
    .order('started_at', { ascending: false })
    .order('id', { ascending: false })
    .range(offset, offset + limit) // Query limit+1 to detect if there are more

  if (userId) {
    query = query.eq('user_id', userId)
  }

  const { data: sessions, error } = await query

  if (error) {
    console.error('Error fetching sessions for export:', error)
    throw new Error('Erreur lors de la recuperation des sessions')
  }

  // Check if there are more results
  const hasMore = (sessions || []).length > limit
  const dataToExport = hasMore ? (sessions || []).slice(0, limit) : (sessions || [])

  const headers = ['Utilisateur', 'Date connexion', 'Date deconnexion', 'Duree', 'IP', 'Appareil']
  const rows = dataToExport.map(session => {
    const userData = Array.isArray(session.user) ? session.user[0] : session.user
    const userName = userData
      ? `${userData.first_name || ''} ${userData.last_name || ''}`.trim() || 'Inconnu'
      : 'Inconnu'

    return [
      escapeCSV(userName),
      escapeCSV(formatDateTime(session.started_at)),
      escapeCSV(formatDateTime(session.ended_at)),
      escapeCSV(formatDuration(session.duration_seconds)),
      escapeCSV(session.ip_address || '-'),
      escapeCSV(session.device_type || '-'),
    ]
  })

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')

  return {
    csvContent,
    hasMore,
    returnedCount: dataToExport.length,
  }
}

// Export presence data
async function exportPresence(
  supabase: Awaited<ReturnType<typeof createClient>>,
  organizationId: number,
  from: Date,
  to: Date,
  userId: string | null,
  limit: number,
  offset: number
): Promise<{ csvContent: string; hasMore: boolean; returnedCount: number }> {
  let query = supabase
    .from('presence_history')
    .select(`
      status,
      started_at,
      ended_at,
      duration_seconds,
      user:profiles!presence_history_user_id_fkey(first_name, last_name)
    `)
    .eq('organization_id', organizationId)
    .gte('started_at', from.toISOString())
    .lte('started_at', to.toISOString())
    .order('started_at', { ascending: false })
    .order('id', { ascending: false })
    .range(offset, offset + limit)

  if (userId) {
    query = query.eq('user_id', userId)
  }

  const { data: presence, error } = await query

  if (error) {
    console.error('Error fetching presence for export:', error)
    throw new Error('Erreur lors de la recuperation des presences')
  }

  // Check if there are more results
  const hasMore = (presence || []).length > limit
  const dataToExport = hasMore ? (presence || []).slice(0, limit) : (presence || [])

  // Translate status to French
  const statusLabels: Record<string, string> = {
    online: 'En ligne',
    busy: 'Occupe',
    away: 'Absent',
    break: 'Pause',
    'do-not-disturb': 'Ne pas deranger',
    offline: 'Hors ligne',
  }

  const headers = ['Utilisateur', 'Statut', 'Debut', 'Fin', 'Duree']
  const rows = dataToExport.map(p => {
    const userData = Array.isArray(p.user) ? p.user[0] : p.user
    const userName = userData
      ? `${userData.first_name || ''} ${userData.last_name || ''}`.trim() || 'Inconnu'
      : 'Inconnu'

    return [
      escapeCSV(userName),
      escapeCSV(statusLabels[p.status] || p.status),
      escapeCSV(formatDateTime(p.started_at)),
      escapeCSV(formatDateTime(p.ended_at)),
      escapeCSV(formatDuration(p.duration_seconds)),
    ]
  })

  const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')

  return {
    csvContent,
    hasMore,
    returnedCount: dataToExport.length,
  }
}

// Export summary data (aggregated by user)
async function exportSummary(
  supabase: Awaited<ReturnType<typeof createClient>>,
  organizationId: number,
  from: Date,
  to: Date,
  userId: string | null,
  limit: number,
  offset: number
): Promise<{ csvContent: string; hasMore: boolean; returnedCount: number }> {
  // Get all sessions for the period
  let sessionsQuery = supabase
    .from('user_sessions')
    .select(`
      user_id,
      duration_seconds,
      user:profiles!user_sessions_user_id_fkey(first_name, last_name)
    `)
    .eq('organization_id', organizationId)
    .gte('started_at', from.toISOString())
    .lte('started_at', to.toISOString())
    .not('duration_seconds', 'is', null)

  if (userId) {
    sessionsQuery = sessionsQuery.eq('user_id', userId)
  }

  const { data: sessions, error: sessionsError } = await sessionsQuery

  if (sessionsError) {
    console.error('Error fetching sessions for summary:', sessionsError)
    throw new Error('Erreur lors de la recuperation des sessions')
  }

  // Get all presence records for the period
  let presenceQuery = supabase
    .from('presence_history')
    .select(`
      user_id,
      status,
      duration_seconds
    `)
    .eq('organization_id', organizationId)
    .gte('started_at', from.toISOString())
    .lte('started_at', to.toISOString())
    .not('duration_seconds', 'is', null)

  if (userId) {
    presenceQuery = presenceQuery.eq('user_id', userId)
  }

  const { data: presence, error: presenceError } = await presenceQuery

  if (presenceError) {
    console.error('Error fetching presence for summary:', presenceError)
    throw new Error('Erreur lors de la recuperation des presences')
  }

  // Aggregate data by user
  const userSummary: Map<
    string,
    {
      name: string
      totalConnected: number
      online: number
      busy: number
      away: number
      break: number
      sessionCount: number
    }
  > = new Map()

  // Process sessions
  for (const session of sessions || []) {
    const uid = session.user_id
    const userData = Array.isArray(session.user) ? session.user[0] : session.user
    const userName = userData
      ? `${userData.first_name || ''} ${userData.last_name || ''}`.trim() || 'Inconnu'
      : 'Inconnu'

    if (!userSummary.has(uid)) {
      userSummary.set(uid, {
        name: userName,
        totalConnected: 0,
        online: 0,
        busy: 0,
        away: 0,
        break: 0,
        sessionCount: 0,
      })
    }

    const summary = userSummary.get(uid)!
    summary.totalConnected += session.duration_seconds || 0
    summary.sessionCount += 1
  }

  // Process presence
  for (const p of presence || []) {
    const uid = p.user_id
    if (!userSummary.has(uid)) {
      continue // Skip if user has no sessions
    }

    const summary = userSummary.get(uid)!
    const duration = p.duration_seconds || 0

    switch (p.status) {
      case 'online':
        summary.online += duration
        break
      case 'busy':
        summary.busy += duration
        break
      case 'away':
        summary.away += duration
        break
      case 'break':
        summary.break += duration
        break
    }
  }

  const headers = [
    'Utilisateur',
    'Temps total connecte',
    'Temps online',
    'Temps busy',
    'Temps away',
    'Temps pause',
    'Nb sessions',
  ]

  // Sort by user ID for stable pagination, then apply pagination to aggregated results
  const sortedEntries = Array.from(userSummary.entries()).sort((a, b) => a[0].localeCompare(b[0]))
  const allRows = sortedEntries.map(([_, summary]) => [
    escapeCSV(summary.name),
    escapeCSV(formatDuration(summary.totalConnected)),
    escapeCSV(formatDuration(summary.online)),
    escapeCSV(formatDuration(summary.busy)),
    escapeCSV(formatDuration(summary.away)),
    escapeCSV(formatDuration(summary.break)),
    escapeCSV(summary.sessionCount),
  ])

  // Check if there are more results
  const hasMore = allRows.length > offset + limit
  const paginatedRows = allRows.slice(offset, offset + limit)

  const csvContent = [headers.join(','), ...paginatedRows.map(r => r.join(','))].join('\n')

  return {
    csvContent,
    hasMore,
    returnedCount: paginatedRows.length,
  }
}
