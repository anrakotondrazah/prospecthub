import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// POST - Publish a form (generate slug if absent, set status to published)
export async function POST(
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

    // Fetch the form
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

    // Validation: check if form has at least one field
    if (!form.fields || !Array.isArray(form.fields) || form.fields.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Le formulaire doit contenir au moins un champ' },
        { status: 400 }
      )
    }

    // Check if slug exists, generate if missing (should not happen but safety check)
    let slug = form.slug
    if (!slug) {
      const baseSlug = form.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '') // Remove accents
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .substring(0, 90)

      let counter = 1
      let slugExists = true
      slug = baseSlug

      while (slugExists) {
        const { data: existing } = await supabase
          .from('forms')
          .select('id')
          .eq('slug', slug)
          .neq('id', form.id)
          .single()

        if (!existing) {
          slugExists = false
        } else {
          slug = `${baseSlug}-${counter}`
          counter++
        }
      }
    }

    // Update form status to published
    const updateQuery = supabase
      .from('forms')
      .update({
        status: 'published',
        slug,
      })
      .eq('organization_id', profile.organization_id)

    const { data: updatedForm, error: updateError } = isNumeric
      ? await updateQuery.eq('id', parseInt(id, 10)).select('*').single()
      : await updateQuery.eq('uuid', id).select('*').single()

    if (updateError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la publication du formulaire' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      form: updatedForm,
      publicUrl: `/f/${slug}`,
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
