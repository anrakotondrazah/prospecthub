import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Allowed values for form status
const ALLOWED_STATUS = ['draft', 'published', 'archived'] as const

// Validation helper
function validateFormFields(
  data: Record<string, unknown>,
  isCreate: boolean
): { valid: true } | { valid: false; message: string } {
  // Name validation
  if (isCreate) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
      return { valid: false, message: 'Nom du formulaire obligatoire (string non vide)' }
    }
  } else if (data.name !== undefined) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
      return { valid: false, message: 'Nom invalide (doit etre une string non vide)' }
    }
  }

  // Status validation
  if (data.status !== undefined) {
    if (!ALLOWED_STATUS.includes(data.status as typeof ALLOWED_STATUS[number])) {
      return { valid: false, message: `Status invalide (valeurs autorisees: ${ALLOWED_STATUS.join(', ')})` }
    }
  }

  // Fields validation (must be array or undefined, with valid field objects)
  if (data.fields !== undefined) {
    if (!Array.isArray(data.fields)) {
      return { valid: false, message: 'Fields invalide (doit etre un array)' }
    }
    // Validate each field has required properties
    for (const field of data.fields) {
      if (field === null || typeof field !== 'object') {
        return { valid: false, message: 'Champ invalide (doit etre un objet)' }
      }
      if (typeof field.name !== 'string' || field.name.trim() === '') {
        return { valid: false, message: 'Chaque champ doit avoir un nom (string non vide)' }
      }
      if (field.type !== undefined && typeof field.type !== 'string') {
        return { valid: false, message: 'Le type de champ doit etre une string' }
      }
    }
  }

  // Settings validation (must be object or undefined)
  if (data.settings !== undefined) {
    if (typeof data.settings !== 'object' || data.settings === null || Array.isArray(data.settings)) {
      return { valid: false, message: 'Settings invalide (doit etre un objet)' }
    }
  }

  // Description validation (must be string or null/undefined)
  if (data.description !== undefined && data.description !== null && typeof data.description !== 'string') {
    return { valid: false, message: 'Description invalide (doit etre une string ou null)' }
  }

  return { valid: true }
}

// GET - Fetch all forms for the organization with pagination
export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Auth check
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    // Get organization_id
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Parse pagination params
    const searchParams = request.nextUrl.searchParams
    const limit = Math.min(Math.max(parseInt(searchParams.get('limit') || '50', 10), 1), 100)
    const offset = Math.max(parseInt(searchParams.get('offset') || '0', 10), 0)

    // Fetch forms
    const { data: forms, error: fetchError, count } = await supabase
      .from('forms')
      .select('*', { count: 'exact' })
      .eq('organization_id', profile.organization_id)
      .neq('status', 'archived')
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)

    if (fetchError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des formulaires' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      forms: forms || [],
      pagination: {
        total: count || 0,
        limit,
        offset,
        hasMore: (count || 0) > offset + limit,
      },
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}

// POST - Create a new form
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Auth check
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    // Get organization_id
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Parse request body
    const body = await request.json().catch(() => null)
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { success: false, message: 'Corps de requete invalide' },
        { status: 400 }
      )
    }

    const { name, description, fields, settings } = body

    // Validation
    const validation = validateFormFields(body, true)
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: 'message' in validation ? validation.message : 'Validation echouee' },
        { status: 400 }
      )
    }

    // Generate unique slug from name
    let baseSlug = name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '') // Remove accents (proper Unicode range)
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .substring(0, 90) // Leave room for suffix

    // Fallback if slug is empty (e.g., name contains only non-ASCII characters)
    if (!baseSlug) {
      baseSlug = `form-${Date.now()}`
    }

    // Find unique slug
    let slug = baseSlug
    let counter = 1
    let slugExists = true

    while (slugExists) {
      const { data: existing } = await supabase
        .from('forms')
        .select('id')
        .eq('slug', slug)
        .single()

      if (!existing) {
        slugExists = false
      } else {
        slug = `${baseSlug}-${counter}`
        counter++
      }
    }

    // Insert form
    const { data: form, error: insertError } = await supabase
      .from('forms')
      .insert({
        organization_id: profile.organization_id,
        created_by: user.id,
        name,
        slug,
        description: description || null,
        fields: fields || [],
        settings: settings || {},
        status: 'draft',
      })
      .select('*')
      .single()

    if (insertError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la creation du formulaire' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      form,
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
