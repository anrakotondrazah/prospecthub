import type { SupabaseClient } from '@supabase/supabase-js'

export interface SharedLeadDetection {
  isShared: boolean
  sharedLeadId: number | null
  organizationsCount: number
}

export interface LeadForDetection {
  id: number
  email: string | null
  phone: string | null
}

interface LinkLeadRpcResult {
  shared_lead_id: number
  organizations_count: number
  is_new: boolean
}

/**
 * Detect if a lead is shared with other organizations and link it to shared_leads.
 * Uses atomic SQL function for counter integrity.
 * Requires service_role client for security.
 */
export async function detectAndLinkSharedLead(
  supabase: SupabaseClient,
  lead: LeadForDetection,
  organizationId: number
): Promise<SharedLeadDetection> {
  if (!lead.email) {
    return { isShared: false, sharedLeadId: null, organizationsCount: 0 }
  }

  try {
    // Use atomic function that handles creation, linking, and counter update
    const { data, error } = await supabase
      .rpc('link_lead_to_shared', {
        p_lead_id: lead.id,
        p_organization_id: organizationId,
        p_email: lead.email,
        p_phone: lead.phone,
      })
      .maybeSingle()

    if (error) {
      console.error('Error linking shared lead:', error)
      return { isShared: false, sharedLeadId: null, organizationsCount: 0 }
    }

    const result = data as LinkLeadRpcResult | null
    if (!result) {
      return { isShared: false, sharedLeadId: null, organizationsCount: 0 }
    }

    return {
      isShared: result.organizations_count > 1,
      sharedLeadId: result.shared_lead_id,
      organizationsCount: result.organizations_count,
    }
  } catch (error) {
    console.error('Unexpected error in detectAndLinkSharedLead:', error)
    return { isShared: false, sharedLeadId: null, organizationsCount: 0 }
  }
}

/**
 * Batch detect shared leads for multiple leads at once.
 * More efficient for imports with many leads.
 */
export async function detectAndLinkSharedLeadsBatch(
  supabase: SupabaseClient,
  leads: LeadForDetection[],
  organizationId: number
): Promise<Map<number, SharedLeadDetection>> {
  const results = new Map<number, SharedLeadDetection>()

  // Process in parallel with concurrency limit
  const CONCURRENCY = 10
  for (let i = 0; i < leads.length; i += CONCURRENCY) {
    const batch = leads.slice(i, i + CONCURRENCY)
    const promises = batch.map(async (lead) => {
      const result = await detectAndLinkSharedLead(supabase, lead, organizationId)
      results.set(lead.id, result)
    })
    await Promise.all(promises)
  }

  return results
}

/**
 * Get shared info for a single lead by its ID.
 */
export async function getLeadSharedInfo(
  supabase: SupabaseClient,
  leadId: number
): Promise<SharedLeadDetection | null> {
  const { data, error } = await supabase
    .from('shared_leads_organizations')
    .select(
      `
      shared_lead:shared_leads(
        id,
        organizations_count,
        first_seen_at,
        quality_score
      )
    `
    )
    .eq('lead_id', leadId)
    .maybeSingle()

  if (error || !data?.shared_lead) {
    return null
  }

  // shared_lead is returned as object from .maybeSingle() with nested select
  const sharedLead = data.shared_lead as unknown as {
    id: number
    organizations_count: number
  }

  return {
    isShared: sharedLead.organizations_count > 1,
    sharedLeadId: sharedLead.id,
    organizationsCount: sharedLead.organizations_count,
  }
}
