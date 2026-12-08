import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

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

    let body: unknown
    try {
      body = await request.json()
    } catch {
      return NextResponse.json(
        { success: false, message: 'JSON invalide' },
        { status: 400 }
      )
    }

    // Validate body is object
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide' },
        { status: 400 }
      )
    }

    const { assigned_to } = body as Record<string, unknown>

    // Validate assigned_to is a valid UUID
    if (!assigned_to || typeof assigned_to !== 'string') {
      return NextResponse.json(
        { success: false, message: 'L\'utilisateur assigne est requis' },
        { status: 400 }
      )
    }

    if (!uuidRegex.test(assigned_to)) {
      return NextResponse.json(
        { success: false, message: 'Format UUID invalide pour assigned_to' },
        { status: 400 }
      )
    }

    // Verify assigned user exists and belongs to same organization
    const { data: assignedUser, error: userError } = await supabase
      .from('profiles')
      .select('id, organization_id')
      .eq('id', assigned_to)
      .maybeSingle()

    if (userError) {
      console.error('Error looking up assignee:', userError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recherche de l\'utilisateur' },
        { status: 500 }
      )
    }

    if (!assignedUser) {
      return NextResponse.json(
        { success: false, message: 'Utilisateur non trouve' },
        { status: 404 }
      )
    }

    if (assignedUser.organization_id !== profile.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Cet utilisateur n\'appartient pas a votre organisation' },
        { status: 403 }
      )
    }

    // Update ticket assignment (use maybeSingle so zero rows reach 404 branch)
    const { data: ticket, error: updateError } = await supabase
      .from('tickets')
      .update({ assigned_to })
      .eq('uuid', ticketId)
      .eq('organization_id', profile.organization_id)
      .select('*, assigned_to_profile:profiles!tickets_assigned_to_fkey(id, first_name, last_name)')
      .maybeSingle()

    if (updateError) {
      console.error('Error assigning ticket:', updateError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de l\'assignation' },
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
  } catch (error: unknown) {
    console.error('Ticket assign error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
