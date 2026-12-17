import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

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

    const { data: organization, error: fetchError } = await supabase
      .from('organizations')
      .select(`
        id,
        name,
        slug,
        domain,
        logo_url,
        website,
        industry,
        company_size,
        country,
        timezone,
        locale,
        currency,
        billing_email,
        fiscal_year_start,
        description
      `)
      .eq('id', profile.organization_id)
      .single()

    if (fetchError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation de l\'organisation' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      organization: {
        ...organization,
        size: organization.company_size,
      },
    })
  } catch (error: unknown) {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id, role:roles(code)')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    const roleData = profile.role as { code: string } | { code: string }[] | null
    const roleCode = Array.isArray(roleData) ? roleData[0]?.code : roleData?.code
    if (roleCode === 'viewer' || roleCode === 'sales') {
      return NextResponse.json(
        { success: false, message: 'Acces refuse - permissions insuffisantes' },
        { status: 403 }
      )
    }

    const body = await request.json()

    const { error: updateError } = await supabase
      .from('organizations')
      .update({
        name: body.name?.trim() || undefined,
        domain: body.domain?.trim() || undefined,
        industry: body.industry || undefined,
        company_size: body.size || undefined,
        fiscal_year_start: body.fiscalYearStart ? parseInt(body.fiscalYearStart, 10) : undefined,
        description: body.description?.trim() || undefined,
        updated_at: new Date().toISOString(),
      })
      .eq('id', profile.organization_id)

    if (updateError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la mise a jour' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, message: 'Organisation mise a jour' })
  } catch (error: unknown) {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
