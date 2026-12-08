import { createClient } from '@/lib/supabase/server'
import { createHubSpotClient } from '@/lib/hubspot'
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

/**
 * POST - Test connexion HubSpot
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

    // Creer client HubSpot et tester connexion
    const client = createHubSpotClient(hubspotConfig)
    const result = await client.testConnection()

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: result.error || 'Echec du test de connexion' },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Connexion HubSpot reussie',
    })
  } catch (error: unknown) {
    console.error('HubSpot test error:', error)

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
