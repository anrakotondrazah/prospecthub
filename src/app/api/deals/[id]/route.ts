import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { onDealStageChanged } from '@/lib/automations/trigger-hooks'

interface DealUpdateInput {
  name?: string
  value?: number
  currency?: string
  stage_id?: number
  priority?: 'low' | 'medium' | 'high' | 'urgent'
  expected_close_date?: string | null
  company_id?: number | null
  lead_id?: number | null
  notes?: string | null
}

type RouteContext = { params: Promise<{ id: string }> }

export async function GET(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifié' },
        { status: 401 }
      )
    }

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

    const { data: deal, error: fetchError } = await supabase
      .from('deals')
      .select(`
        *,
        companies:company_id (id, name),
        leads:lead_id (id, first_name, last_name, email)
      `)
      .eq('uuid', id)
      .eq('organization_id', profile.organization_id)
      .is('deleted_at', null)
      .single()

    if (fetchError || !deal) {
      return NextResponse.json(
        { success: false, message: 'Affaire non trouvée' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      deal,
    })
  } catch {
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifié' },
        { status: 401 }
      )
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id, role:roles(code)')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvée' },
        { status: 400 }
      )
    }

    const roleData = profile.role as { code: string } | { code: string }[] | null
    const roleCode = Array.isArray(roleData) ? roleData[0]?.code : roleData?.code
    if (roleCode === 'viewer') {
      return NextResponse.json(
        { success: false, message: 'Acces refuse - role viewer ne peut pas modifier d\'affaires' },
        { status: 403 }
      )
    }

    const { data: existing, error: existError } = await supabase
      .from('deals')
      .select('id, stage_id, name, value, currency, priority, owner_id, company_id, lead_id')
      .eq('uuid', id)
      .eq('organization_id', profile.organization_id)
      .is('deleted_at', null)
      .single()

    if (existError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Affaire non trouvée' },
        { status: 404 }
      )
    }

    const oldStageId = existing.stage_id

    const body: DealUpdateInput = await request.json()

    if (body.name !== undefined && (typeof body.name !== 'string' || body.name.trim() === '')) {
      return NextResponse.json(
        { success: false, message: 'Le nom ne peut pas être vide' },
        { status: 400 }
      )
    }

    if (body.value !== undefined && (typeof body.value !== 'number' || body.value < 0)) {
      return NextResponse.json(
        { success: false, message: 'La valeur doit être un nombre positif' },
        { status: 400 }
      )
    }

    const validPriorities = ['low', 'medium', 'high', 'urgent']
    if (body.priority !== undefined && !validPriorities.includes(body.priority)) {
      return NextResponse.json(
        { success: false, message: 'Priorité invalide' },
        { status: 400 }
      )
    }

    // stage_id: null n'est pas autorise (une affaire doit avoir une etape)
    if (body.stage_id === null) {
      return NextResponse.json(
        { success: false, message: 'Une affaire doit avoir une étape de pipeline' },
        { status: 400 }
      )
    }

    if (body.stage_id !== undefined) {
      const { data: stage } = await supabase
        .from('pipeline_stages')
        .select('id')
        .eq('id', body.stage_id)
        .eq('organization_id', profile.organization_id)
        .single()
      if (!stage) {
        return NextResponse.json(
          { success: false, message: 'Etape de pipeline invalide' },
          { status: 400 }
        )
      }
    }

    if (body.company_id !== undefined && body.company_id !== null) {
      const { data: company } = await supabase
        .from('companies')
        .select('id')
        .eq('id', body.company_id)
        .eq('organization_id', profile.organization_id)
        .single()
      if (!company) {
        return NextResponse.json(
          { success: false, message: 'Entreprise invalide' },
          { status: 400 }
        )
      }
    }

    if (body.lead_id !== undefined && body.lead_id !== null) {
      const { data: lead } = await supabase
        .from('leads')
        .select('id')
        .eq('id', body.lead_id)
        .eq('organization_id', profile.organization_id)
        .single()
      if (!lead) {
        return NextResponse.json(
          { success: false, message: 'Prospect invalide' },
          { status: 400 }
        )
      }
    }

    const updateData: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    }

    if (body.name !== undefined) updateData.name = body.name.trim()
    if (body.value !== undefined) updateData.value = body.value
    if (body.currency !== undefined) updateData.currency = body.currency
    if (body.stage_id !== undefined) updateData.stage_id = body.stage_id
    if (body.priority !== undefined) updateData.priority = body.priority
    if (body.expected_close_date !== undefined) updateData.expected_close_date = body.expected_close_date
    if (body.company_id !== undefined) updateData.company_id = body.company_id
    if (body.lead_id !== undefined) updateData.lead_id = body.lead_id
    if (body.notes !== undefined) updateData.notes = body.notes

    // Ne modifier que les affaires actives (non supprimees)
    const { data: deal, error: updateError } = await supabase
      .from('deals')
      .update(updateData)
      .eq('uuid', id)
      .eq('organization_id', profile.organization_id)
      .is('deleted_at', null)
      .select()
      .single()

    if (updateError) {
      // PGRST116 = no rows returned (affaire supprimee ou inexistante)
      if (updateError.code === 'PGRST116') {
        return NextResponse.json(
          { success: false, message: 'Affaire non trouvée ou déjà supprimée' },
          { status: 404 }
        )
      }
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la mise à jour' },
        { status: 500 }
      )
    }

    // Trigger automations if stage changed (fire-and-forget)
    if (body.stage_id !== undefined && oldStageId !== body.stage_id) {
      onDealStageChanged(supabase, {
        id: deal.id,
        organization_id: profile.organization_id,
        name: deal.name,
        value: deal.value,
        currency: deal.currency,
        stage_id: deal.stage_id,
        priority: deal.priority,
        owner_id: deal.owner_id,
        company_id: deal.company_id,
        lead_id: deal.lead_id,
      }, oldStageId, body.stage_id).catch(() => {
        // Silently ignore automation errors
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Affaire mise à jour avec succès',
      deal,
    })
  } catch {
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifié' },
        { status: 401 }
      )
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id, role:roles(code)')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvée' },
        { status: 400 }
      )
    }

    const roleData = profile.role as { code: string } | { code: string }[] | null
    const roleCode = Array.isArray(roleData) ? roleData[0]?.code : roleData?.code
    if (roleCode === 'viewer') {
      return NextResponse.json(
        { success: false, message: 'Acces refuse - role viewer ne peut pas supprimer d\'affaires' },
        { status: 403 }
      )
    }

    const { data: existing, error: existError } = await supabase
      .from('deals')
      .select('id')
      .eq('uuid', id)
      .eq('organization_id', profile.organization_id)
      .is('deleted_at', null)
      .single()

    if (existError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Affaire non trouvée' },
        { status: 404 }
      )
    }

    // Ne supprimer que les affaires actives (evite double suppression)
    const { data: deleted, error: deleteError } = await supabase
      .from('deals')
      .update({ deleted_at: new Date().toISOString() })
      .eq('uuid', id)
      .eq('organization_id', profile.organization_id)
      .is('deleted_at', null)
      .select('id')
      .single()

    if (deleteError) {
      // PGRST116 = aucune ligne modifiee (deja supprimee ou inexistante)
      if (deleteError.code === 'PGRST116') {
        return NextResponse.json(
          { success: false, message: 'Affaire déjà supprimée ou inexistante' },
          { status: 404 }
        )
      }
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Affaire supprimée avec succès',
    })
  } catch {
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
