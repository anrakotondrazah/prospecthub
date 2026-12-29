import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { findExistingLead, updateLeadContact, findExistingCompanies } from '@/lib/leads/deduplication'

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

    const MAX_IMPORT_SIZE = 1000
    if (leads.length > MAX_IMPORT_SIZE) {
      return NextResponse.json(
        { success: false, message: `Maximum ${MAX_IMPORT_SIZE} leads par import` },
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

    // Check existing companies and create missing ones (case-insensitive)
    let companyNameToId = new Map<string, number>()
    if (uniqueCompanies.size > 0) {
      const companyNames = Array.from(uniqueCompanies.values()).map(c => c.name)

      // Get existing companies with case-insensitive matching
      companyNameToId = await findExistingCompanies(supabase, companyNames, orgId)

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
        const { data: newCompanies, error: companyError } = await supabase
          .from('companies')
          .insert(missingCompanies)
          .select('id, name')

        if (companyError) {
          errors.push(`Erreur creation entreprises: ${companyError.message}`)
        }

        if (newCompanies) {
          for (const company of newCompanies) {
            companyNameToId.set(company.name.toLowerCase().trim(), company.id)
          }
        }
      }
    }

    // Process leads with deduplication
    let createdCount = 0
    let updatedCount = 0
    const insertErrors: string[] = []
    const updateLogs: string[] = []

    for (let i = 0; i < validLeads.length; i++) {
      const lead = validLeads[i]
      const lineNum = i + 1

      try {
        // Check if lead already exists (by name + company, case-insensitive)
        const existingLead = await findExistingLead(
          supabase,
          lead.first_name,
          lead.last_name,
          lead.company_name,
          orgId
        )

        if (existingLead) {
          // Lead exists - update phone/email if different
          const result = await updateLeadContact(
            supabase,
            existingLead.id,
            orgId,
            lead.phone,
            lead.email,
            existingLead.phone,
            existingLead.email
          )

          if (result.updated) {
            updatedCount++
            updateLogs.push(`Ligne ${lineNum}: Lead ${existingLead.id} mis a jour (${result.changes.join(', ')})`)
          }
        } else {
          // New lead - insert
          const insertData = {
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
          }

          const { data, error: insertError } = await supabase
            .from('leads')
            .upsert(insertData, {
              onConflict: 'organization_id,email',
              ignoreDuplicates: false,
            })
            .select('id')

          if (insertError) {
            insertErrors.push(`Ligne ${lineNum}: ${insertError.message}`)
          } else if (data?.length) {
            createdCount++
          }
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Erreur inconnue'
        insertErrors.push(`Ligne ${lineNum}: ${message}`)
      }
    }

    return NextResponse.json({
      success: true,
      imported: createdCount,
      updated: updatedCount,
      errors: errors.length + insertErrors.length,
      details: {
        validation_errors: errors,
        insert_errors: insertErrors,
        update_logs: updateLogs,
      },
    })
  } catch {
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
