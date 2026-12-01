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
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (!profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    const url = new URL(request.url)
    const source = url.searchParams.get('source') || 'import_csv'
    const date = url.searchParams.get('date')
    const search = url.searchParams.get('search')
    const preview = url.searchParams.get('preview') === 'true'

    let query = supabase
      .from('leads')
      .select('id, first_name, last_name, company_name, created_at', { count: 'exact' })
      .eq('organization_id', profile.organization_id)
      .eq('source', source)

    if (date) {
      const startDate = new Date(date)
      const endDate = new Date(date)
      endDate.setDate(endDate.getDate() + 1)
      query = query.gte('created_at', startDate.toISOString()).lt('created_at', endDate.toISOString())
    }

    if (search) {
      query = query.or(`first_name.ilike.%${search}%,last_name.ilike.%${search}%,company_name.ilike.%${search}%`)
    }

    const { data: leads, count, error: selectError } = await query

    if (selectError) {
      return NextResponse.json(
        { success: false, message: selectError.message },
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

    if (!leads || leads.length === 0) {
      return NextResponse.json({
        success: true,
        deleted: 0,
        message: 'Aucun lead correspondant',
      })
    }

    const ids = leads.map(l => l.id)

    const { error: deleteError } = await supabase
      .from('leads')
      .delete()
      .in('id', ids)

    if (deleteError) {
      return NextResponse.json(
        { success: false, message: deleteError.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      deleted: ids.length,
      message: `${ids.length} leads supprimes`,
    })
  } catch (error) {
    console.error('Delete import error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
