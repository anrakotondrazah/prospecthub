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
        { success: false, message: 'Non authentifie' },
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
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Fetch ticket with related data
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
      .single()

    if (fetchError || !ticket) {
      return NextResponse.json(
        { success: false, message: 'Ticket non trouve' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      ticket,
    })
  } catch (error) {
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
        { success: false, message: 'Non authentifie' },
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
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    const body = await request.json()

    // Build update object (only allowed fields)
    const updateData: Record<string, unknown> = {}
    const allowedFields = ['status', 'priority', 'assigned_to', 'subject', 'description', 'category', 'resolution']

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updateData[field] = body[field]
      }
    }

    // Validate status
    if (updateData.status && !['open', 'pending', 'in_progress', 'resolved', 'closed'].includes(updateData.status as string)) {
      return NextResponse.json(
        { success: false, message: 'Statut invalide (open, pending, in_progress, resolved, closed)' },
        { status: 400 }
      )
    }

    // Validate priority
    if (updateData.priority && !['low', 'medium', 'high', 'urgent'].includes(updateData.priority as string)) {
      return NextResponse.json(
        { success: false, message: 'Priorite invalide (low, medium, high, urgent)' },
        { status: 400 }
      )
    }

    // Set resolved_at if status is being changed to 'resolved'
    if (updateData.status === 'resolved') {
      updateData.resolved_at = new Date().toISOString()
    }

    // Set closed_at if status is being changed to 'closed'
    if (updateData.status === 'closed') {
      updateData.closed_at = new Date().toISOString()
    }

    if (Object.keys(updateData).length === 0) {
      return NextResponse.json(
        { success: false, message: 'Aucune donnee a mettre a jour' },
        { status: 400 }
      )
    }

    // Update ticket
    const { data: ticket, error: updateError } = await supabase
      .from('tickets')
      .update(updateData)
      .eq('uuid', ticketId)
      .eq('organization_id', profile.organization_id)
      .select()
      .single()

    if (updateError) {
      console.error('Error updating ticket:', updateError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la mise a jour' },
        { status: 500 }
      )
    }

    if (!ticket) {
      return NextResponse.json(
        { success: false, message: 'Ticket non trouve' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      ticket,
    })
  } catch (error) {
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
        { success: false, message: 'Non authentifie' },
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
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Hard delete ticket (cascade will delete comments via ON DELETE CASCADE)
    const { error: deleteError } = await supabase
      .from('tickets')
      .delete()
      .eq('uuid', ticketId)
      .eq('organization_id', profile.organization_id)

    if (deleteError) {
      console.error('Error deleting ticket:', deleteError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Ticket supprime',
    })
  } catch (error) {
    console.error('Ticket DELETE error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
