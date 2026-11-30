'use client'

import Link from 'next/link'
import { usePagination } from '@/hooks/usePagination'
import { PaginationControls } from '@/components/ui/PaginationControls'
import { NewTaskButton } from '@/components/tasks/NewTaskButton'

interface Task {
  id: number
  uuid: string
  title: string
  description: string | null
  status: string
  priority: string | null
  due_date: string | null
}

interface TasksPageClientProps {
  tasks: Task[]
  totalCount: number
  hasCountError: boolean
}

export function TasksPageClient({ tasks, totalCount, hasCountError }: TasksPageClientProps) {
  const pagination = usePagination({ totalCount })

  // Normalize today's date to UTC for consistent comparison
  const now = new Date()
  const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())).toISOString().split('T')[0]

  const pendingTasks = tasks?.filter((t) => t.status === 'pending') || []
  const inProgressTasks = tasks?.filter((t) => t.status === 'in_progress') || []
  const completedTasks = tasks?.filter((t) => t.status === 'completed') || []

  return (
    <div>
      {/* Header - Responsive */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl lg:text-[23.5px] font-semibold text-foreground mb-1">Taches</h1>
          <p className="text-sm text-muted-foreground">
            Gerez vos taches et suivis
          </p>
        </div>
        <NewTaskButton />
      </div>

      {/* Task Columns - Responsive: horizontal scroll on mobile, grid on desktop */}
      <div className="flex lg:grid lg:grid-cols-3 gap-4 overflow-x-auto pb-4 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
        {/* To Do */}
        <div className="flex-shrink-0 w-[280px] lg:w-auto bg-card rounded-[14px] border border-border">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#9BA0A6]" aria-hidden="true" />
              <h3 className="font-semibold text-foreground">A faire</h3>
              <span className="text-sm text-muted-foreground">{pendingTasks.length}</span>
            </div>
          </div>
          <div className="p-4 space-y-3 min-h-[300px]">
            {pendingTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">Aucune tache</p>
            ) : (
              pendingTasks.map((task) => (
                <TaskCard key={task.id} task={task} today={today} />
              ))
            )}
          </div>
        </div>

        {/* In Progress */}
        <div className="flex-shrink-0 w-[280px] lg:w-auto bg-card rounded-[14px] border border-border">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#1565C0]" aria-hidden="true" />
              <h3 className="font-semibold text-foreground">En cours</h3>
              <span className="text-sm text-muted-foreground">{inProgressTasks.length}</span>
            </div>
          </div>
          <div className="p-4 space-y-3 min-h-[300px]">
            {inProgressTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">Aucune tache</p>
            ) : (
              inProgressTasks.map((task) => (
                <TaskCard key={task.id} task={task} today={today} />
              ))
            )}
          </div>
        </div>

        {/* Done */}
        <div className="flex-shrink-0 w-[280px] lg:w-auto bg-card rounded-[14px] border border-border">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#147A3A]" aria-hidden="true" />
              <h3 className="font-semibold text-foreground">Termine</h3>
              <span className="text-sm text-muted-foreground">{completedTasks.length}</span>
            </div>
          </div>
          <div className="p-4 space-y-3 min-h-[300px]">
            {completedTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">Aucune tache</p>
            ) : (
              completedTasks.map((task) => (
                <TaskCard key={task.id} task={task} today={today} />
              ))
            )}
          </div>
        </div>
      </div>

      {/* Pagination */}
      {totalCount > 0 && (
        <PaginationControls
          page={pagination.page}
          totalPages={pagination.totalPages}
          totalCount={pagination.totalCount}
          startIndex={pagination.startIndex}
          endIndex={pagination.endIndex}
          hasPreviousPage={pagination.hasPreviousPage}
          hasNextPage={pagination.hasNextPage}
          onPageChange={pagination.goToPage}
          onPreviousPage={pagination.previousPage}
          onNextPage={pagination.nextPage}
        />
      )}
    </div>
  )
}

function TaskCard({ task, today }: { task: Task; today: string }) {
  // Normalize due_date to date-only string for comparison
  const dueDate = task.due_date ? task.due_date.split('T')[0] : null
  const isOverdue = dueDate && dueDate < today && task.status !== 'completed'
  const isDueToday = dueDate === today

  const priorityColors: Record<string, string> = {
    urgent: 'bg-[#B71C1C] dark:bg-[#B71C1C]/30 text-white dark:text-[#FFCDD2]',
    high: 'bg-[#FFEBEE] dark:bg-[#C62828]/20 text-[#C62828] dark:text-[#EF9A9A]',
    medium: 'bg-[#FFF3E0] dark:bg-[#E65100]/20 text-[#E65100] dark:text-[#FFCC80]',
    low: 'bg-muted text-muted-foreground',
  }

  const priorityLabels: Record<string, string> = {
    urgent: 'Urgent',
    high: 'Haute',
    medium: 'Moyenne',
    low: 'Basse',
  }

  return (
    <Link
      href={`/tasks/${task.uuid}`}
      className="block p-3 bg-muted rounded-[10px] hover:bg-muted/80 transition-colors cursor-pointer"
      role="article"
      aria-label={`Tache: ${task.title}`}
    >
      <div className="flex items-start justify-between mb-2">
        <p className="font-medium text-foreground text-sm">{task.title}</p>
        {task.priority && (
          <span className={`text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded ${priorityColors[task.priority] || priorityColors.low}`}>
            {priorityLabels[task.priority] || 'Basse'}
          </span>
        )}
      </div>
      {dueDate && (
        <div className="flex items-center gap-1.5">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isOverdue ? '#C62828' : isDueToday ? '#E65100' : '#9BA0A6'}
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span className={`text-xs ${isOverdue ? 'text-[#C62828]' : isDueToday ? 'text-[#E65100]' : 'text-[#9BA0A6]'}`}>
            {new Date(dueDate + 'T00:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' })}
          </span>
        </div>
      )}
    </Link>
  )
}
