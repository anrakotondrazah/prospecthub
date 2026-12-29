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

interface SharedLeadRpcResult {
  id: number
  organizations_count: number
}

/**
 * Detect if a lead is shared with other organizations and link it to shared_leads.
 * Uses hashed emails/phones for RGPD compliance.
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
    // 1. Check if shared_lead exists for this email
    const { data, error: findError } = await supabase
      .rpc('find_shared_lead_by_email', { p_email: lead.email })
      .maybeSingle()
    const existing = data as SharedLeadRpcResult | null

    if (findError) {
      console.error('Error finding shared lead:', findError)
      return { isShared: false, sharedLeadId: null, organizationsCount: 0 }
    }

    if (existing) {
      // 2. Link this org to the existing shared_lead
      const { error: linkError } = await supabase
        .from('shared_leads_organizations')
        .upsert(
          {
            shared_lead_id: existing.id,
            organization_id: organizationId,
            lead_id: lead.id,
          },
          { onConflict: 'shared_lead_id,organization_id' }
        )

      if (linkError) {
        console.error('Error linking shared lead:', linkError)
      }

      // 3. Increment organizations_count
      const newCount = existing.organizations_count + 1
      await supabase
        .from('shared_leads')
        .update({
          organizations_count: newCount,
          last_seen_at: new Date().toISOString(),
        })
        .eq('id', existing.id)

      return {
        isShared: newCount > 1,
        sharedLeadId: existing.id,
        organizationsCount: newCount,
      }
    }

    // 4. Create new shared_lead entry
    const { data: newSharedData, error: createError } = await supabase
      .rpc('create_shared_lead', {
        p_email: lead.email,
        p_phone: lead.phone,
      })
      .maybeSingle()
    const newShared = newSharedData as SharedLeadRpcResult | null

    if (createError) {
      console.error('Error creating shared lead:', createError)
      return { isShared: false, sharedLeadId: null, organizationsCount: 0 }
    }

    if (newShared) {
      // 5. Link the new shared_lead to this org
      await supabase.from('shared_leads_organizations').insert({
        shared_lead_id: newShared.id,
        organization_id: organizationId,
        lead_id: lead.id,
      })
    }

    return {
      isShared: false,
      sharedLeadId: newShared?.id ?? null,
      organizationsCount: 1,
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
