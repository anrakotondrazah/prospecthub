import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'
import { after } from 'next/server'
import { detectAndLinkSharedLeadsBatch } from '@/lib/leads/shared-detection'

interface LeadImportData {
  first_name?: string
  last_name?: string
  email?: string
  phone?: string
  company_name?: string
  company_siret?: string
  address_city?: string
  address_postal_code?: string
  source?: string
}

function validateEmail(email: string): boolean {
  if (!email) return false
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function validatePhone(phone: string): boolean {
  if (!phone) return false
  const cleanPhone = phone.replace(/[\s.-]/g, '')
  return cleanPhone.length >= 10 && /^\+?[\d]+$/.test(cleanPhone)
}

function normalizePhone(phone: string): string {
  return phone.replace(/[\s.-]/g, '')
}

function validateLead(lead: LeadImportData): { valid: boolean; error?: string } {
  if (!lead.first_name && !lead.last_name && !lead.company_name) {
    return { valid: false, error: 'Au moins un nom ou entreprise requis' }
  }

  if (lead.email && !validateEmail(lead.email)) {
    return { valid: false, error: 'Format d\'email invalide' }
  }

  if (lead.phone && !validatePhone(lead.phone)) {
    return { valid: false, error: 'Format de téléphone invalide' }
  }

  return { valid: true }
}

/**
 * Import leads from CSV
 *
 * IMPORTANT: This import is PARTIALLY ATOMIC by design:
 * - Validation errors are collected and skipped (partial success)
 * - Inserts are done in batches of 50
 * - If a batch fails, only that batch is lost (not rolled back)
 * - Other batches continue to be inserted
 *
 * This allows maximum data recovery in case of errors.
 * The response includes detailed error reports for failed validations and batches.
 */
export async function POST(request: Request) {
  try {
    const supabase = await createClient()

    // Auth check
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
    }

    // Get organization_id and role
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id, role:roles(code)')
      .eq('id', user.id)
      .single()

    // RBAC: Viewer cannot import leads
    const roleData = profile?.role as { code: string } | { code: string }[] | null
    const roleCode = Array.isArray(roleData) ? roleData[0]?.code : roleData?.code
    if (roleCode === 'viewer') {
      return NextResponse.json(
        { success: false, message: 'Acces refuse - role viewer ne peut pas importer de leads' },
        { status: 403 }
      )
    }

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    const orgId = profile.organization_id

    // Parse request body
    const body = await request.json()
    const { leads } = body as { leads: LeadImportData[] }

    if (!Array.isArray(leads) || leads.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Aucune donnee a importer' },
        { status: 400 }
      )
    }

    // Validate and prepare leads for insertion
    const validLeads: LeadImportData[] = []
    const errors: string[] = []

    for (let i = 0; i < leads.length; i++) {
      const lead = leads[i]
      const validation = validateLead(lead)

      if (!validation.valid) {
        errors.push(`Ligne ${i + 1}: ${validation.error}`)
        continue
      }

      validLeads.push({
        ...lead,
        phone: lead.phone ? normalizePhone(lead.phone) : undefined,
      })
    }

    // Create companies for unique company_name values
    const uniqueCompanies = new Map<string, { name: string; siret?: string; city?: string; postal_code?: string }>()
    for (const lead of validLeads) {
      if (lead.company_name) {
        const key = lead.company_name.toLowerCase().trim()
        if (!uniqueCompanies.has(key)) {
          uniqueCompanies.set(key, {
            name: lead.company_name.trim(),
            siret: lead.company_siret || undefined,
            city: lead.address_city || undefined,
            postal_code: lead.address_postal_code || undefined,
          })
        }
      }
    }

    // Check existing companies and create missing ones
    const companyNameToId = new Map<string, number>()
    if (uniqueCompanies.size > 0) {
      const companyNames = Array.from(uniqueCompanies.values()).map(c => c.name)

      // Get existing companies
      const { data: existingCompanies } = await supabase
        .from('companies')
        .select('id, name')
        .eq('organization_id', orgId)
        .in('name', companyNames)

      if (existingCompanies) {
        for (const company of existingCompanies) {
          companyNameToId.set(company.name.toLowerCase().trim(), company.id)
        }
      }

      // Create missing companies with organization_id
      const missingCompanies = Array.from(uniqueCompanies.entries())
        .filter(([key]) => !companyNameToId.has(key))
        .map(([, company]) => ({
          organization_id: orgId,
          owner_id: user.id,
          name: company.name,
          siret: company.siret || null,
          address_city: company.city || null,
          address_postal_code: company.postal_code || null,
          type: 'prospect' as const,
          address_country: 'FR',
        }))

      if (missingCompanies.length > 0) {
        const { data: newCompanies } = await supabase
          .from('companies')
          .insert(missingCompanies)
          .select('id, name')

        if (newCompanies) {
          for (const company of newCompanies) {
            companyNameToId.set(company.name.toLowerCase().trim(), company.id)
          }
        }
      }
    }

    // Insert leads in batches of 50
    const BATCH_SIZE = 50
    let successCount = 0
    const insertErrors: string[] = []
    const allInsertedLeads: { id: number; email: string | null; phone: string | null }[] = []

    for (let i = 0; i < validLeads.length; i += BATCH_SIZE) {
      const batch = validLeads.slice(i, i + BATCH_SIZE)
      const insertData = batch.map(lead => ({
        organization_id: orgId,
        owner_id: user.id,
        first_name: lead.first_name || null,
        last_name: lead.last_name || null,
        email: lead.email ? lead.email.trim().toLowerCase() : null,
        phone: lead.phone || null,
        company_name: lead.company_name || null,
        company_siret: lead.company_siret || null,
        address_city: lead.address_city || null,
        address_postal_code: lead.address_postal_code || null,
        source: lead.source || 'import_csv',
        status: 'new',
        score: 0,
        is_hot: false,
      }))

      // Use upsert with ignoreDuplicates to handle existing emails gracefully
      // This allows the batch to continue even if some emails already exist
      // Select email and phone too for shared leads detection (index may shift with ignoreDuplicates)
      const { data, error: insertError } = await supabase
        .from('leads')
        .upsert(insertData, {
          onConflict: 'organization_id,email',
          ignoreDuplicates: true,
        })
        .select('id, email, phone')

      if (insertError) {
        // If upsert fails (non-duplicate error), try individual inserts
        let batchSuccess = 0
        const retryErrors: string[] = []
        const retryInserted: { id: number; email: string | null; phone: string | null }[] = []
        for (const lead of insertData) {
          const { data: singleData, error: singleError } = await supabase
            .from('leads')
            .upsert(lead, { onConflict: 'organization_id,email', ignoreDuplicates: true })
            .select('id, email, phone')
          if (singleError) {
            retryErrors.push('Erreur lors de l\'insertion d\'une ligne')
          } else if (singleData?.length) {
            batchSuccess++
            retryInserted.push({
              id: singleData[0].id,
              email: singleData[0].email || null,
              phone: singleData[0].phone || null,
            })
          }
        }
        if (retryErrors.length > 0) {
          const preview = retryErrors.slice(0, 3).join(', ')
          const suffix = retryErrors.length > 3 ? `... (+${retryErrors.length - 3})` : ''
          insertErrors.push(`Batch ${Math.floor(i / BATCH_SIZE) + 1}: ${retryErrors.length} failed - ${preview}${suffix}`)
        }
        successCount += batchSuccess
        // Detect shared leads for retry-inserted leads too
        if (retryInserted.length > 0) {
          allInsertedLeads.push(...retryInserted)
        }
        continue
      }

      successCount += data?.length || 0

      // Collect all successfully inserted leads for detection
      if (data && data.length > 0) {
        const leadsForDetection = data.map((inserted) => ({
          id: inserted.id,
          email: inserted.email || null,
          phone: inserted.phone || null,
        }))
        allInsertedLeads.push(...leadsForDetection)
      }
    }

    // Schedule shared leads detection after response is sent
    // Using after() ensures this runs even on serverless (Vercel)
    // Must use admin client since link_lead_to_shared requires service_role
    if (allInsertedLeads.length > 0) {
      after(async () => {
        try {
          const adminClient = createAdminClient()
          await detectAndLinkSharedLeadsBatch(adminClient, allInsertedLeads, orgId)
        } catch (err) {
          console.error('Error detecting shared leads:', err)
        }
      })
    }

    return NextResponse.json({
      success: true,
      imported: successCount,
      errors: errors.length + insertErrors.length,
      details: {
        validation_errors: errors,
        insert_errors: insertErrors,
      },
    })
  } catch (error: unknown) {
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
