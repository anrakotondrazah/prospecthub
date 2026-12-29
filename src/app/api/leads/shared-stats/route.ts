import { createClient } from '@/lib/supabase/server'
import { connection } from 'next/server'
import { NextResponse } from 'next/server'

export async function GET() {
  await connection()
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

    // Use exact counts to handle orgs with >1000 linked leads
    // Count total linked leads for this org
    const { count: totalLinked, error: linkedError } = await supabase
      .from('shared_leads_organizations')
      .select('*', { count: 'exact', head: true })
      .eq('organization_id', orgId)

    if (linkedError) {
      console.error('Error fetching linked count:', linkedError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des stats' },
        { status: 500 }
      )
    }

    // Count leads shared with other orgs (organizations_count > 1)
    // Using inner join to filter by shared_leads.organizations_count
    const { data: sharedCountData, error: sharedError } = await supabase
      .from('shared_leads_organizations')
      .select('shared_lead:shared_leads!inner(organizations_count)', { count: 'exact', head: true })
      .eq('organization_id', orgId)
      .gt('shared_lead.organizations_count', 1)

    // If the gt filter doesn't work with foreign table, fallback to manual count
    let sharedWithOthers = 0
    if (sharedError) {
      // Fallback: fetch all and count in memory (paginated)
      let page = 0
      const pageSize = 1000
      let hasMore = true
      while (hasMore) {
        const { data: pageData } = await supabase
          .from('shared_leads_organizations')
          .select('shared_lead:shared_leads(organizations_count)')
          .eq('organization_id', orgId)
          .range(page * pageSize, (page + 1) * pageSize - 1)
        if (!pageData || pageData.length === 0) {
          hasMore = false
        } else {
          sharedWithOthers += pageData.filter((d) => {
            const sl = d.shared_lead as unknown as { organizations_count: number } | null
            return sl && sl.organizations_count > 1
          }).length
          if (pageData.length < pageSize) hasMore = false
          page++
        }
      }
    } else {
      sharedWithOthers = (sharedCountData as unknown as number) ?? 0
    }

    const totalLinkedCount = totalLinked ?? 0
    const uniqueToOrg = totalLinkedCount - sharedWithOthers

    // Get total leads count for context
    const { count: totalLeads } = await supabase
      .from('leads')
      .select('*', { count: 'exact', head: true })
      .eq('organization_id', orgId)

    return NextResponse.json({
      success: true,
      stats: {
        totalLeads: totalLeads ?? 0,
        totalLinked: totalLinkedCount,
        sharedWithOthers,
        uniqueToOrg,
        sharedPercentage:
          totalLinkedCount > 0
            ? Math.round((sharedWithOthers / totalLinkedCount) * 100)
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
