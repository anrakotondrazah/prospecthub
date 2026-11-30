import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

// POST - Toggle automation status between active and paused
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = await createClient()

    // Parse request body for optional status override
    const body = await request.json().catch(() => null)

    // Reject malformed JSON (null means parse failed on non-empty body)
    if (body === null) {
      // Check if there was actually a body to parse
      const contentLength = request.headers.get('content-length')
      if (contentLength && parseInt(contentLength, 10) > 0) {
        return NextResponse.json(
          { success: false, message: 'Corps de requete JSON invalide' },
          { status: 400 }
        )
      }
    }

    // Validate status if provided
    const requestedStatus = body?.status
    if (requestedStatus !== undefined && !['active', 'paused'].includes(requestedStatus)) {
      return NextResponse.json(
        { success: false, message: 'status invalide (valeurs autorisees: active, paused)' },
        { status: 400 }
      )
    }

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

    // Fetch current automation status
    const { data: automation, error: fetchError } = await supabase
      .from('automations')
      .select('id, status')
      .eq('id', id)
      .eq('organization_id', profile.organization_id)
      .single()

    if (fetchError) {
      console.error('Error fetching automation:', fetchError)
      const isNotFound = fetchError.code === 'PGRST116' || fetchError.message?.includes('no rows')
      return NextResponse.json(
        { success: false, message: isNotFound ? 'Automation non trouvee' : 'Erreur base de donnees' },
        { status: isNotFound ? 404 : 500 }
      )
    }

    // Determine new status: use requested status if provided, otherwise toggle
    let newStatus: 'active' | 'paused'
    if (requestedStatus) {
      newStatus = requestedStatus as 'active' | 'paused'
    } else if (automation.status === 'active') {
      newStatus = 'paused'
    } else if (automation.status === 'paused' || automation.status === 'draft') {
      newStatus = 'active'
    } else {
      // Cannot toggle archived automations
      return NextResponse.json(
        { success: false, message: 'Impossible de basculer une automation archivee' },
        { status: 400 }
      )
    }

    // Update automation status
    const { data: updatedAutomation, error: updateError } = await supabase
      .from('automations')
      .update({ status: newStatus })
      .eq('id', id)
      .eq('organization_id', profile.organization_id)
      .select('*')
      .single()

    if (updateError) {
      console.error('Error toggling automation:', updateError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors du basculement de l\'automation' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      automation: updatedAutomation,
      message: `Automation ${newStatus === 'active' ? 'activee' : 'mise en pause'}`,
    })
  } catch (error) {
    console.error('Automation toggle API error:', error)
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
