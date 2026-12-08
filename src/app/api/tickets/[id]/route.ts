import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const ticketId = id

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
    if (!uuidRegex.test(ticketId)) {
      return NextResponse.json(
        { success: false, message: 'ID invalide' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Auth check
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifié' },
        { status: 401 }
      )
    }

    // Get organization_id
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvée' },
        { status: 400 }
      )
    }

    // Fetch ticket with related data (use maybeSingle to distinguish error from no row)
    // Note: profiles has first_name, last_name (no full_name)
    // Note: leads has first_name, last_name, email (no name)
    const { data: ticket, error: fetchError } = await supabase
      .from('tickets')
      .select(`
        *,
        assigned_to_profile:profiles!tickets_assigned_to_fkey(id, first_name, last_name, avatar_url),
        created_by_profile:profiles!tickets_created_by_fkey(id, first_name, last_name, avatar_url),
        lead:leads!tickets_lead_id_fkey(id, first_name, last_name, email),
        company:companies!tickets_company_id_fkey(id, name),
        messages:ticket_messages(id, sender_id, message, is_internal, created_at, sender:profiles(id, first_name, last_name))
      `)
      .eq('uuid', ticketId)
      .eq('organization_id', profile.organization_id)
      .maybeSingle()

    if (fetchError) {
      console.error('Error fetching ticket:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la récupération du ticket' },
        { status: 500 }
      )
    }

    if (!ticket) {
      return NextResponse.json(
        { success: false, message: 'Ticket non trouvé' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      ticket,
    })
  } catch (error: unknown) {
    console.error('Ticket GET error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const ticketId = id

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
    if (!uuidRegex.test(ticketId)) {
      return NextResponse.json(
        { success: false, message: 'ID invalide' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Auth check
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifié' },
        { status: 401 }
      )
    }

    // Get organization_id
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvée' },
        { status: 400 }
      )
    }

    let body: unknown
    try {
      body = await request.json()
    } catch {
      return NextResponse.json(
        { success: false, message: 'JSON invalide' },
        { status: 400 }
      )
    }

    // Validate body is object (not null, not array)
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: 'Corps de requête invalide' },
        { status: 400 }
      )
    }

    const bodyObj = body as Record<string, unknown>

    // Build update object (only allowed fields)
    const updateData: Record<string, unknown> = {}
    const allowedFields = ['status', 'priority', 'assigned_to', 'subject', 'description', 'category', 'resolution']

    for (const field of allowedFields) {
      if (bodyObj[field] !== undefined) {
        updateData[field] = bodyObj[field]
      }
    }

    // Validate status (check presence separately from enum membership)
    if (updateData.status !== undefined) {
      const status = updateData.status as string
      if (!status || !['open', 'pending', 'in_progress', 'resolved', 'closed'].includes(status)) {
        return NextResponse.json(
          { success: false, message: 'Statut invalide (open, pending, in_progress, resolved, closed)' },
          { status: 400 }
        )
      }
    }

    // Validate priority (check presence separately from enum membership)
    if (updateData.priority !== undefined) {
      const priority = updateData.priority as string
      if (!priority || !['low', 'medium', 'high', 'urgent'].includes(priority)) {
        return NextResponse.json(
          { success: false, message: 'Priorité invalide (low, medium, high, urgent)' },
          { status: 400 }
        )
      }
    }

    // Validate assigned_to belongs to same organization (security: prevent cross-org assignment)
    if (updateData.assigned_to) {
      // Validate UUID format before DB query
      if (typeof updateData.assigned_to !== 'string' || !uuidRegex.test(updateData.assigned_to)) {
        return NextResponse.json(
          { success: false, message: 'assigned_to doit etre un UUID valide' },
          { status: 400 }
        )
      }
      const { data: assignedUser, error: userError } = await supabase
        .from('profiles')
        .select('id, organization_id')
        .eq('id', updateData.assigned_to)
        .single()

      if (userError || !assignedUser) {
        return NextResponse.json(
          { success: false, message: 'Utilisateur assigné non trouvé' },
          { status: 404 }
        )
      }

      if (assignedUser.organization_id !== profile.organization_id) {
        return NextResponse.json(
          { success: false, message: 'Cet utilisateur n\'appartient pas à votre organisation' },
          { status: 403 }
        )
      }
    }

    // Set resolved_at/closed_at only if status actually changes (not on retry)
    if (updateData.status === 'resolved' || updateData.status === 'closed') {
      // Get current ticket status to check if it's actually changing
      const { data: currentTicket } = await supabase
        .from('tickets')
        .select('status, resolved_at, closed_at')
        .eq('uuid', ticketId)
        .eq('organization_id', profile.organization_id)
        .single()

      if (currentTicket) {
        // Only set resolved_at if changing TO resolved and not already resolved
        if (updateData.status === 'resolved' && currentTicket.status !== 'resolved') {
          updateData.resolved_at = new Date().toISOString()
        }
        // Only set closed_at if changing TO closed and not already closed
        if (updateData.status === 'closed' && currentTicket.status !== 'closed') {
          updateData.closed_at = new Date().toISOString()
        }
      }
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { success: false, message: 'Aucune donnée à mettre à jour' },
        { status: 400 }
      )
    }

    // Update ticket (use maybeSingle so zero rows reach 404 branch)
    const { data: ticket, error: updateError } = await supabase
      .from('tickets')
      .update(updateData)
      .eq('uuid', ticketId)
      .eq('organization_id', profile.organization_id)
      .select()
      .maybeSingle()

    if (updateError) {
      console.error('Error updating ticket:', updateError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la mise à jour' },
        { status: 500 }
      )
    }

    if (!ticket) {
      return NextResponse.json(
        { success: false, message: 'Ticket non trouvé' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      ticket,
    })
  } catch (error: unknown) {
    console.error('Ticket PUT error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const ticketId = id

    // Validate UUID format
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
    if (!uuidRegex.test(ticketId)) {
      return NextResponse.json(
        { success: false, message: 'ID invalide' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Auth check
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifié' },
        { status: 401 }
      )
    }

    // Get organization_id
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvée' },
        { status: 400 }
      )
    }

    // Hard delete ticket (cascade will delete comments via ON DELETE CASCADE)
    const { data: deletedRows, error: deleteError } = await supabase
      .from('tickets')
      .delete()
      .eq('uuid', ticketId)
      .eq('organization_id', profile.organization_id)
      .select('id')

    if (deleteError) {
      console.error('Error deleting ticket:', deleteError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression' },
        { status: 500 }
      )
    }

    if (!deletedRows || deletedRows.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Ticket non trouvé' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Ticket supprimé',
    })
  } catch (error: unknown) {
    console.error('Ticket DELETE error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
