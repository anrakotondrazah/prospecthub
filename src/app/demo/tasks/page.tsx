'use client'

import { useDemo } from '@/components/demo/DemoProvider'

const PRIORITY_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  low: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]', label: 'Basse' },
  medium: { bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]', label: 'Moyenne' },
  high: { bg: 'bg-[#FFEBEE]', text: 'text-[#C62828]', label: 'Haute' },
  urgent: { bg: 'bg-[#B42318]', text: 'text-white', label: 'Urgent' },
}

const COLUMNS = [
  { id: 'todo', label: 'A faire', color: '#7C3AED' },
  { id: 'in_progress', label: 'En cours', color: '#E65100' },
  { id: 'done', label: 'Termine', color: '#147A3A' },
]

export default function DemoTasksPage() {
  const { data, triggerAction } = useDemo()
  const tasks = data.tasks
  const leads = data.leads

  const getLeadName = (leadId: number | null) => {
    if (!leadId) return null
    const lead = leads.find(l => l.id === leadId)
    return lead ? `${lead.first_name} ${lead.last_name}` : null
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
  }

  const isOverdue = (dateStr: string, status: string) => {
    if (status === 'done') return false
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const dueDate = new Date(dateStr)
    return dueDate < today
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Taches</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Gerez vos taches et suivis (mode demo)</p>
        </div>
        <button
          onClick={() => triggerAction('create')}
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nouvelle tache
        </button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {COLUMNS.map((column) => {
          const columnTasks = tasks.filter(t => t.status === column.id)
          return (
            <div key={column.id} className="bg-[#F5F7F9] dark:bg-[#0D1117] rounded-[14px] p-4">
              {/* Column Header */}
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: column.color }}
                />
                <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  {column.label}
                </h2>
                <span className="ml-auto px-2 py-0.5 text-xs font-medium bg-white dark:bg-[#161B22] rounded-full text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D]">
                  {columnTasks.length}
                </span>
              </div>

              {/* Tasks */}
              <div className="space-y-3">
                {columnTasks.length > 0 ? (
                  columnTasks.map((task) => {
                    const priorityStyle = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.medium
                    const leadName = getLeadName(task.lead_id)
                    const overdue = isOverdue(task.due_date, task.status)

                    return (
                      <button
                        key={task.id}
                        type="button"
                        aria-label={`Voir tache ${task.title}`}
                        className="bg-white dark:bg-[#161B22] rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] p-4 hover:shadow-md transition-shadow cursor-pointer text-left w-full"
                        onClick={() => triggerAction('edit')}
                      >
                        {/* Title */}
                        <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                          {task.title}
                        </h3>

                        {/* Lead association */}
                        {leadName && (
                          <div className="flex items-center gap-1.5 text-xs text-[#4E525A] dark:text-[#8B949E] mb-2">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                              <circle cx="12" cy="7" r="4" />
                            </svg>
                            {leadName}
                          </div>
                        )}

                        {/* Footer: Priority + Due Date */}
                        <div className="flex items-center justify-between mt-3">
                          <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded ${priorityStyle.bg} ${priorityStyle.text}`}>
                            {priorityStyle.label}
                          </span>
                          <span className={`text-xs ${overdue ? 'text-[#B42318] font-medium' : 'text-[#4E525A] dark:text-[#8B949E]'}`}>
                            {overdue && (
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="inline mr-1" aria-hidden="true">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="12" />
                                <line x1="12" y1="16" x2="12.01" y2="16" />
                              </svg>
                            )}
                            {formatDate(task.due_date)}
                          </span>
                        </div>
                      </button>
                    )
                  })
                ) : (
                  <div className="text-center py-8 text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                    Aucune tache
                  </div>
                )}
              </div>

              {/* Add task button */}
              <button
                onClick={() => triggerAction('create')}
                className="w-full mt-3 py-2 text-sm text-[#4E525A] dark:text-[#8B949E] hover:text-[#7C3AED] dark:hover:text-[#7C3AED] hover:bg-white dark:hover:bg-[#161B22] rounded-[10px] border border-dashed border-[#E2E4E6] dark:border-[#30363D] transition-colors"
              >
                + Ajouter une tache
              </button>
            </div>
          )
        })}
      </div>

      {/* Info banner */}
      <div className="mt-6 p-4 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          En mode demo, le glisser-deposer et la creation de taches necessitent un compte.
        </p>
      </div>
    </div>
  )
}
