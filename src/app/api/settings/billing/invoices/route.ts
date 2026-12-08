import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Non authentifie' }, { status: 401 })
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('organization_id, role:roles(code)')
      .eq('id', user.id)
      .single()

    if (!profile?.organization_id) {
      return NextResponse.json({ success: false, error: 'Organisation non trouvee' }, { status: 404 })
    }

    // Check admin role
    const role = profile.role as { code: string } | { code: string }[] | null
    const roleCode = Array.isArray(role) ? role[0]?.code : role?.code
    if (!roleCode || !['admin', 'super_admin'].includes(roleCode)) {
      return NextResponse.json({ success: false, error: 'Acces refuse - role admin requis' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const year = searchParams.get('year')
    const status = searchParams.get('status')

    // Validate and limit pagination params (prevent DoS)
    const rawLimit = parseInt(searchParams.get('limit') || '50')
    const rawOffset = parseInt(searchParams.get('offset') || '0')

    if (isNaN(rawLimit) || isNaN(rawOffset)) {
      return NextResponse.json({ success: false, error: 'Parametres de pagination invalides' }, { status: 400 })
    }

    const limit = Math.min(Math.max(rawLimit, 1), 100) // 1-100
    const offset = Math.max(rawOffset, 0)

    let query = supabase
      .from('invoices')
      .select('*', { count: 'exact' })
      .eq('organization_id', profile.organization_id)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (year && year !== 'all') {
      // Use ISO timestamps for proper TIMESTAMPTZ comparison
      const startDate = `${year}-01-01T00:00:00.000Z`
      const endDate = `${year}-12-31T23:59:59.999Z`
      query = query.gte('created_at', startDate).lte('created_at', endDate)
    }

    if (status && status !== 'all') {
      query = query.eq('status', status)
    }

    const { data: invoices, count, error } = await query

    if (error) {
      console.error('Invoices query error:', error)
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    // Calculate summary
    const paidInvoices = invoices?.filter(i => i.status === 'paid') || []
    const totalPaid = paidInvoices.reduce((sum, i) => sum + (i.amount_total || 0), 0)
    const averageAmount = paidInvoices.length > 0 ? totalPaid / paidInvoices.length : 0

    return NextResponse.json({
      success: true,
      invoices: invoices?.map(inv => ({
        id: inv.id,
        date: inv.created_at,
        number: inv.invoice_number,
        amount: inv.amount_total,
        status: inv.status,
        pdfUrl: inv.pdf_url
      })) || [],
      summary: {
        totalPaid,
        count: count || 0,
        averageAmount
      },
      pagination: {
        total: count || 0,
        limit,
        offset
      }
    })
  } catch (error: unknown) {
    console.error('Invoices API error:', error)
    return NextResponse.json({ success: false, error: 'Erreur serveur' }, { status: 500 })
  }
}
