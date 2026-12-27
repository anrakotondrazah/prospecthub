'use server'

import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { redirect } from 'next/navigation'

export type CompanySize = '1-10' | '11-50' | '51-200' | '201-500' | '501-1000' | '1000+'

interface CompleteOnboardingData {
  companyName: string
  companySize: CompanySize
  industry: string
}

export async function completeOnboarding(data: CompleteOnboardingData) {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { error: 'Session expiree. Veuillez vous reconnecter.' }
  }

  const adminClient = createAdminClient()

  const { data: existingProfile, error: profileError } = await adminClient
    .from('profiles')
    .select('organization_id')
    .eq('id', user.id)
    .maybeSingle()

  if (profileError) {
    console.error('Profile read failed:', profileError)
    return { error: 'Impossible de charger votre profil. Veuillez vous reconnecter.' }
  }

  if (existingProfile?.organization_id) {
    redirect('/dashboard')
  }

  const { data: org, error: orgError } = await adminClient
    .from('organizations')
    .insert({
      name: data.companyName.trim(),
      company_size: data.companySize,
      industry: data.industry,
      onboarding_completed: true,
    })
    .select('id')
    .single()

  if (orgError || !org) {
    console.error('Organization creation failed:', orgError)
    return { error: 'Impossible de creer votre espace. Veuillez reessayer.' }
  }

  const { error: updateProfileError } = await adminClient
    .from('profiles')
    .update({
      organization_id: org.id,
      onboarding_completed: true,
    })
    .eq('id', user.id)

  if (updateProfileError) {
    console.error('Profile update failed:', updateProfileError)
    // Rollback: delete the orphaned organization
    await adminClient.from('organizations').delete().eq('id', org.id)
    return { error: 'Impossible de finaliser votre compte. Veuillez reessayer.' }
  }

  redirect('/dashboard')
}
