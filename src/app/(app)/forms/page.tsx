import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { FormsPageClient } from './FormsPageClient'
import type { FormRow } from '@/types/database'

export const instant = false

export default async function FormsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/auth/login')

  // Get user's organization
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('organization_id')
    .eq('id', user.id)
    .single()

  if (profileError || !profile?.organization_id) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#FDE8E5] dark:bg-[#B42318]/10 flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B42318" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
            {profileError ? 'Erreur de chargement' : 'Organisation non configuree'}
          </h2>
          <p className="text-[#4E525A] dark:text-[#8B949E]">
            {profileError ? 'Impossible de charger votre profil.' : 'Completez votre onboarding pour acceder aux formulaires.'}
          </p>
        </div>
      </div>
    )
  }

  const orgId = profile.organization_id as number

  // Try to fetch forms - table may not exist yet
  let forms: FormRow[] = []
  let tableExists = true
  let loadError: string | null = null

  try {
    const { data: formsRaw, error: formsError } = await supabase
      .from('forms')
      .select('*')
      .eq('organization_id', orgId)
      .neq('status', 'archived')
      .order('created_at', { ascending: false })
      .limit(500)

    if (formsError) {
      // Check if table doesn't exist
      if (formsError.message?.includes('relation') || formsError.code === '42P01') {
        tableExists = false
      } else {
        loadError = 'Impossible de charger les formulaires'
      }
    } else {
      forms = (formsRaw as FormRow[]) || []
    }
  } catch {
    tableExists = false
  }

  return (
    <FormsPageClient
      initialForms={forms}
      organizationId={orgId}
      userId={user.id}
      tableExists={tableExists}
      loadError={loadError}
    />
  )
}
