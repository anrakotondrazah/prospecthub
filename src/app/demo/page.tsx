'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { AnimatedCheckbox } from '@/components/ui/buttons'
import { MarketingNavbar } from '@/components/layout/MarketingNavbar'
import { MarketingFooter } from '@/components/layout/MarketingFooter'
import { DemoProvider, useDemo } from '@/components/demo/DemoProvider'
import { DemoPopup } from '@/components/demo/DemoPopup'
import { ProductTour, triggerTourStep } from '@/components/demo/ProductTour'

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  new: { bg: 'bg-[#E3F2FD]', text: 'text-[#1565C0]' },
  contacted: { bg: 'bg-[#FFF3E0]', text: 'text-[#E65100]' },
  qualified: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]' },
  nurturing: { bg: 'bg-[#E8EAF6]', text: 'text-[#3949AB]' },
}

const STATUS_LABELS: Record<string, string> = {
  new: 'Nouveau',
  contacted: 'Contacte',
  qualified: 'Qualifie',
  nurturing: 'En maturation',
}

function DemoContent() {
  const { data, triggerAction, addLead, deleteLead } = useDemo()
  const [activeTab, setActiveTab] = useState('all')
  const [selectedLeads, setSelectedLeads] = useState<number[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [newLead, setNewLead] = useState({ first_name: '', last_name: '', email: '', company: '' })
  const modalRef = useRef<HTMLDivElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!showAddModal) return
    previousFocusRef.current = document.activeElement as HTMLElement
    const firstInput = modalRef.current?.querySelector('input')
    firstInput?.focus()

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowAddModal(false)
        return
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>('input, button')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocusRef.current?.focus()
    }
  }, [showAddModal])

  const leads = data.leads
  const tabs = [
    { id: 'all', label: 'Tous', count: leads.length },
    { id: 'new', label: 'Nouveaux', count: leads.filter(l => l.status === 'new').length },
    { id: 'hot', label: 'Chauds', count: leads.filter(l => l.is_hot).length },
    { id: 'qualified', label: 'Qualifies', count: leads.filter(l => l.status === 'qualified').length },
  ]

  const filteredLeads = leads.filter((lead) => {
    const matchesTab = activeTab === 'new'
      ? lead.status === 'new'
      : activeTab === 'hot'
        ? lead.is_hot
        : activeTab === 'qualified'
          ? lead.status === 'qualified'
          : true
    const searchText = `${lead.first_name} ${lead.last_name} ${lead.email} ${lead.company}`.toLocaleLowerCase()
    return matchesTab && searchText.includes(searchQuery.trim().toLocaleLowerCase())
  })

  const visibleLeadIds = filteredLeads.map((lead) => lead.id)
  const allVisibleLeadsSelected = visibleLeadIds.length > 0 && visibleLeadIds.every((id) => selectedLeads.includes(id))

  const handleSelectAll = (checked: boolean) => {
    setSelectedLeads((current) => checked
      ? Array.from(new Set([...current, ...visibleLeadIds]))
      : current.filter((id) => !visibleLeadIds.includes(id)))
  }

  const handleAddLead = () => {
    if (!newLead.first_name || !newLead.email) return
    addLead({
      first_name: newLead.first_name,
      last_name: newLead.last_name,
      email: newLead.email,
      company: newLead.company,
      status: 'new',
      score: Math.floor(Math.random() * 5) + 5,
      is_hot: false,
      source: 'Demo',
    })
    setNewLead({ first_name: '', last_name: '', email: '', company: '' })
    setShowAddModal(false)
    triggerTourStep('lead-created')
  }

  const handleExport = () => {
    triggerAction('export')
  }

  const handleDelete = (id: number) => {
    deleteLead(id)
    setSelectedLeads(prev => prev.filter(leadId => leadId !== id))
  }

  const stats = {
    total: leads.length,
    new: leads.filter(l => l.status === 'new').length,
    qualified: leads.filter(l => l.status === 'qualified').length,
    hot: leads.filter(l => l.is_hot).length,
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <MarketingNavbar />

      <main className="flex-1">
        {/* Demo Banner */}
        <div className="bg-[#7C3AED] text-white py-3 px-4 text-center text-sm">
          <span className="font-semibold">Mode Demo</span>
          <span className="mx-2">-</span>
          <span>Bac a sable interactif avec donnees fictives.</span>
          <Link href="/auth/register" className="ml-3 underline font-medium hover:no-underline">
            Creer un compte gratuit
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total leads', value: stats.total },
              { label: 'Nouveaux', value: stats.new },
              { label: 'Qualifies', value: stats.qualified },
              { label: 'Chauds', value: stats.hot },
            ].map((stat, i) => (
              <div key={i} className="bg-card rounded-[14px] border border-border p-5">
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <span className="text-3xl font-semibold text-foreground">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          {/* Leads Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-foreground mb-1">Leads</h1>
              <p className="text-sm text-muted-foreground">Gerez et suivez vos prospects (mode demo)</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-border rounded-[10px] hover:bg-muted transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Exporter
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Nouveau lead
              </button>
            </div>
          </div>

          {/* Leads Table */}
          <div className="bg-card rounded-[14px] border border-border overflow-hidden">
            {/* Tabs */}
            <div className="flex items-center gap-1 px-4 pt-4 border-b border-border overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id)
                    if (tab.id === 'hot') triggerTourStep('view-hot-leads')
                  }}
                  aria-pressed={activeTab === tab.id}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-foreground border-[#7C3AED]'
                      : 'text-muted-foreground border-transparent hover:text-foreground'
                  }`}
                >
                  {tab.label}
                  <span className={`px-1.5 py-0.5 text-xs rounded ${
                    activeTab === tab.id ? 'bg-[#7C3AED] text-white' : 'bg-muted text-muted-foreground'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                  type="search"
                  aria-label="Rechercher un prospect"
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  className="w-64 h-9 pl-9 pr-3 text-sm bg-background border border-border rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="w-12 px-4 py-3">
                      <AnimatedCheckbox
                        id="demo-select-visible-leads"
                        aria-label="Selectionner tous les prospects affiches"
                        checked={allVisibleLeadsSelected}
                        onChange={handleSelectAll}
                      />
                    </th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Contact</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Entreprise</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase hidden md:table-cell">Email</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">Statut</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase hidden lg:table-cell">Score</th>
                    <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase hidden lg:table-cell">Source</th>
                    <th scope="col" className="w-12 px-4 py-3"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => {
                    const statusStyle = STATUS_COLORS[lead.status] || STATUS_COLORS.new
                    const initials = `${lead.first_name[0] || ''}${lead.last_name?.[0] || ''}`
                    const scoreColor = lead.score >= 8 ? 'bg-[#E8F5E9] text-[#147A3A]' : lead.score >= 5 ? 'bg-[#FFF3E0] text-[#E65100]' : 'bg-[#FFEBEE] text-[#C62828]'

                    return (
                      <tr key={lead.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="px-4 py-3">
                          <AnimatedCheckbox
                            id={`demo-lead-${lead.id}`}
                            aria-label={`Selectionner ${lead.first_name} ${lead.last_name}`}
                            checked={selectedLeads.includes(lead.id)}
                            onChange={() => setSelectedLeads(prev =>
                              prev.includes(lead.id) ? prev.filter(id => id !== lead.id) : [...prev, lead.id]
                            )}
                          />
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-medium">
                              {initials}
                            </div>
                            <div>
                              <span className="font-medium text-foreground">
                                {lead.first_name} {lead.last_name}
                              </span>
                              {lead.is_hot && (
                                <span className="ml-2 text-xs text-[#C62828]">Chaud</span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{lead.company}</td>
                        <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{lead.email}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${statusStyle.bg} ${statusStyle.text}`}>
                            {STATUS_LABELS[lead.status] || 'Nouveau'}
                          </span>
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${scoreColor}`}>
                            {lead.score}/10
                          </span>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground hidden lg:table-cell">{lead.source}</td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => handleDelete(lead.id)}
                            aria-label={`Supprimer ${lead.first_name} ${lead.last_name}`}
                            className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-red-500 transition-colors"
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between px-4 py-3 border-t border-border">
              <p className="text-sm text-muted-foreground">{filteredLeads.length} leads</p>
              <div className="flex items-center gap-2">
                <button type="button" disabled className="px-3 py-1.5 text-sm text-muted-foreground border border-border rounded-[10px] cursor-not-allowed">
                  Precedent
                </button>
                <button type="button" disabled className="px-3 py-1.5 text-sm text-muted-foreground border border-border rounded-[10px] cursor-not-allowed">
                  Suivant
                </button>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-8 p-6 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px] text-center">
            <h2 className="text-xl font-semibold text-foreground mb-2">Pret a passer en production ?</h2>
            <p className="text-muted-foreground mb-4">Creez votre compte gratuit pour sauvegarder vos donnees et acceder a toutes les fonctionnalites.</p>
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
      </main>

      <MarketingFooter />

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setShowAddModal(false)}>
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-lead-modal-title"
            className="bg-white dark:bg-[#161B22] rounded-[14px] p-6 max-w-md w-full mx-4 shadow-xl border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="add-lead-modal-title" className="text-lg font-semibold mb-4">Nouveau lead (demo)</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Prenom"
                  aria-label="Prenom du lead"
                  value={newLead.first_name}
                  onChange={(e) => setNewLead({ ...newLead, first_name: e.target.value })}
                  className="px-3 py-2 border border-border rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                />
                <input
                  type="text"
                  placeholder="Nom"
                  aria-label="Nom du lead"
                  value={newLead.last_name}
                  onChange={(e) => setNewLead({ ...newLead, last_name: e.target.value })}
                  className="px-3 py-2 border border-border rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                />
              </div>
              <input
                type="email"
                placeholder="Email"
                aria-label="Email du lead"
                value={newLead.email}
                onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
              />
              <input
                type="text"
                placeholder="Entreprise"
                aria-label="Entreprise du lead"
                value={newLead.company}
                onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded-[10px] text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAddLead}
                disabled={!newLead.first_name || !newLead.email}
                className="flex-1 px-4 py-2.5 bg-[#7C3AED] hover:bg-[#6D28D9] text-white rounded-[10px] font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Ajouter
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2.5 border border-border rounded-[10px] font-medium hover:bg-muted transition-colors"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Demo Components */}
      <DemoPopup />
      <ProductTour />
    </div>
  )
}

export default function DemoPage() {
  return (
    <DemoProvider>
      <DemoContent />
    </DemoProvider>
  )
}
