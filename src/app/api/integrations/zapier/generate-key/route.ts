import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { generateZapierApiKey } from '@/lib/zapier'

export async function POST() {
  try {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Non authentifie' },
        { status: 401 }
      )
    }

    // Generer une nouvelle API key
    const apiKey = generateZapierApiKey()

    return NextResponse.json({
      success: true,
      apiKey,
    })
  } catch (error: unknown) {
    console.error('[Zapier Generate Key] Erreur:', error)
    return NextResponse.json(
      { success: false, message: 'Erreur interne' },
      { status: 500 }
    )
  }
}
