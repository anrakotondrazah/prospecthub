import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

interface OpenSignConfig {
  apiKey: string
  baseUrl: string
  enabled: boolean
  webhookSecret: string
}

interface OrganizationSettings {
  integrations?: {
    opensign?: OpenSignConfig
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
 * GET - Recuperer configuration OpenSign (secrets masques)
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
    const opensignConfig = settings.integrations?.opensign

    // Configuration par defaut si aucune config n'existe
    const defaultConfig: OpenSignConfig = {
      apiKey: '',
      baseUrl: 'https://app.opensignlabs.com',
      enabled: false,
      webhookSecret: '',
    }

    const config = opensignConfig || defaultConfig

    // Masquer les secrets avant d'envoyer au client
    const maskedConfig = {
      ...config,
      apiKey: config.apiKey ? maskSecret(config.apiKey) : '',
      webhookSecret: config.webhookSecret ? maskSecret(config.webhookSecret) : '',
    }

    return NextResponse.json({
      success: true,
      config: maskedConfig,
      hasApiKey: !!config.apiKey,
      hasWebhookSecret: !!config.webhookSecret,
    })
  } catch (error: unknown) {
    console.error('OpenSign config GET error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}

/**
 * POST - Sauvegarder configuration OpenSign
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
    const { apiKey, baseUrl, enabled, webhookSecret } = body

    if (typeof enabled !== 'boolean') {
      return NextResponse.json(
        { success: false, message: 'Le champ "enabled" doit etre un booleen' },
        { status: 400 }
      )
    }

    if (baseUrl && typeof baseUrl !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Le champ "baseUrl" doit etre une chaine' },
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
    const currentOpensignConfig = currentSettings.integrations?.opensign || {
      apiKey: '',
      baseUrl: 'https://app.opensignlabs.com',
      enabled: false,
      webhookSecret: '',
    }

    // Construire nouvelle config
    // Si apiKey ou webhookSecret sont masques (commencent par ***), on garde l'ancienne valeur
    const newConfig: OpenSignConfig = {
      apiKey:
        typeof apiKey === 'string' && apiKey && !apiKey.startsWith('***')
          ? apiKey
          : currentOpensignConfig.apiKey,
      baseUrl:
        typeof baseUrl === 'string' && baseUrl
          ? baseUrl
          : currentOpensignConfig.baseUrl,
      enabled,
      webhookSecret:
        typeof webhookSecret === 'string' &&
        webhookSecret &&
        !webhookSecret.startsWith('***')
          ? webhookSecret
          : currentOpensignConfig.webhookSecret,
    }

    // Mettre a jour settings
    const updatedSettings: OrganizationSettings = {
      ...currentSettings,
      integrations: {
        ...currentSettings.integrations,
        opensign: newConfig,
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
      console.error('Error updating OpenSign config:', updateError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la sauvegarde de la configuration' },
        { status: 500 }
      )
    }

    // Retourner config masquee
    const maskedConfig = {
      ...newConfig,
      apiKey: newConfig.apiKey ? maskSecret(newConfig.apiKey) : '',
      webhookSecret: newConfig.webhookSecret
        ? maskSecret(newConfig.webhookSecret)
        : '',
    }

    return NextResponse.json({
      success: true,
      config: maskedConfig,
      hasApiKey: !!newConfig.apiKey,
      hasWebhookSecret: !!newConfig.webhookSecret,
    })
  } catch (error: unknown) {
    console.error('OpenSign config POST error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
