import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { FormDetailClient } from './FormDetailClient'
import type { FormRow } from '@/types/database'

export const instant = false

type PageProps = {
  params: Promise<{ id: string }>
}

export default async function FormDetailPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()

  // Authenticate user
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
          <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
            Erreur de chargement
          </h2>
          <p className="text-[#4E525A] dark:text-[#8B949E]">Impossible de charger votre profil.</p>
        </div>
      </div>
    )
  }

  const orgId = profile.organization_id as number

  // Try to find form by uuid first, then by id
  let form: FormRow | null = null

  // Check if id is a uuid (contains hyphens)
  const isUuid = id.includes('-')

  if (isUuid) {
    const { data, error } = await supabase
      .from('forms')
      .select('*')
      .eq('uuid', id)
      .eq('organization_id', orgId)
      .single()

    if (!error && data) {
      form = data as FormRow
    }
  } else {
    // Try by numeric id
    const numericId = parseInt(id, 10)
    if (!isNaN(numericId)) {
      const { data, error } = await supabase
        .from('forms')
        .select('*')
        .eq('id', numericId)
        .eq('organization_id', orgId)
        .single()

      if (!error && data) {
        form = data as FormRow
      }
    }
  }

  if (!form) {
    notFound()
  }

  // TODO: Fetch recent submissions
  const submissions: unknown[] = []

  return (
    <FormDetailClient
      form={form}
      organizationId={orgId}
      userId={user.id}
      initialSubmissions={submissions}
    />
  )
}
