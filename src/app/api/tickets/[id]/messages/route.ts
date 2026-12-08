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
        { success: false, message: 'ID de ticket invalide' },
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

    if (profileError || profile?.organization_id == null) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Verify ticket exists and belongs to organization
    const { data: ticket, error: ticketError } = await supabase
      .from('tickets')
      .select('id')
      .eq('uuid', ticketId)
      .eq('organization_id', profile.organization_id)
      .single()

    if (ticketError || !ticket) {
      return NextResponse.json(
        { success: false, message: 'Ticket non trouve' },
        { status: 404 }
      )
    }

    // Fetch messages with sender info (use ticket.id which is INT)
    const { data: messages, error: fetchError } = await supabase
      .from('ticket_messages')
      .select('id, ticket_id, sender_id, sender_type, message, is_internal, created_at, sender:profiles(id, first_name, last_name)')
      .eq('ticket_id', ticket.id)
      .order('created_at', { ascending: true })

    if (fetchError) {
      console.error('Error fetching ticket messages:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des messages' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      messages: messages || [],
    })
  } catch (error: unknown) {
    console.error('Ticket messages GET error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function POST(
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
        { success: false, message: 'ID de ticket invalide' },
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

    if (profileError || profile?.organization_id == null) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Verify ticket exists and belongs to organization
    const { data: ticket, error: ticketError } = await supabase
      .from('tickets')
      .select('id, first_response_at')
      .eq('uuid', ticketId)
      .eq('organization_id', profile.organization_id)
      .single()

    if (ticketError || !ticket) {
      return NextResponse.json(
        { success: false, message: 'Ticket non trouve' },
        { status: 404 }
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

    const { message, is_internal, idempotency_key } = body as Record<string, unknown>

    // Validate idempotency_key is UUID if present (reuse uuidRegex from above)
    if (idempotency_key !== undefined && (typeof idempotency_key !== 'string' || !uuidRegex.test(idempotency_key))) {
      return NextResponse.json(
        { success: false, message: 'idempotency_key doit etre un UUID valide' },
        { status: 400 }
      )
    }

    // Validate message is string
    if (typeof message !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Le message doit etre une chaine de caracteres' },
        { status: 400 }
      )
    }

    if (message.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'Le message est requis' },
        { status: 400 }
      )
    }

    // Validate is_internal is boolean if present
    if (is_internal !== undefined && typeof is_internal !== 'boolean') {
      return NextResponse.json(
        { success: false, message: 'is_internal doit etre un booleen' },
        { status: 400 }
      )
    }

    // Check for existing message with same idempotency_key (retry safety)
    if (idempotency_key) {
      const { data: existingMessage } = await supabase
        .from('ticket_messages')
        .select('id, ticket_id, sender_id, sender_type, message, is_internal, created_at, sender:profiles(id, first_name, last_name)')
        .eq('ticket_id', ticket.id)
        .eq('sender_id', user.id)
        .eq('idempotency_key', idempotency_key)
        .single()

      if (existingMessage) {
        // Reject if idempotency key was used for a different message (key reuse)
        // Check both message content AND is_internal flag
        const trimmedMessage = message.trim()
        const requestIsInternal = is_internal === true
        if (existingMessage.message !== trimmedMessage || existingMessage.is_internal !== requestIsInternal) {
          return NextResponse.json(
            { success: false, message: 'Cette cle d\'idempotence a deja ete utilisee pour un message different' },
            { status: 409 }
          )
        }
        return NextResponse.json({
          success: true,
          message: existingMessage,
          idempotent_replay: true,
        })
      }
    }

    // Insert message (ticket_id is INT, use ticket.id from previous query)
    const { data: newMessage, error: insertError } = await supabase
      .from('ticket_messages')
      .insert({
        ticket_id: ticket.id,
        sender_id: user.id,
        sender_type: 'agent',
        message: message.trim(),
        is_internal: is_internal === true,
        is_read: false,
        idempotency_key: idempotency_key || null,
      })
      .select('id, ticket_id, sender_id, sender_type, message, is_internal, created_at, sender:profiles(id, first_name, last_name)')
      .single()

    if (insertError) {
      // Handle race condition: if insert fails due to idempotency_key constraint,
      // another request with same key succeeded between our check and insert
      if (idempotency_key && insertError.code === '23505') {
        const { data: existingMessage, error: queryError } = await supabase
          .from('ticket_messages')
          .select('id, ticket_id, sender_id, sender_type, message, is_internal, created_at, sender:profiles(id, first_name, last_name)')
          .eq('ticket_id', ticket.id)
          .eq('sender_id', user.id)
          .eq('idempotency_key', idempotency_key)
          .single()

        if (existingMessage) {
          // Verify payload matches before returning (defense-in-depth)
          const trimmedMessage = message.trim()
          const requestIsInternal = is_internal === true
          if (existingMessage.message !== trimmedMessage || existingMessage.is_internal !== requestIsInternal) {
            return NextResponse.json(
              { success: false, message: 'Cette cle d\'idempotence a deja ete utilisee pour un message different' },
              { status: 409 }
            )
          }
          return NextResponse.json({
            success: true,
            message: existingMessage,
            idempotent_replay: true,
          })
        }

        if (queryError) {
          console.error('Error re-querying message after race condition:', queryError)
        }
      }

      console.error('Error creating ticket message:', insertError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation du message' },
        { status: 500 }
      )
    }

    // Set first_response_at if this is the first response (not for internal notes)
    if (!ticket.first_response_at && is_internal !== true) {
      const { error: updateError } = await supabase
        .from('tickets')
        .update({ first_response_at: new Date().toISOString() })
        .eq('id', ticket.id)
        .is('first_response_at', null)

      if (updateError) {
        console.error('Error updating first_response_at:', updateError)
      }
    }

    return NextResponse.json({
      success: true,
      message: newMessage,
    }, { status: 201 })
  } catch (error: unknown) {
    console.error('Ticket messages POST error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
