import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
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

    const role = profile.role as { code: string } | { code: string }[] | null
    const roleCode = Array.isArray(role) ? role[0]?.code : role?.code
    if (!roleCode || !['admin', 'super_admin'].includes(roleCode)) {
      return NextResponse.json({ success: false, error: 'Acces refuse' }, { status: 403 })
    }

    const { data: paymentMethods, error } = await supabase
      .from('payment_methods')
      .select('*')
      .eq('organization_id', profile.organization_id)
      .order('is_default', { ascending: false })

    if (error) {
      console.error('Payment methods query error:', error)
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      paymentMethods: paymentMethods?.map(pm => ({
        id: pm.id,
        type: pm.type,
        brand: pm.brand,
        last4: pm.last4,
        expMonth: pm.exp_month,
        expYear: pm.exp_year,
        isDefault: pm.is_default
      })) || []
    })
  } catch (error: unknown) {
    console.error('Payment methods API error:', error)
    return NextResponse.json({ success: false, error: 'Erreur serveur' }, { status: 500 })
  }
}
