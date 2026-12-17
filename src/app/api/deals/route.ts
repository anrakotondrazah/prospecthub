import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { onDealCreated } from '@/lib/automations/trigger-hooks'

interface DealInput {
  name: string
  value: number
  currency?: string
  stage_id?: number
  priority?: 'low' | 'medium' | 'high' | 'urgent'
  expected_close_date?: string | null
  company_id?: number | null
  lead_id?: number | null
  notes?: string | null
}

export async function GET() {
  try {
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

    const { data: deals, error: fetchError } = await supabase
      .from('deals')
      .select(`
        *,
        companies:company_id (id, name),
        leads:lead_id (id, first_name, last_name, email)
      `)
      .eq('organization_id', profile.organization_id)
      .is('deleted_at', null)
      .order('created_at', { ascending: false })

    if (fetchError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la récupération des affaires' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      deals: deals || [],
    })
  } catch {
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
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
        { success: false, message: 'Acces refuse - role viewer ne peut pas creer d\'affaires' },
        { status: 403 }
      )
    }

    const body: DealInput = await request.json()

    if (!body.name || typeof body.name !== 'string' || body.name.trim() === '') {
      return NextResponse.json(
        { success: false, message: 'Le nom de l\'affaire est obligatoire' },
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

    if (body.stage_id) {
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

    if (body.company_id) {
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

    if (body.lead_id) {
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

    // Si pas de stage_id fourni, chercher le premier stage de l'organisation
    let finalStageId = body.stage_id
    if (!finalStageId) {
      const { data: defaultStage } = await supabase
        .from('pipeline_stages')
        .select('id')
        .eq('organization_id', profile.organization_id)
        .order('display_order', { ascending: true })
        .limit(1)
        .single()
      finalStageId = defaultStage?.id ?? null
    }

    if (!finalStageId) {
      return NextResponse.json(
        { success: false, message: 'Aucun stage disponible pour cette organisation' },
        { status: 400 }
      )
    }

    const { data: deal, error: insertError } = await supabase
      .from('deals')
      .insert({
        organization_id: profile.organization_id,
        owner_id: user.id,
        created_by: user.id,
        name: body.name.trim(),
        value: body.value ?? 0,
        currency: body.currency ?? 'EUR',
        stage_id: finalStageId,
        priority: body.priority ?? 'medium',
        expected_close_date: body.expected_close_date ?? null,
        company_id: body.company_id ?? null,
        lead_id: body.lead_id ?? null,
        notes: body.notes ?? null,
      })
      .select()
      .single()

    if (insertError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la création de l\'affaire' },
        { status: 500 }
      )
    }

    // Trigger automations for new deal (fire-and-forget, don't block response)
    onDealCreated(supabase, {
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
    }).catch(() => {
      // Silently ignore automation errors to not affect deal creation
    })

    return NextResponse.json({
      success: true,
      message: 'Affaire créée avec succès',
      deal,
    }, { status: 201 })
  } catch {
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
