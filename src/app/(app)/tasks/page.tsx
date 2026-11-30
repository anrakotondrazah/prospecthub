import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { TasksPageClient } from './TasksPageClient'

export const instant = false

interface TasksPageProps {
  searchParams: Promise<{ page?: string; limit?: string }>
}

export default async function TasksPage({ searchParams }: TasksPageProps) {
  const params = await searchParams
  // Fix: Handle NaN from parseInt (e.g., "?page=abc")
  const parsedPage = parseInt(params.page || '1', 10)
  const requestedPage = Number.isFinite(parsedPage) ? Math.max(1, parsedPage) : 1
  const parsedLimit = parseInt(params.limit || '50', 10)
  const limit = Number.isFinite(parsedLimit) ? Math.max(1, Math.min(100, parsedLimit)) : 50

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  // Get user's organization
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('organization_id')
    .eq('id', user.id)
    .single()

  if (profileError) {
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
          <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Erreur de chargement</h2>
          <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">Impossible de charger votre profil.</p>
          <Link href="/tasks" className="text-[#17191F] dark:text-[#E6EDF3] font-medium hover:underline">Réessayer</Link>
        </div>
      </div>
    )
  }

  const orgId = profile?.organization_id as number | null
  if (!orgId) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Organisation non configurée</h2>
          <p className="text-[#4E525A] dark:text-[#8B949E]">Complétez votre onboarding pour accéder aux taches.</p>
        </div>
      </div>
    )
  }

  // Get total count for pagination FIRST to normalize page
  const { count: rawCount, error: countError } = await supabase
    .from('tasks')
    .select('*', { count: 'exact', head: true })
    .eq('organization_id', orgId)

  const hasCountError = !!countError
  const totalCount = rawCount ?? 0

  // Normalize page BEFORE making tasks query to prevent desync
  const totalPages = Math.max(1, Math.ceil(totalCount / limit))
  const page = Math.min(requestedPage, totalPages)
  const offset = (page - 1) * limit

  // Get tasks with pagination
  const { data: tasks, error: tasksError } = await supabase
    .from('tasks')
    .select('id, uuid, title, description, status, priority, due_date')
    .eq('organization_id', orgId)
    .order('due_date', { ascending: true })
    .order('id', { ascending: true })
    .range(offset, offset + limit - 1)

  if (tasksError) {
    return (
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Taches</h1>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Gerez vos taches et suivis</p>
          </div>
        </div>
        <div className="bg-card rounded-[14px] border border-border p-12">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#FDE8E5] dark:bg-[#B42318]/10 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B42318" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <p className="font-medium text-foreground mb-2">Erreur de chargement</p>
            <p className="text-sm text-muted-foreground mb-4">Impossible de charger les taches.</p>
            <Link href="/tasks" className="text-foreground font-medium hover:underline">Reessayer</Link>
          </div>
        </div>
      </div>
    )
  }

  // Calculate today's date on server for consistent hydration
  const serverNow = new Date()
  const serverToday = new Date(Date.UTC(serverNow.getUTCFullYear(), serverNow.getUTCMonth(), serverNow.getUTCDate())).toISOString().split('T')[0]

  return <TasksPageClient tasks={tasks || []} totalCount={totalCount} hasCountError={hasCountError} serverToday={serverToday} />
}
