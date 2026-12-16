import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

// Only allow deletion of leads from these sources (protect 'manual', 'web', etc.)
const ALLOWED_DELETE_SOURCES = ['import_csv', 'api', 'form'] as const
type AllowedDeleteSource = typeof ALLOWED_DELETE_SOURCES[number]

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
    const sourceParam = url.searchParams.get('source') || 'import_csv'
    const date = url.searchParams.get('date')
    const search = url.searchParams.get('search')
    const preview = url.searchParams.get('preview') === 'true'

    // Validate source is in allowed list (security: prevent deletion of protected leads)
    if (!ALLOWED_DELETE_SOURCES.includes(sourceParam as AllowedDeleteSource)) {
      return NextResponse.json(
        { success: false, message: `Source non autorisee pour suppression. Sources autorisees: ${ALLOWED_DELETE_SOURCES.join(', ')}` },
        { status: 400 }
      )
    }
    const source = sourceParam as AllowedDeleteSource

    // Validate date format YYYY-MM-DD (security: prevent invalid date parsing)
    if (date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return NextResponse.json(
          { success: false, message: 'Format date invalide. Utiliser YYYY-MM-DD' },
          { status: 400 }
        )
      }
      const parsedDate = new Date(date + 'T00:00:00')
      if (isNaN(parsedDate.getTime())) {
        return NextResponse.json(
          { success: false, message: 'Date invalide' },
          { status: 400 }
        )
      }
      // Reject impossible dates like 2026-02-30 (JS converts to 2026-03-02)
      const formatted = `${parsedDate.getFullYear()}-${String(parsedDate.getMonth() + 1).padStart(2, '0')}-${String(parsedDate.getDate()).padStart(2, '0')}`
      if (formatted !== date) {
        return NextResponse.json(
          { success: false, message: 'Date calendrier invalide (ex: 2026-02-30 n\'existe pas)' },
          { status: 400 }
        )
      }
    }

    // Validate search length (security: prevent DoS via long search strings)
    if (search && search.length > 100) {
      return NextResponse.json(
        { success: false, message: 'Recherche trop longue (max 100 caracteres)' },
        { status: 400 }
      )
    }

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
      // Escape ILIKE special characters AND PostgREST filter syntax characters
      const escapedSearch = search
        .replace(/[%_\\]/g, '\\$&')
        .replace(/[.,()]/g, '')
      countQuery = countQuery.or(`first_name.ilike.%${escapedSearch}%,last_name.ilike.%${escapedSearch}%,company_name.ilike.%${escapedSearch}%`)
    }

    const { data: leads, count, error: selectError } = await countQuery

    if (selectError) {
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
      // Escape ILIKE special characters AND PostgREST filter syntax characters
      // Keep search term if it only contains special chars (e.g. ".")
      const escapedSearch = search
        .replace(/[%_\\]/g, '\\$&')
        .replace(/[,()]/g, '')
      // Skip search filter if escaped result is empty or only dots
      if (escapedSearch && escapedSearch.replace(/\./g, '').length > 0) {
        deleteQuery = deleteQuery.or(`first_name.ilike.%${escapedSearch}%,last_name.ilike.%${escapedSearch}%,company_name.ilike.%${escapedSearch}%`)
      }
    }

    const { error: deleteError } = await deleteQuery

    if (deleteError) {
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
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
