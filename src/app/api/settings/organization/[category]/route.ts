import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

const VALID_CATEGORIES = [
  'general',
  'branding',
  'email',
  'signatures',
  'subscriptions',
  'sequences',
  'triggers',
  'workflows',
  'ai_agents',
  'regional',
  'email_integration',
  'security',
] as const

type SettingsCategory = (typeof VALID_CATEGORIES)[number]

function isValidCategory(category: string): category is SettingsCategory {
  return VALID_CATEGORIES.includes(category as SettingsCategory)
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ category: string }> }
) {
  try {
    const { category } = await params

    if (!isValidCategory(category)) {
      return NextResponse.json(
        { success: false, message: `Categorie invalide: ${category}` },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    const { data, error } = await supabase.rpc('get_organization_settings', {
      p_category: category,
    })

    if (error) {
      console.error('Error fetching settings:', error)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des parametres' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      category,
      settings: data || {},
    })
  } catch (error: unknown) {
    console.error('Settings GET error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ category: string }> }
) {
  try {
    const { category } = await params

    if (!isValidCategory(category)) {
      return NextResponse.json(
        { success: false, message: `Categorie invalide: ${category}` },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    const body = await request.json()

    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase.rpc('upsert_organization_settings', {
      p_category: category,
      p_settings: body,
    })

    if (error) {
      console.error('Error saving settings:', error)
      if (error.message.includes('permission')) {
        return NextResponse.json(
          { success: false, message: 'Permissions insuffisantes pour modifier les parametres' },
          { status: 403 }
        )
      }
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la sauvegarde des parametres' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Parametres sauvegardes',
      category,
      settings: data?.settings || body,
    })
  } catch (error: unknown) {
    console.error('Settings PUT error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
