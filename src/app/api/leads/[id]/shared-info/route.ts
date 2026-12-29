import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { getLeadSharedInfo } from '@/lib/leads/shared-detection'

interface RouteParams {
  params: Promise<{ id: string }>
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params
    const leadId = parseInt(id, 10)

    if (isNaN(leadId)) {
      return NextResponse.json(
        { success: false, message: 'ID invalide' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Auth check
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
    }

    // Verify lead belongs to user's organization
    const { data: profile } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (!profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    const { data: lead } = await supabase
      .from('leads')
      .select('id')
      .eq('id', leadId)
      .eq('organization_id', profile.organization_id)
      .single()

    if (!lead) {
      return NextResponse.json(
        { success: false, message: 'Lead non trouve' },
        { status: 404 }
      )
    }

    // Get shared info
    const sharedInfo = await getLeadSharedInfo(supabase, leadId)

    if (!sharedInfo) {
      return NextResponse.json({
        success: true,
        isShared: false,
        organizationsCount: 0,
        sharedLeadId: null,
      })
    }

    return NextResponse.json({
      success: true,
      isShared: sharedInfo.isShared,
      organizationsCount: sharedInfo.organizationsCount,
      sharedLeadId: sharedInfo.sharedLeadId,
    })
  } catch (error) {
    console.error('Error getting shared info:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
