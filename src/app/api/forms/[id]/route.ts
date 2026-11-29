import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// Allowed values for form status
const ALLOWED_STATUS = ['draft', 'published', 'archived'] as const

// Validation helper
function validateFormFields(
  data: Record<string, unknown>
): { valid: true } | { valid: false; message: string } {
  // Name validation
  if (data.name !== undefined) {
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

  // Fields validation (must be array or undefined)
  if (data.fields !== undefined) {
    if (!Array.isArray(data.fields)) {
      return { valid: false, message: 'Fields invalide (doit etre un array)' }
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

// GET - Fetch a single form by id or uuid
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { id } = await params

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

    // Try to parse as number for id, otherwise use uuid
    const isNumeric = /^\d+$/.test(id)
    const query = supabase
      .from('forms')
      .select('*')
      .eq('organization_id', profile.organization_id)

    const { data: form, error: fetchError } = isNumeric
      ? await query.eq('id', parseInt(id, 10)).single()
      : await query.eq('uuid', id).single()

    if (fetchError || !form) {
      return NextResponse.json(
        { success: false, message: 'Formulaire non trouve' },
        { status: 404 }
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

// PUT - Update a form
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { id } = await params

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

    // Validation
    const validation = validateFormFields(body)
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, message: 'message' in validation ? validation.message : 'Validation echouee' },
        { status: 400 }
      )
    }

    // Check form exists and belongs to organization
    const isNumeric = /^\d+$/.test(id)
    const checkQuery = supabase
      .from('forms')
      .select('id')
      .eq('organization_id', profile.organization_id)

    const { data: existing, error: checkError } = isNumeric
      ? await checkQuery.eq('id', parseInt(id, 10)).single()
      : await checkQuery.eq('uuid', id).single()

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Formulaire non trouve' },
        { status: 404 }
      )
    }

    // Build update object (only include provided fields)
    const updateData: Record<string, unknown> = {}
    if (body.name !== undefined) updateData.name = body.name
    if (body.description !== undefined) updateData.description = body.description
    if (body.fields !== undefined) updateData.fields = body.fields
    if (body.settings !== undefined) updateData.settings = body.settings
    if (body.status !== undefined) updateData.status = body.status

    // Update form
    const updateQuery = supabase
      .from('forms')
      .update(updateData)
      .eq('organization_id', profile.organization_id)

    const { data: form, error: updateError } = isNumeric
      ? await updateQuery.eq('id', parseInt(id, 10)).select('*').single()
      : await updateQuery.eq('uuid', id).select('*').single()

    if (updateError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la mise a jour du formulaire' },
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

// DELETE - Soft delete (archive) a form
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { id } = await params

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

    // Check form exists and belongs to organization
    const isNumeric = /^\d+$/.test(id)
    const checkQuery = supabase
      .from('forms')
      .select('id')
      .eq('organization_id', profile.organization_id)

    const { data: existing, error: checkError } = isNumeric
      ? await checkQuery.eq('id', parseInt(id, 10)).single()
      : await checkQuery.eq('uuid', id).single()

    if (checkError || !existing) {
      return NextResponse.json(
        { success: false, message: 'Formulaire non trouve' },
        { status: 404 }
      )
    }

    // Soft delete (set status to archived)
    const updateQuery = supabase
      .from('forms')
      .update({ status: 'archived' })
      .eq('organization_id', profile.organization_id)

    const { error: deleteError } = isNumeric
      ? await updateQuery.eq('id', parseInt(id, 10))
      : await updateQuery.eq('uuid', id)

    if (deleteError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la suppression du formulaire' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Formulaire archive avec succes',
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
