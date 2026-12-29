import { SupabaseClient } from '@supabase/supabase-js'

/**
 * Escape ILIKE wildcards (% and _) for literal matching
 */
function escapeILike(value: string): string {
  return value.replace(/[%_\\]/g, '\\$&')
}

interface ExistingLead {
  id: number
  first_name: string | null
  last_name: string | null
  company_name: string | null
  email: string | null
  phone: string | null
}

interface UpdateResult {
  updated: boolean
  changes: string[]
}

/**
 * Find an existing lead by matching first_name + last_name + company_name
 * Uses case-insensitive comparison with LOWER()
 */
export async function findExistingLead(
  supabase: SupabaseClient,
  firstName: string | undefined,
  lastName: string | undefined,
  companyName: string | undefined,
  organizationId: string
): Promise<ExistingLead | null> {
  // Need at least one identifier to match
  if (!firstName && !lastName && !companyName) {
    return null
  }

  // Build query with case-insensitive matching
  let query = supabase
    .from('leads')
    .select('id, first_name, last_name, company_name, email, phone')
    .eq('organization_id', organizationId)

  // Match on normalized values (case-insensitive, with escaped wildcards)
  if (firstName) {
    query = query.ilike('first_name', escapeILike(firstName.trim()))
  } else {
    query = query.is('first_name', null)
  }

  if (lastName) {
    query = query.ilike('last_name', escapeILike(lastName.trim()))
  } else {
    query = query.is('last_name', null)
  }

  if (companyName) {
    query = query.ilike('company_name', escapeILike(companyName.trim()))
  } else {
    query = query.is('company_name', null)
  }

  const { data, error } = await query.limit(1).single()

  if (error) {
    // PGRST116 = no rows found, which is expected
    if (error.code === 'PGRST116') {
      return null
    }
    // Propagate other errors to caller
    throw new Error(`Failed to find existing lead: ${error.message}`)
  }

  if (!data) {
    return null
  }

  return data as ExistingLead
}

/**
 * Update lead contact info (phone and/or email) if different
 * Returns what was updated for tracking
 * @param organizationId - Required for security: ensures update only affects leads in the same org
 */
export async function updateLeadContact(
  supabase: SupabaseClient,
  leadId: number,
  organizationId: string,
  newPhone: string | undefined,
  newEmail: string | undefined,
  existingPhone: string | null,
  existingEmail: string | null
): Promise<UpdateResult> {
  const updates: Record<string, string> = {}
  const changes: string[] = []

  // Check if phone needs update
  if (newPhone && newPhone !== existingPhone) {
    updates.phone = newPhone
    changes.push(`phone: ${existingPhone || 'null'} -> ${newPhone}`)
  }

  // Check if email needs update
  if (newEmail) {
    const normalizedNew = newEmail.trim().toLowerCase()
    const normalizedExisting = existingEmail?.trim().toLowerCase() || null
    if (normalizedNew !== normalizedExisting) {
      updates.email = normalizedNew
      changes.push(`email: ${existingEmail || 'null'} -> ${normalizedNew}`)
    }
  }

  // No changes needed
  if (Object.keys(updates).length === 0) {
    return { updated: false, changes: [] }
  }

  // Add updated_at timestamp
  updates.updated_at = new Date().toISOString()

  const { error } = await supabase
    .from('leads')
    .update(updates)
    .eq('id', leadId)
    .eq('organization_id', organizationId)

  if (error) {
    throw new Error(`Failed to update lead ${leadId}: ${error.message}`)
  }

  return { updated: true, changes }
}

/**
 * Find existing companies with case-insensitive matching
 * Fixes the case sensitivity bug in original code
 */
export async function findExistingCompanies(
  supabase: SupabaseClient,
  companyNames: string[],
  organizationId: string
): Promise<Map<string, number>> {
  const companyNameToId = new Map<string, number>()

  if (companyNames.length === 0) {
    return companyNameToId
  }

  // Use ILIKE for case-insensitive matching with escaped wildcards
  // We need to query each name individually for proper case-insensitive match
  for (const name of companyNames) {
    const { data } = await supabase
      .from('companies')
      .select('id, name')
      .eq('organization_id', organizationId)
      .ilike('name', escapeILike(name.trim()))
      .limit(1)
      .single()

    if (data) {
      companyNameToId.set(name.toLowerCase().trim(), data.id)
    }
  }

  return companyNameToId
}
