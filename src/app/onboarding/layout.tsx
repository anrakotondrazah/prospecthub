import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

export const instant = false

export default async function OnboardingLayout({
 children,
}: {
 children: React.ReactNode
}) {
 const supabase = await createClient()
 const { data: { user } } = await supabase.auth.getUser()

 if (!user) {
  redirect('/auth/login')
 }

 // Check if user already completed onboarding
 const { data: profile } = await supabase
  .from('profiles')
  .select('organization_id, onboarding_completed')
  .eq('id', user.id)
  .maybeSingle()

 // If already completed, redirect to dashboard
 if (profile?.organization_id && profile?.onboarding_completed) {
  redirect('/dashboard')
 }

 return <>{children}</>
}
