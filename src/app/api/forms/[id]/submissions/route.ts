import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// GET - Fetch all submissions for a form with pagination
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { id } = await params

    // Auth check
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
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

    // Check form exists and belongs to organization
    const isNumeric = /^\d+$/.test(id)
    const checkQuery = supabase
      .from('forms')
      .select('id')
      .eq('organization_id', profile.organization_id)

    const { data: form, error: formError } = isNumeric
      ? await checkQuery.eq('id', parseInt(id, 10)).single()
      : await checkQuery.eq('uuid', id).single()

    if (formError || !form) {
      return NextResponse.json(
        { success: false, message: 'Formulaire non trouve' },
        { status: 404 }
      )
    }

    // Parse pagination params
    const searchParams = request.nextUrl.searchParams
    const limit = Math.min(Math.max(parseInt(searchParams.get('limit') || '50', 10), 1), 100)
    const offset = Math.max(parseInt(searchParams.get('offset') || '0', 10), 0)

    // Fetch submissions with optional lead info
    const { data: submissions, error: fetchError, count } = await supabase
      .from('form_submissions')
      .select(`
        *,
        lead:leads(id, email, first_name, last_name, company_name)
      `, { count: 'exact' })
      .eq('form_id', form.id)
      .eq('organization_id', profile.organization_id)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (fetchError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des soumissions' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      submissions: submissions || [],
      pagination: {
        total: count || 0,
        limit,
        offset,
        hasMore: (count || 0) > offset + limit,
      },
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
