import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'
import { onLeadCreated, onFormSubmitted } from '@/lib/automations/trigger-hooks'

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

    // Limit data size to prevent DoS (50KB max, measured in UTF-8 bytes)
    const MAX_DATA_SIZE = 50 * 1024
    const serializedData = JSON.stringify(data)
    if (Buffer.byteLength(serializedData, 'utf8') > MAX_DATA_SIZE) {
      return NextResponse.json(
        { success: false, message: 'Donnees trop volumineuses' },
        { status: 413 }
      )
    }

    // Type guard for form fields
    type FormFieldDef = { name: string; type?: string; required?: boolean }
    const isValidField = (f: unknown): f is FormFieldDef =>
      typeof f === 'object' && f !== null && 'name' in f && typeof (f as Record<string, unknown>).name === 'string'

    // Parse fields with type safety
    const fields = (form.fields as unknown[]).filter(isValidField)

    // Validate required fields
    const requiredFields = fields.filter(field => field.required)

    for (const field of requiredFields) {
      const value = data[field.name]
      // Reject missing or empty string
      if (value === undefined || value === null || (typeof value === 'string' && value.trim() === '')) {
        return NextResponse.json(
          { success: false, message: `Champ requis manquant: ${field.name}` },
          { status: 400 }
        )
      }
      // Reject empty arrays for checkbox fields
      if (Array.isArray(value) && value.length === 0) {
        return NextResponse.json(
          { success: false, message: `Champ requis manquant: ${field.name}` },
          { status: 400 }
        )
      }
    }

    // Extract IP and User-Agent for tracking
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ||
               request.headers.get('x-real-ip') ||
               'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'

    // Find email field by type in form definition, with fallback to common names
    const emailField = fields.find(f => f.type === 'email')
    const emailFieldName = emailField?.name
    const rawEmail = emailFieldName ? data[emailFieldName] : (data.email || data.Email || data.EMAIL)
    let leadId: number | null = null

    // Validate email format - reject invalid non-empty email with 400
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (rawEmail !== undefined && rawEmail !== null && rawEmail !== '') {
      // Reject non-string email values
      if (typeof rawEmail !== 'string') {
        return NextResponse.json(
          { success: false, message: 'Adresse email invalide (format incorrect)' },
          { status: 400 }
        )
      }
      if (rawEmail.trim() !== '' && !emailRegex.test(rawEmail)) {
        return NextResponse.json(
          { success: false, message: 'Adresse email invalide' },
          { status: 400 }
        )
      }
    }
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
        if (company) leadData.company_name = company

        const jobTitle = sanitize(data.job_title || data.poste, 100)
        if (jobTitle) leadData.job_title = jobTitle

        const { data: newLead, error: leadError } = await supabase
          .from('leads')
          .insert(leadData)
          .select('*')
          .single()

        if (!leadError && newLead) {
          leadId = newLead.id

          // Trigger lead_created automations (fire-and-forget)
          onLeadCreated(supabase, {
            id: newLead.id,
            organization_id: form.organization_id,
            first_name: newLead.first_name,
            last_name: newLead.last_name,
            email: newLead.email,
            phone: newLead.phone,
            company_name: newLead.company_name,
            source: newLead.source,
            status: newLead.status,
          }).catch(() => {})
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

    // Trigger form_submitted automations (fire-and-forget)
    onFormSubmitted(supabase, {
      id: 0, // Submission ID not available in select
      organization_id: form.organization_id,
      form_id: form.id,
      form_name: form.name,
      submission_data: data as Record<string, unknown>,
      source_url: source_url || undefined,
      lead_id: leadId || undefined,
    }).catch(() => {})

    return NextResponse.json({
      success: true,
      message: 'Formulaire soumis avec succès',
      submission_uuid: submission.uuid,
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
