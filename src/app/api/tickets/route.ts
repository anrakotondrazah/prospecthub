import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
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

    // Get query params for filtering
    const searchParams = request.nextUrl.searchParams
    const status = searchParams.get('status')
    const priority = searchParams.get('priority')
    const assignedTo = searchParams.get('assigned_to')

    // Validate pagination params as safe integers
    const pageParam = searchParams.get('page')
    const limitParam = searchParams.get('limit')

    if (pageParam !== null && !/^\d+$/.test(pageParam)) {
      return NextResponse.json(
        { success: false, message: 'page doit etre un entier positif' },
        { status: 400 }
      )
    }
    if (limitParam !== null && !/^\d+$/.test(limitParam)) {
      return NextResponse.json(
        { success: false, message: 'limit doit etre un entier positif' },
        { status: 400 }
      )
    }

    const page = Math.max(1, parseInt(pageParam || '1', 10))
    const limit = Math.min(Math.max(1, parseInt(limitParam || '50', 10)), 100)

    // Validate that computed values are safe integers
    if (!Number.isSafeInteger(page) || !Number.isSafeInteger(limit)) {
      return NextResponse.json(
        { success: false, message: 'Valeurs de pagination hors limites' },
        { status: 400 }
      )
    }

    const offset = (page - 1) * limit

    // Validate offset doesn't overflow
    if (!Number.isSafeInteger(offset) || offset < 0) {
      return NextResponse.json(
        { success: false, message: 'Page hors limites' },
        { status: 400 }
      )
    }

    // Build query
    // Note: profiles table does not have email column - removed from select
    let query = supabase
      .from('tickets')
      .select('*, assigned_to_profile:profiles!tickets_assigned_to_fkey(id, first_name, last_name), created_by_profile:profiles!tickets_created_by_fkey(id, first_name, last_name)', { count: 'exact' })
      .eq('organization_id', profile.organization_id)
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .range(offset, offset + limit - 1)

    // Apply filters
    if (status) {
      if (!['open', 'pending', 'in_progress', 'resolved', 'closed'].includes(status)) {
        return NextResponse.json(
          { success: false, message: 'Statut invalide' },
          { status: 400 }
        )
      }
      query = query.eq('status', status)
    }

    if (priority) {
      if (!['low', 'medium', 'high', 'urgent'].includes(priority)) {
        return NextResponse.json(
          { success: false, message: 'Priorite invalide' },
          { status: 400 }
        )
      }
      query = query.eq('priority', priority)
    }

    if (assignedTo) {
      query = query.eq('assigned_to', assignedTo)
    }

    const { data: tickets, error: fetchError, count } = await query

    if (fetchError) {
      console.error('Error fetching tickets:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des tickets' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      tickets: tickets || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit),
      },
    })
  } catch (error: unknown) {
    console.error('Tickets API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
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

    // Extract fields with proper typing and length limits
    const bodyObj = body as Record<string, unknown>
    const subject = typeof bodyObj.subject === 'string' ? bodyObj.subject : null
    const description = typeof bodyObj.description === 'string' ? bodyObj.description : null
    const priority = typeof bodyObj.priority === 'string' ? bodyObj.priority : null

    // Validate description length (reject if too long)
    if (description && description.length > 10000) {
      return NextResponse.json(
        { success: false, message: 'La description ne peut pas depasser 10000 caracteres' },
        { status: 400 }
      )
    }

    // Validate lead_id/company_id as positive integers within safe range
    const rawLeadId = bodyObj.contact_id ?? bodyObj.lead_id
    let finalLeadId: number | null = null
    if (rawLeadId !== undefined && rawLeadId !== null) {
      if (typeof rawLeadId !== 'number' || !Number.isInteger(rawLeadId) || rawLeadId <= 0 || rawLeadId > 2147483647) {
        return NextResponse.json(
          { success: false, message: 'lead_id/contact_id doit etre un entier positif valide' },
          { status: 400 }
        )
      }
      finalLeadId = rawLeadId
    }

    const rawCompanyId = bodyObj.company_id
    let finalCompanyId: number | null = null
    if (rawCompanyId !== undefined && rawCompanyId !== null) {
      if (typeof rawCompanyId !== 'number' || !Number.isInteger(rawCompanyId) || rawCompanyId <= 0 || rawCompanyId > 2147483647) {
        return NextResponse.json(
          { success: false, message: 'company_id doit etre un entier positif valide' },
          { status: 400 }
        )
      }
      finalCompanyId = rawCompanyId
    }

    // Validate category length (reject if too long)
    const category = typeof bodyObj.category === 'string' ? bodyObj.category : null
    if (category && category.length > 100) {
      return NextResponse.json(
        { success: false, message: 'La categorie ne peut pas depasser 100 caracteres' },
        { status: 400 }
      )
    }

    const source = typeof bodyObj.source === 'string' ? bodyObj.source : null

    // Validate source is in allowed values to prevent rendering issues
    const validSources = ['manual', 'email', 'chat', 'phone', 'api', 'form']
    if (source && !validSources.includes(source)) {
      return NextResponse.json(
        { success: false, message: `Source invalide (valeurs acceptees: ${validSources.join(', ')})` },
        { status: 400 }
      )
    }

    if (!subject || subject.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'Le sujet est requis' },
        { status: 400 }
      )
    }

    if (subject.length > 255) {
      return NextResponse.json(
        { success: false, message: 'Le sujet ne peut pas depasser 255 caracteres' },
        { status: 400 }
      )
    }

    // Validate priority
    const validPriority = priority || 'medium'
    if (!['low', 'medium', 'high', 'urgent'].includes(validPriority)) {
      return NextResponse.json(
        { success: false, message: 'Priorite invalide (low, medium, high, urgent)' },
        { status: 400 }
      )
    }

    // Note: lead_id/company_id already validated above

    // Insert ticket
    const { data: ticket, error: insertError } = await supabase
      .from('tickets')
      .insert({
        organization_id: profile.organization_id,
        created_by: user.id,
        subject: subject.trim(),
        description: description || null,
        priority: validPriority,
        status: 'open',
        lead_id: finalLeadId,
        company_id: finalCompanyId,
        category: category || null,
        source: source || 'manual',
      })
      .select()
      .single()

    if (insertError) {
      console.error('Error creating ticket:', insertError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation du ticket' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      ticket,
    }, { status: 201 })
  } catch (error: unknown) {
    console.error('Tickets POST error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
