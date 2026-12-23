'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export type CompanySize = '1-10' | '11-50' | '51-200' | '201-500' | '501-1000' | '1000+'

interface CompleteOnboardingData {
  companyName: string
  companySize: CompanySize
  industry: string
  regions: string[]
}

export async function completeOnboarding(data: CompleteOnboardingData) {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { error: 'Non authentifie' }
  }

  const { data: existingProfile, error: profileError } = await supabase
    .from('profiles')
    .select('organization_id')
    .eq('id', user.id)
    .maybeSingle()

  if (profileError) {
    return { error: 'Erreur lors de la verification du profil' }
  }

  if (existingProfile?.organization_id) {
    redirect('/dashboard')
  }

  const orgUuid = crypto.randomUUID()

  const { error: orgError } = await supabase
    .from('organizations')
    .insert({
      uuid: orgUuid,
      name: data.companyName.trim(),
      size: data.companySize,
      industry: data.industry,
      target_regions: data.regions,
    })
    .select('uuid')
    .single()

  if (orgError) {
    return { error: 'Erreur lors de la creation de l\'espace' }
  }

  const { error: updateProfileError } = await supabase
    .from('profiles')
    .update({
      organization_id: orgUuid,
      onboarding_completed: true,
    })
    .eq('id', user.id)

  if (updateProfileError) {
    return { error: 'Erreur lors de la mise a jour du profil' }
  }

  redirect('/dashboard')
}
