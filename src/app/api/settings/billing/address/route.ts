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

    // Check admin role
    const role = profile.role as { code: string } | { code: string }[] | null
    const roleCode = Array.isArray(role) ? role[0]?.code : role?.code
    if (!roleCode || !['admin', 'super_admin'].includes(roleCode)) {
      return NextResponse.json({ success: false, error: 'Acces refuse - role admin requis' }, { status: 403 })
    }

    const { data: address, error } = await supabase
      .from('billing_addresses')
      .select('*')
      .eq('organization_id', profile.organization_id)
      .eq('is_default', true)
      .single()

    if (error && error.code !== 'PGRST116') {
      console.error('Billing address query error:', error)
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      address: address ? {
        id: address.id,
        company: address.company_name,
        address: address.address_line1,
        addressLine2: address.address_line2,
        city: address.city,
        postalCode: address.postal_code,
        state: address.state,
        country: address.country,
        vatNumber: address.vat_number
      } : null
    })
  } catch (error: unknown) {
    console.error('Billing address API error:', error)
    return NextResponse.json({ success: false, error: 'Erreur serveur' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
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

    // Validate JSON body
    let body: Record<string, unknown>
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ success: false, error: 'JSON invalide' }, { status: 400 })
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ success: false, error: 'Corps de requete invalide' }, { status: 400 })
    }

    const { company, address, addressLine2, city, postalCode, state, country, vatNumber } = body as {
      company?: string
      address?: string
      addressLine2?: string
      city?: string
      postalCode?: string
      state?: string
      country?: string
      vatNumber?: string
    }

    // Validate required string fields
    if (typeof address !== 'string' || !address.trim() ||
        typeof city !== 'string' || !city.trim() ||
        typeof postalCode !== 'string' || !postalCode.trim() ||
        typeof country !== 'string' || !country.trim()) {
      return NextResponse.json({ success: false, error: 'Champs obligatoires manquants ou invalides' }, { status: 400 })
    }

    const addressData = {
      organization_id: profile.organization_id,
      company_name: company || null,
      address_line1: address,
      address_line2: addressLine2 || null,
      city,
      postal_code: postalCode,
      state: state || null,
      country,
      vat_number: vatNumber || null,
      is_default: true
    }

    // Atomic upsert using ON CONFLICT on the partial unique index
    // First, try to find existing and update, or insert new
    const { data: existingAddress } = await supabase
      .from('billing_addresses')
      .select('id')
      .eq('organization_id', profile.organization_id)
      .eq('is_default', true)
      .maybeSingle()

    const result = existingAddress
      ? await supabase
          .from('billing_addresses')
          .update({
            company_name: addressData.company_name,
            address_line1: addressData.address_line1,
            address_line2: addressData.address_line2,
            city: addressData.city,
            postal_code: addressData.postal_code,
            state: addressData.state,
            country: addressData.country,
            vat_number: addressData.vat_number
          })
          .eq('id', existingAddress.id)
          .select()
          .single()
      : await supabase
          .from('billing_addresses')
          .insert(addressData)
          .select()
          .single()

    if (result.error) {
      // Handle race condition: if insert fails due to unique constraint, retry as update
      if (result.error.code === '23505') {
        const retryResult = await supabase
          .from('billing_addresses')
          .update({
            company_name: addressData.company_name,
            address_line1: addressData.address_line1,
            address_line2: addressData.address_line2,
            city: addressData.city,
            postal_code: addressData.postal_code,
            state: addressData.state,
            country: addressData.country,
            vat_number: addressData.vat_number
          })
          .eq('organization_id', profile.organization_id)
          .eq('is_default', true)
          .select()
          .single()

        if (retryResult.error) {
          console.error('Billing address retry error:', { message: retryResult.error.message, code: retryResult.error.code })
          return NextResponse.json({ success: false, error: 'Erreur lors de la mise a jour' }, { status: 500 })
        }

        return NextResponse.json({
          success: true,
          address: {
            id: retryResult.data.id,
            company: retryResult.data.company_name,
            address: retryResult.data.address_line1,
            addressLine2: retryResult.data.address_line2,
            city: retryResult.data.city,
            postalCode: retryResult.data.postal_code,
            state: retryResult.data.state,
            country: retryResult.data.country,
            vatNumber: retryResult.data.vat_number
          }
        })
      }

      console.error('Billing address update error:', { message: result.error.message, code: result.error.code })
      return NextResponse.json({ success: false, error: 'Erreur lors de la sauvegarde' }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      address: {
        id: result.data.id,
        company: result.data.company_name,
        address: result.data.address_line1,
        addressLine2: result.data.address_line2,
        city: result.data.city,
        postalCode: result.data.postal_code,
        state: result.data.state,
        country: result.data.country,
        vatNumber: result.data.vat_number
      }
    })
  } catch (error: unknown) {
    console.error('Billing address API error:', error)
    return NextResponse.json({ success: false, error: 'Erreur serveur' }, { status: 500 })
  }
}
