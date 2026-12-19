import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { renderToBuffer } from '@react-pdf/renderer'
import { QuotePDF, QuoteData, OrganizationData } from '@/lib/pdf/quote-template'

type Props = {
  params: Promise<{ uuid: string }>
}

export async function POST(request: NextRequest, { params }: Props) {
  try {
    const { uuid } = await params
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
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

    const { data: organization, error: orgError } = await supabase
      .from('organizations')
      .select('name, website, billing_email, billing_address')
      .eq('id', profile.organization_id)
      .single()

    if (orgError || !organization) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 404 }
      )
    }

    const { data: quote, error: fetchError } = await supabase
      .from('quotes')
      .select(`
        quote_number,
        name,
        recipient_name,
        recipient_company,
        recipient_email,
        recipient_address,
        quote_date,
        valid_until,
        introduction,
        terms,
        subtotal,
        discount_amount,
        tax_amount,
        total,
        currency,
        quote_lines (
          name,
          description,
          quantity,
          unit_price,
          subtotal,
          tax_rate
        )
      `)
      .eq('uuid', uuid)
      .eq('organization_id', profile.organization_id)
      .is('deleted_at', null)
      .single()

    if (fetchError || !quote) {
      return NextResponse.json(
        { success: false, message: 'Devis non trouve' },
        { status: 404 }
      )
    }

    const quoteData: QuoteData = {
      quote_number: quote.quote_number,
      name: quote.name,
      recipient_name: quote.recipient_name,
      recipient_company: quote.recipient_company,
      recipient_email: quote.recipient_email,
      recipient_address: quote.recipient_address,
      quote_date: quote.quote_date,
      valid_until: quote.valid_until,
      introduction: quote.introduction,
      terms: quote.terms,
      subtotal: quote.subtotal,
      discount_amount: quote.discount_amount,
      tax_amount: quote.tax_amount,
      total: quote.total,
      currency: quote.currency,
      quote_lines: quote.quote_lines || [],
    }

    const orgData: OrganizationData = {
      name: organization.name,
      website: organization.website,
      billing_email: organization.billing_email,
      billing_address: organization.billing_address,
    }

    const pdfBuffer = await renderToBuffer(
      QuotePDF({ quote: quoteData, organization: orgData })
    )

    const filename = `devis-${quote.quote_number.replace(/[^a-zA-Z0-9-]/g, '_')}.pdf`

    const uint8Array = new Uint8Array(pdfBuffer)

    return new NextResponse(uint8Array, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Content-Length': uint8Array.length.toString(),
      },
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erreur serveur'
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest, { params }: Props) {
  return POST(request, { params })
}
