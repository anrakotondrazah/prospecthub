import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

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
 * Masque une cle API en ne gardant que les 4 derniers caracteres
 */
function maskSecret(secret: string): string {
  if (!secret || secret.length <= 4) return '****'
  return '***' + secret.slice(-4)
}

/**
 * GET - Recuperer configuration HubSpot (secrets masques)
 */
export async function GET() {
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

    // Configuration par defaut si aucune config n'existe
    const defaultConfig: HubSpotConfig = {
      accessToken: '',
      portalId: '',
      enabled: false,
    }

    const config = hubspotConfig || defaultConfig

    // Masquer les secrets avant d'envoyer au client
    const maskedConfig = {
      ...config,
      accessToken: config.accessToken ? maskSecret(config.accessToken) : '',
    }

    return NextResponse.json({
      success: true,
      config: maskedConfig,
      hasAccessToken: !!config.accessToken,
    })
  } catch (error: unknown) {
    console.error('HubSpot config GET error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

/**
 * POST - Sauvegarder configuration HubSpot
 */
export async function POST(request: NextRequest) {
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

    // Recuperer organization_id et is_owner du profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id, is_owner')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation introuvable' },
        { status: 404 }
      )
    }

    // Seul le owner peut modifier la configuration
    if (!profile.is_owner) {
      return NextResponse.json(
        { success: false, message: 'Seul le proprietaire peut modifier cette configuration' },
        { status: 403 }
      )
    }

    // Parser et valider le body
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide' },
        { status: 400 }
      )
    }

    // Validation des champs
    const { accessToken, portalId, enabled } = body

    if (typeof enabled !== 'boolean') {
      return NextResponse.json(
        { success: false, message: 'Le champ "enabled" doit etre un booleen' },
        { status: 400 }
      )
    }

    // Recuperer settings actuels
    const { data: organization, error: fetchError } = await supabase
      .from('organizations')
      .select('settings')
      .eq('id', profile.organization_id)
      .single()

    if (fetchError) {
      console.error('Organization fetch error:', fetchError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation de la configuration' },
        { status: 500 }
      )
    }

    const currentSettings = (organization?.settings || {}) as OrganizationSettings
    const currentHubSpotConfig = currentSettings.integrations?.hubspot || {
      accessToken: '',
      portalId: '',
      enabled: false,
    }

    // Construire nouvelle config
    // Si accessToken est masque (commence par ***), on garde l'ancienne valeur
    const newConfig: HubSpotConfig = {
      accessToken:
        typeof accessToken === 'string' && accessToken && !accessToken.startsWith('***')
          ? accessToken
          : currentHubSpotConfig.accessToken,
      portalId:
        typeof portalId === 'string' && portalId
          ? portalId
          : currentHubSpotConfig.portalId,
      enabled,
    }

    // Mettre a jour settings
    const updatedSettings: OrganizationSettings = {
      ...currentSettings,
      integrations: {
        ...currentSettings.integrations,
        hubspot: newConfig,
      },
    }

    // Sauvegarder dans la BDD
    const { error: updateError } = await supabase
      .from('organizations')
      .update({
        settings: updatedSettings,
        updated_at: new Date().toISOString(),
      })
      .eq('id', profile.organization_id)

    if (updateError) {
      console.error('Error updating HubSpot config:', updateError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la sauvegarde de la configuration' },
        { status: 500 }
      )
    }

    // Retourner config masquee
    const maskedConfig = {
      ...newConfig,
      accessToken: newConfig.accessToken ? maskSecret(newConfig.accessToken) : '',
    }

    return NextResponse.json({
      success: true,
      config: maskedConfig,
      hasAccessToken: !!newConfig.accessToken,
    })
  } catch (error: unknown) {
    console.error('HubSpot config POST error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
