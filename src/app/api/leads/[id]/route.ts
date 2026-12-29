import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

type RouteContext = {
  params: Promise<{ id: string }>
}

export async function DELETE(
  request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    const leadId = parseInt(id, 10)

    if (isNaN(leadId)) {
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

    // Get user's organization and role
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id, role:roles(code)')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // RBAC: Viewer cannot delete leads
    const roleData = profile.role as { code: string } | { code: string }[] | null
    const roleCode = Array.isArray(roleData) ? roleData[0]?.code : roleData?.code
    if (roleCode === 'viewer') {
      return NextResponse.json(
        { success: false, message: 'Acces refuse - role viewer ne peut pas supprimer de leads' },
        { status: 403 }
      )
    }

    const orgId = profile.organization_id

    // Verify lead belongs to user's organization
    const { data: lead, error: leadError } = await supabase
      .from('leads')
      .select('id, organization_id')
      .eq('id', leadId)
      .single()

    if (leadError || !lead) {
      return NextResponse.json(
        { success: false, message: 'Lead non trouve' },
        { status: 404 }
      )
    }

    if (lead.organization_id !== orgId) {
      return NextResponse.json(
        { success: false, message: 'Acces refuse' },
        { status: 403 }
      )
    }

    // Delete the lead and verify deletion
    const { data: deletedRows, error: deleteError } = await supabase
      .from('leads')
      .delete()
      .eq('id', leadId)
      .select('id')

    if (deleteError) {
      console.error('Error deleting lead:', deleteError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression' },
        { status: 500 }
      )
    }

    if (!deletedRows || deletedRows.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Aucune ligne supprimee - verifiez vos permissions' },
        { status: 403 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error: unknown) {
    console.error('Unexpected error deleting lead:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

export async function GET(
  request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params
    const leadId = parseInt(id, 10)

    if (isNaN(leadId)) {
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

    // Get user's organization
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

    const orgId = profile.organization_id

    // Get lead with organization check
    const { data: lead, error: leadError } = await supabase
      .from('leads')
      .select('*')
      .eq('id', leadId)
      .eq('organization_id', orgId)
      .single()

    if (leadError || !lead) {
      return NextResponse.json(
        { success: false, message: 'Lead non trouve' },
        { status: 404 }
      )
    }

    return NextResponse.json({ success: true, lead })
  } catch (error: unknown) {
    console.error('Unexpected error fetching lead:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
