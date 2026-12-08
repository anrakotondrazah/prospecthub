import { createClient } from '@/lib/supabase/server'
import { createHubSpotClient } from '@/lib/hubspot'
import type { HubSpotContact } from '@/lib/hubspot'
import { NextResponse } from 'next/server'

interface HubSpotConfig {
  accessToken: string
  portalId?: string
  enabled: boolean
}

interface OrganizationSettings {
  integrations?: {
    hubspot?: HubSpotConfig
  }
  [key: string]: unknown
}

interface LeadInsert {
  organization_id: number
  email: string
  first_name: string | null
  last_name: string | null
  phone: string | null
  company_name: string | null
  source: string
  source_detail: string
  custom_fields: {
    hubspot_contact_id: string
    hubspot_synced_at: string
    hubspot_created_at: string
    hubspot_updated_at: string
  }
  created_by: string
  updated_at: string
}

/**
 * POST - Sync contacts HubSpot vers leads ProspectHub
 */
export async function POST() {
  try {
    const supabase = await createClient()

    // Verifier session utilisateur
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
    }

    // Recuperer organization_id du profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation introuvable' },
        { status: 404 }
      )
    }

    // Recuperer settings de l'organisation
    const { data: organization, error: orgError } = await supabase
      .from('organizations')
      .select('settings')
      .eq('id', profile.organization_id)
      .single()

    if (orgError) {
      console.error('Organization fetch error:', orgError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation de la configuration' },
        { status: 500 }
      )
    }

    const settings = (organization?.settings || {}) as OrganizationSettings
    const hubspotConfig = settings.integrations?.hubspot

    if (!hubspotConfig || !hubspotConfig.accessToken) {
      return NextResponse.json(
        { success: false, message: 'Configuration HubSpot manquante' },
        { status: 400 }
      )
    }

    if (!hubspotConfig.enabled) {
      return NextResponse.json(
        { success: false, message: 'Integration HubSpot desactivee' },
        { status: 400 }
      )
    }

    // Creer client HubSpot
    const client = createHubSpotClient(hubspotConfig)

    // Recuperer tous les contacts (avec pagination et safeguard anti-loop P1-6)
    const allContacts: HubSpotContact[] = []
    const MAX_PAGES = 100 // Max 10,000 contacts par sync
    let hasMore = true
    let after: string | undefined
    let pageCount = 0

    while (hasMore && pageCount < MAX_PAGES) {
      pageCount++
      const result = await client.getContacts(100, after)

      if (!result.success || !result.data) {
        return NextResponse.json(
          {
            success: false,
            message: result.error || 'Erreur lors de la recuperation des contacts',
          },
          { status: 400 }
        )
      }

      allContacts.push(...result.data.results)

      // Verifier si il y a une page suivante
      if (result.data.paging?.next?.after) {
        after = result.data.paging.next.after
      } else {
        hasMore = false
      }
    }

    // Warning si limite atteinte
    const limitReached = pageCount >= MAX_PAGES

    // Stats de synchronisation
    let created = 0
    let updated = 0
    const errors: string[] = []

    // Synchroniser chaque contact
    for (const contact of allContacts) {
      try {
        // Skip contacts sans email ou email invalide (P1-3 FIX)
        if (!contact.email || contact.email.trim() === '') {
          errors.push(`Contact ${contact.id} sans email, ignore`)
          continue
        }

        // Validation basique format email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(contact.email)) {
          errors.push(`Contact ${contact.id} email invalide: ${contact.email.slice(0, 20)}...`)
          continue
        }

        // Verifier si le lead existe deja (meme email dans la meme org)
        const { data: existingLead } = await supabase
          .from('leads')
          .select('id, email')
          .eq('organization_id', profile.organization_id)
          .eq('email', contact.email)
          .maybeSingle()

        const leadData: LeadInsert = {
          organization_id: profile.organization_id,
          email: contact.email,
          first_name: contact.firstname || null,
          last_name: contact.lastname || null,
          phone: contact.phone || null,
          company_name: contact.company || null,
          source: 'hubspot',
          source_detail: `Sync HubSpot - Contact ID: ${contact.id}`,
          custom_fields: {
            hubspot_contact_id: contact.id,
            hubspot_synced_at: new Date().toISOString(),
            hubspot_created_at: contact.createdAt,
            hubspot_updated_at: contact.updatedAt,
          },
          created_by: user.id,
          updated_at: new Date().toISOString(),
        }

        if (existingLead) {
          // Update lead existant
          const { error: updateError } = await supabase
            .from('leads')
            .update({
              first_name: leadData.first_name,
              last_name: leadData.last_name,
              phone: leadData.phone,
              company_name: leadData.company_name,
              custom_fields: leadData.custom_fields,
              updated_at: leadData.updated_at,
            })
            .eq('id', existingLead.id)

          if (updateError) {
            console.error(`Error updating lead ${existingLead.id}:`, updateError)
            errors.push(`Erreur MAJ lead ${contact.email}: ${updateError.message}`)
          } else {
            updated++
          }
        } else {
          // Creer nouveau lead
          const { error: insertError } = await supabase
            .from('leads')
            .insert(leadData)

          if (insertError) {
            console.error(`Error inserting lead for ${contact.email}:`, insertError)
            errors.push(`Erreur creation lead ${contact.email}: ${insertError.message}`)
          } else {
            created++
          }
        }
      } catch (error: unknown) {
        const errorMsg = error instanceof Error ? error.message : String(error)
        console.error(`Error processing contact ${contact.id}:`, error)
        errors.push(`Contact ${contact.id}: ${errorMsg}`)
      }
    }

    return NextResponse.json({
      success: true,
      stats: {
        total: allContacts.length,
        created,
        updated,
        errors: errors.length,
        limitReached,
      },
      errors: errors.length > 0 ? errors.slice(0, 20) : undefined,
    })
  } catch (error: unknown) {
    console.error('HubSpot sync error:', error)

    // Erreur de validation Zod (token invalide)
    if (error instanceof Error && error.message.includes('Access token')) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
