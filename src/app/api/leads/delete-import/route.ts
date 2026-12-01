import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

/**
 * Delete leads from a specific import batch
 *
 * Query params:
 * - source: filter by source (default: 'import_csv')
 * - date: filter by date (format: YYYY-MM-DD)
 * - search: search in first_name, last_name, company_name
 * - preview: if 'true', only count without deleting
 *
 * Security:
 * - Only admin/superadmin can use this endpoint
 * - Deletes ALL matching leads, not just first page
 */
export async function DELETE(request: Request) {
  try {
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('organization_id, role:roles(code)')
      .eq('id', user.id)
      .single()

    if (!profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Check role - only admin/superadmin can delete imports
    const roleData = profile.role as { code: string } | { code: string }[] | null
    const roleCode = Array.isArray(roleData) ? roleData[0]?.code : roleData?.code
    const allowedRoles = ['admin', 'superadmin']
    if (!roleCode || !allowedRoles.includes(roleCode)) {
      return NextResponse.json(
        { success: false, message: 'Acces refuse - role admin ou superadmin requis' },
        { status: 403 }
      )
    }

    const url = new URL(request.url)
    const source = url.searchParams.get('source') || 'import_csv'
    const date = url.searchParams.get('date')
    const search = url.searchParams.get('search')
    const preview = url.searchParams.get('preview') === 'true'

    // Build base query for preview/count
    let countQuery = supabase
      .from('leads')
      .select('id, first_name, last_name, company_name, created_at', { count: 'exact' })
      .eq('organization_id', profile.organization_id)
      .eq('source', source)

    if (date) {
      const startDate = new Date(date)
      const endDate = new Date(date)
      endDate.setDate(endDate.getDate() + 1)
      countQuery = countQuery.gte('created_at', startDate.toISOString()).lt('created_at', endDate.toISOString())
    }

    if (search) {
      // Escape special characters for ILIKE pattern
      const escapedSearch = search.replace(/[%_\\]/g, '\\$&')
      countQuery = countQuery.or(`first_name.ilike.%${escapedSearch}%,last_name.ilike.%${escapedSearch}%,company_name.ilike.%${escapedSearch}%`)
    }

    const { data: leads, count, error: selectError } = await countQuery

    if (selectError) {
      console.error('Delete import select error:', selectError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recherche des leads' },
        { status: 500 }
      )
    }

    if (preview) {
      return NextResponse.json({
        success: true,
        preview: true,
        count: count || 0,
        sample: leads?.slice(0, 10) || [],
      })
    }

    if (!count || count === 0) {
      return NextResponse.json({
        success: true,
        deleted: 0,
        message: 'Aucun lead correspondant',
      })
    }

    // Delete ALL matching leads using the same filters (not just first page IDs)
    let deleteQuery = supabase
      .from('leads')
      .delete()
      .eq('organization_id', profile.organization_id)
      .eq('source', source)

    if (date) {
      const startDate = new Date(date)
      const endDate = new Date(date)
      endDate.setDate(endDate.getDate() + 1)
      deleteQuery = deleteQuery.gte('created_at', startDate.toISOString()).lt('created_at', endDate.toISOString())
    }

    if (search) {
      const escapedSearch = search.replace(/[%_\\]/g, '\\$&')
      deleteQuery = deleteQuery.or(`first_name.ilike.%${escapedSearch}%,last_name.ilike.%${escapedSearch}%,company_name.ilike.%${escapedSearch}%`)
    }

    const { error: deleteError } = await deleteQuery

    if (deleteError) {
      console.error('Delete import delete error:', deleteError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression des leads' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      deleted: count,
      message: `${count} leads supprimes`,
    })
  } catch (error) {
    console.error('Delete import error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
