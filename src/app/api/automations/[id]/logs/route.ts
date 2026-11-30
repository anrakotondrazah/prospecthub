import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Helper: verify automation belongs to organization
async function verifyAutomationAccess(
  supabase: Awaited<ReturnType<typeof createClient>>,
  automationId: string,
  organizationId: string
): Promise<{ success: true } | { success: false; response: NextResponse }> {
  const { data: automation, error } = await supabase
    .from('automations')
    .select('id')
    .eq('id', automationId)
    .eq('organization_id', organizationId)
    .single()

  if (error || !automation) {
    return {
      success: false,
      response: NextResponse.json(
        { success: false, message: 'Automation non trouvee' },
        { status: 404 }
      ),
    }
  }

  return { success: true }
}

// GET - Fetch logs for an automation with pagination
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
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

    // Verify automation access
    const accessCheck = await verifyAutomationAccess(supabase, id, profile.organization_id)
    if (!accessCheck.success) {
      return accessCheck.response
    }

    // Parse pagination params
    const { searchParams } = new URL(request.url)
    const limit = Math.min(parseInt(searchParams.get('limit') || '50', 10), 100)
    const offset = Math.max(parseInt(searchParams.get('offset') || '0', 10), 0)
    const status = searchParams.get('status') // Optional filter: 'success', 'error', 'pending', 'skipped'

    // Build query
    let query = supabase
      .from('automation_logs')
      .select('*', { count: 'exact' })
      .eq('automation_id', id)
      .order('started_at', { ascending: false })
      .order('id', { ascending: false })
      .range(offset, offset + limit - 1)

    // Apply status filter if provided
    if (status && ['success', 'error', 'pending', 'skipped'].includes(status)) {
      query = query.eq('status', status)
    }

    const { data: logs, error: fetchError, count } = await query

    if (fetchError) {
      console.error('Error fetching logs:', fetchError?.code, fetchError?.message)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des logs' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      logs: logs || [],
      pagination: {
        total: count || 0,
        limit,
        offset,
        has_more: (count || 0) > offset + limit,
      },
    })
  } catch (error) {
    console.error('Logs API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// DELETE - Clear logs for an automation (optional, admin feature)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()

    // Auth check
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    // Get organization_id and role
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id, role')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Admin-only feature
    if (profile.role !== 'admin') {
      return NextResponse.json(
        { success: false, message: 'Action reservee aux administrateurs' },
        { status: 403 }
      )
    }

    // Verify automation access
    const accessCheck = await verifyAutomationAccess(supabase, id, profile.organization_id)
    if (!accessCheck.success) {
      return accessCheck.response
    }

    // Parse query params for optional filters
    const { searchParams } = new URL(request.url)
    const olderThanDaysParam = searchParams.get('older_than_days')
    const confirmFullPurge = searchParams.get('confirm_full_purge')

    // Validate older_than_days
    let olderThanDays = 0
    if (olderThanDaysParam !== null) {
      olderThanDays = parseInt(olderThanDaysParam, 10)
      if (isNaN(olderThanDays) || olderThanDays <= 0) {
        return NextResponse.json(
          { success: false, message: 'older_than_days doit etre un entier positif' },
          { status: 400 }
        )
      }
    } else {
      // Full purge requires explicit confirmation
      if (confirmFullPurge !== 'true') {
        return NextResponse.json(
          {
            success: false,
            message: 'Suppression complete requiert confirm_full_purge=true',
          },
          { status: 400 }
        )
      }
    }

    let query = supabase
      .from('automation_logs')
      .delete()
      .eq('automation_id', id)

    // If older_than_days is specified, only delete old logs
    if (olderThanDays > 0) {
      const cutoffDate = new Date()
      cutoffDate.setDate(cutoffDate.getDate() - olderThanDays)
      query = query.lt('started_at', cutoffDate.toISOString())
    }

    const { error: deleteError } = await query

    if (deleteError) {
      console.error('Error clearing logs:', deleteError?.code, deleteError?.message)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression des logs' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: olderThanDays > 0
        ? `Logs de plus de ${olderThanDays} jours supprimes`
        : 'Tous les logs supprimes',
    })
  } catch (error) {
    console.error('Logs API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
