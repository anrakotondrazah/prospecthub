import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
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

    // Get organization_id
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

    const orgId = profile.organization_id

    // Get all shared_leads_organizations for this org with their shared_leads data
    const { data: sharedData, error: sharedError } = await supabase
      .from('shared_leads_organizations')
      .select(
        `
        shared_lead:shared_leads(
          organizations_count
        )
      `
      )
      .eq('organization_id', orgId)

    if (sharedError) {
      console.error('Error fetching shared stats:', sharedError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des stats' },
        { status: 500 }
      )
    }

    // Calculate stats
    const totalLinked = sharedData?.length ?? 0
    const sharedWithOthers =
      sharedData?.filter((d) => {
        const sl = d.shared_lead as unknown as { organizations_count: number } | null
        return sl && sl.organizations_count > 1
      }).length ?? 0
    const uniqueToOrg = totalLinked - sharedWithOthers

    // Get total leads count for context
    const { count: totalLeads } = await supabase
      .from('leads')
      .select('*', { count: 'exact', head: true })
      .eq('organization_id', orgId)

    return NextResponse.json({
      success: true,
      stats: {
        totalLeads: totalLeads ?? 0,
        totalLinked,
        sharedWithOthers,
        uniqueToOrg,
        sharedPercentage:
          totalLinked > 0
            ? Math.round((sharedWithOthers / totalLinked) * 100)
            : 0,
      },
    })
  } catch (error) {
    console.error('Error getting shared stats:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
