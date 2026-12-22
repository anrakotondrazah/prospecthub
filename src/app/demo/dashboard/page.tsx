'use client'

import Link from 'next/link'
import { useDemo } from '@/components/demo/DemoProvider'

export default function DemoDashboardPage() {
  const { data } = useDemo()

  const stats = {
    total: data.leads.length,
    new: data.leads.filter(l => l.status === 'new').length,
    qualified: data.leads.filter(l => l.status === 'qualified').length,
    hot: data.leads.filter(l => l.is_hot).length,
    dealsValue: data.deals.reduce((sum, d) => sum + d.value, 0),
    tasksToday: data.tasks.filter(t => t.status === 'todo').length,
  }

  const recentLeads = data.leads.slice(-5).reverse()
  const upcomingTasks = data.tasks.filter(t => t.status === 'todo').slice(0, 3)

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
          Dashboard
        </h1>
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          Vue d&apos;ensemble de votre activite (mode demo)
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-1">Total leads</p>
          <span className="text-3xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {stats.total}
          </span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-1">Leads chauds</p>
          <span className="text-3xl font-semibold text-[#C62828]">
            {stats.hot}
          </span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-1">Pipeline deals</p>
          <span className="text-3xl font-semibold text-[#147A3A]">
            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(stats.dealsValue)}
          </span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-5">
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-1">Taches a faire</p>
          <span className="text-3xl font-semibold text-[#7C3AED]">
            {stats.tasksToday}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
            <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">Leads recents</h2>
            <Link href="/demo/leads" className="text-sm text-[#7C3AED] hover:underline">
              Voir tout
            </Link>
          </div>
          <div className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
            {recentLeads.map((lead) => (
              <div key={lead.id} className="flex items-center gap-3 px-5 py-3">
                <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-medium">
                  {lead.first_name[0]}{lead.last_name?.[0] || ''}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] truncate">
                    {lead.first_name} {lead.last_name}
                  </p>
                  <p className="text-xs text-[#4E525A] dark:text-[#8B949E] truncate">
                    {lead.company}
                  </p>
                </div>
                {lead.is_hot && (
                  <span className="text-xs text-[#C62828] font-medium">Chaud</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
            <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">Taches a venir</h2>
          </div>
          <div className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
            {upcomingTasks.length > 0 ? upcomingTasks.map((task) => {
              const priorityColors: Record<string, string> = {
                low: 'bg-[#E8F5E9] text-[#147A3A]',
                medium: 'bg-[#FFF3E0] text-[#E65100]',
                high: 'bg-[#FFEBEE] text-[#C62828]',
                urgent: 'bg-[#C62828] text-white',
              }
              return (
                <div key={task.id} className="flex items-center gap-3 px-5 py-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {task.title}
                    </p>
                    <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                      {new Date(task.due_date).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded ${priorityColors[task.priority] || priorityColors.medium}`}>
                    {task.priority === 'urgent' ? 'Urgent' : task.priority === 'high' ? 'Haute' : task.priority === 'medium' ? 'Moyenne' : 'Basse'}
                  </span>
                </div>
              )
            }) : (
              <p className="px-5 py-4 text-sm text-[#4E525A] dark:text-[#8B949E]">
                Aucune tache a venir
              </p>
            )}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-8 p-6 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
        <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          Pret a passer en production ?
        </h2>
        <p className="text-[#4E525A] dark:text-[#8B949E] mb-4">
          Creez votre compte gratuit pour sauvegarder vos donnees et acceder a toutes les fonctionnalites.
        </p>
        <Link
          href="/auth/register"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
        >
          Creer un compte gratuit
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    </div>
  )
}
