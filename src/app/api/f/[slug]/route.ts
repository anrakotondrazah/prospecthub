import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// GET - Fetch form config for public display (no auth required)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const supabase = await createClient()
    const { slug } = await params

    // Fetch published form by slug (no auth required)
    const { data: form, error: fetchError } = await supabase
      .from('forms')
      .select('id, uuid, name, description, fields, settings, organization_id')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()

    if (fetchError || !form) {
      return NextResponse.json(
        { success: false, message: 'Formulaire non trouve ou non publie' },
        { status: 404 }
      )
    }

    // Return only necessary fields (no internal IDs in public API)
    return NextResponse.json({
      success: true,
      form: {
        uuid: form.uuid,
        name: form.name,
        description: form.description,
        fields: form.fields,
        settings: form.settings,
      },
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// POST - Submit form (create lead if email present, no auth required)
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const supabase = await createClient()
    const { slug } = await params

    // Fetch published form by slug
    const { data: form, error: fetchError } = await supabase
      .from('forms')
      .select('id, uuid, name, fields, organization_id')
      .eq('slug', slug)
      .eq('status', 'published')
      .single()

    if (fetchError || !form) {
      return NextResponse.json(
        { success: false, message: 'Formulaire non trouve ou non publie' },
        { status: 404 }
      )
    }

    // Parse request body
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide' },
        { status: 400 }
      )
    }

    const { data, source_url } = body

    if (!data || typeof data !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Donnees du formulaire manquantes' },
        { status: 400 }
      )
    }

    // Limit data size to prevent DoS (50KB max)
    const MAX_DATA_SIZE = 50 * 1024
    if (JSON.stringify(data).length > MAX_DATA_SIZE) {
      return NextResponse.json(
        { success: false, message: 'Donnees trop volumineuses' },
        { status: 413 }
      )
    }

    // Validate required fields with type-safe parsing
    const fields = form.fields as unknown[]
    const requiredFields = fields
      .filter((f): f is { name: string; required?: boolean } =>
        typeof f === 'object' && f !== null && 'name' in f && typeof (f as Record<string, unknown>).name === 'string'
      )
      .filter(field => field.required)
      .map(field => field.name)

    for (const fieldName of requiredFields) {
      if (!data[fieldName] || (typeof data[fieldName] === 'string' && data[fieldName].trim() === '')) {
        return NextResponse.json(
          { success: false, message: `Champ requis manquant: ${fieldName}` },
          { status: 400 }
        )
      }
    }

    // Extract IP and User-Agent for tracking
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ||
               request.headers.get('x-real-ip') ||
               'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'

    // Check if email is present in submission data
    const rawEmail = data.email || data.Email || data.EMAIL
    let leadId: number | null = null

    // Validate email format properly
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const email = typeof rawEmail === 'string' && emailRegex.test(rawEmail) ? rawEmail : null

    if (email) {
      // Try to find existing lead by email
      const { data: existingLead } = await supabase
        .from('leads')
        .select('id')
        .eq('organization_id', form.organization_id)
        .eq('email', email)
        .single()

      if (existingLead) {
        leadId = existingLead.id
      } else {
        // Create new lead
        const leadData: Record<string, unknown> = {
          organization_id: form.organization_id,
          email,
          source: 'form',
          status: 'new',
        }

        // Map common fields from form data to lead (with length limits)
        const sanitize = (val: unknown, maxLen: number): string | undefined => {
          if (!val || typeof val !== 'string') return undefined
          return val.trim().substring(0, maxLen) || undefined
        }

        const firstName = sanitize(data.first_name || data.firstName || data.prenom, 100)
        if (firstName) leadData.first_name = firstName

        const lastName = sanitize(data.last_name || data.lastName || data.nom, 100)
        if (lastName) leadData.last_name = lastName

        const phone = sanitize(data.phone || data.telephone, 20)
        if (phone) leadData.phone = phone

        const company = sanitize(data.company || data.entreprise, 200)
        if (company) leadData.company = company

        const jobTitle = sanitize(data.job_title || data.poste, 100)
        if (jobTitle) leadData.job_title = jobTitle

        const { data: newLead, error: leadError } = await supabase
          .from('leads')
          .insert(leadData)
          .select('id')
          .single()

        if (!leadError && newLead) {
          leadId = newLead.id
        }
      }
    }

    // Insert form submission
    const { data: submission, error: insertError } = await supabase
      .from('form_submissions')
      .insert({
        form_id: form.id,
        organization_id: form.organization_id,
        data,
        lead_id: leadId,
        source_url: source_url || null,
        ip_address: ip.substring(0, 45), // Limit to column size
        user_agent: userAgent.substring(0, 500), // Reasonable limit
      })
      .select('uuid')
      .single()

    if (insertError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la soumission du formulaire' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Formulaire soumis avec succes',
      submission_uuid: submission.uuid,
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
