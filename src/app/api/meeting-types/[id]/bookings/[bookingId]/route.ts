import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

type RouteParams = {
  params: Promise<{ id: string; bookingId: string }>
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const supabase = await createClient()
    const { id, bookingId } = await params

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || profile?.organization_id == null) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    const { data: meetingType } = await supabase
      .from('meeting_types')
      .select('id')
      .eq('id', id)
      .eq('organization_id', profile.organization_id)
      .single()

    if (!meetingType) {
      return NextResponse.json(
        { success: false, message: 'Type de rendez-vous non trouve' },
        { status: 404 }
      )
    }

    const { data: booking, error: updateError } = await supabase
      .from('meeting_bookings')
      .update({ status: 'confirmed' })
      .eq('id', bookingId)
      .eq('meeting_type_id', id)
      .eq('organization_id', profile.organization_id)
      .eq('status', 'pending')
      .select()
      .single()

    if (updateError) {
      console.error('Error confirming booking:', updateError)
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la confirmation' },
        { status: 500 }
      )
    }

    if (!booking) {
      return NextResponse.json(
        { success: false, message: 'Reservation non trouvee ou deja confirmee' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      booking,
    })
  } catch (error: unknown) {
    console.error('Confirm booking API error:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur serveur' },
      { status: 500 }
    )
  }
}
