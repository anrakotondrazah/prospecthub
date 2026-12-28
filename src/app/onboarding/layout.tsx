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
 const { data: profile, error: profileError } = await supabase
  .from('profiles')
  .select('organization_id, onboarding_completed')
  .eq('id', user.id)
  .maybeSingle()

 // If profile read fails, show error page instead of redirecting (avoids redirect loop)
 if (profileError) {
  return (
   <div className="flex min-h-screen items-center justify-center bg-background">
    <div className="text-center space-y-4 p-8">
     <h1 className="text-2xl font-bold text-destructive">Erreur de chargement</h1>
     <p className="text-muted-foreground">
      Impossible de charger votre profil. Veuillez reessayer.
     </p>
     <a
      href="/onboarding"
      className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-[10px] hover:bg-primary/90"
     >
      Reessayer
     </a>
    </div>
   </div>
  )
 }

 // If already completed, redirect to dashboard
 if (profile?.organization_id && profile?.onboarding_completed) {
  redirect('/dashboard')
 }

 return <>{children}</>
}
