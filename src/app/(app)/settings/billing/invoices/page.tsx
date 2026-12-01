'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'

interface Invoice {
  id: string
  date: string
  number: string
  amount: number
  status: 'paid' | 'pending' | 'failed'
}

export default function InvoicesPage() {
  const [yearFilter, setYearFilter] = useState('2026')
  const [statusFilter, setStatusFilter] = useState('all')

  const [invoices] = useState<Invoice[]>([
    { id: '1', date: '2026-11-15', number: 'INV-2026-0011', amount: 79, status: 'paid' },
    { id: '2', date: '2026-10-15', number: 'INV-2026-0010', amount: 79, status: 'paid' },
    { id: '3', date: '2026-09-15', number: 'INV-2026-0009', amount: 79, status: 'paid' },
    { id: '4', date: '2026-08-15', number: 'INV-2026-0008', amount: 79, status: 'paid' },
    { id: '5', date: '2026-07-15', number: 'INV-2026-0007', amount: 79, status: 'paid' },
    { id: '6', date: '2026-06-15', number: 'INV-2026-0006', amount: 29, status: 'paid' },
  ])

  const filteredInvoices = invoices.filter(invoice => {
    const invoiceYear = invoice.date.split('-')[0]
    if (yearFilter !== 'all' && invoiceYear !== yearFilter) return false
    if (statusFilter !== 'all' && invoice.status !== statusFilter) return false
    return true
  })

  const statusLabels: Record<string, string> = {
    paid: 'Payee',
    pending: 'En attente',
    failed: 'Echouee',
  }

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-[#147A3A]/10 text-[#147A3A] dark:text-[#3FB950]'
      case 'pending':
        return 'bg-[#B88217]/10 text-[#B88217] dark:text-[#D29922]'
      case 'failed':
        return 'bg-[#B42318]/10 text-[#B42318] dark:text-[#F85149]'
      default:
        return 'bg-[#E2E4E6] dark:bg-[#30363D] text-[#4E525A] dark:text-[#8B949E]'
    }
  }

  const handleDownload = (invoiceId: string) => {
    // TODO: Implement PDF download
    console.log(`Downloading invoice ${invoiceId}`)
  }

  const handleResend = (invoiceId: string) => {
    // TODO: Implement email resend
    console.log(`Resending invoice ${invoiceId}`)
  }

  const handleExportAll = () => {
    // TODO: Implement export all
    console.log('Exporting all invoices')
  }

  return (
    <div>
      <SettingsHeader
        title="Factures"
        description="Consultez et telechargez votre historique de facturation"
        breadcrumbs={[{ label: 'Facturation', href: '/settings/billing/subscription' }]}
      />

      <div className="space-y-6">
        {/* Filtres et export */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div>
                <label htmlFor="yearFilter" className="sr-only">Annee</label>
                <select
                  id="yearFilter"
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="h-9 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                >
                  <option value="all">Toutes les annees</option>
                  <option value="2026">2026</option>
                  <option value="2025">2025</option>
                </select>
              </div>
              <div>
                <label htmlFor="statusFilter" className="sr-only">Statut</label>
                <select
                  id="statusFilter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-9 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="paid">Payee</option>
                  <option value="pending">En attente</option>
                  <option value="failed">Echouee</option>
                </select>
              </div>
            </div>
            <button
              disabled
              title="Fonctionnalite a venir"
              className="h-9 px-4 text-sm font-medium text-[#9BA0A6] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] cursor-not-allowed"
            >
              Exporter tout
            </button>
          </div>
        </div>

        {/* Table factures */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E2E4E6] dark:border-[#30363D] bg-[#FAFAFA] dark:bg-[#0D1117]">
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">Numero</th>
                  <th className="text-right py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">Montant</th>
                  <th className="text-left py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">Statut</th>
                  <th className="text-right py-3 px-4 font-medium text-[#4E525A] dark:text-[#8B949E]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-sm text-[#4E525A] dark:text-[#8B949E]">
                      Aucune facture trouvee
                    </td>
                  </tr>
                ) : (
                  filteredInvoices.map((invoice) => (
                    <tr key={invoice.id} className="border-b border-[#E2E4E6] dark:border-[#30363D] last:border-0 hover:bg-[#FAFAFA] dark:hover:bg-[#0D1117]">
                      <td className="py-3 px-4 text-[#4E525A] dark:text-[#8B949E]">
                        {new Date(invoice.date).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="py-3 px-4 text-[#0D0F14] dark:text-[#E6EDF3] font-medium">
                        {invoice.number}
                      </td>
                      <td className="py-3 px-4 text-right text-[#0D0F14] dark:text-[#E6EDF3]">
                        {invoice.amount.toFixed(2)} EUR
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex px-2 py-0.5 text-xs font-medium rounded-full ${getStatusStyle(invoice.status)}`}>
                          {statusLabels[invoice.status]}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            disabled
                            title="Fonctionnalite a venir"
                            className="h-7 px-2 text-xs font-medium text-[#9BA0A6] rounded cursor-not-allowed"
                          >
                            PDF
                          </button>
                          <button
                            disabled
                            title="Fonctionnalite a venir"
                            className="h-7 px-2 text-xs font-medium text-[#9BA0A6] rounded cursor-not-allowed"
                          >
                            Renvoyer
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Resume */}
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Resume de l'annee
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="p-4 rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#FAFAFA] dark:bg-[#0D1117]">
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Total paye</p>
              <p className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3] mt-1">
                {filteredInvoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0).toFixed(2)} EUR
              </p>
            </div>
            <div className="p-4 rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#FAFAFA] dark:bg-[#0D1117]">
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Nombre de factures</p>
              <p className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3] mt-1">
                {filteredInvoices.length}
              </p>
            </div>
            <div className="p-4 rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-[#FAFAFA] dark:bg-[#0D1117]">
              <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">Moyenne mensuelle</p>
              <p className="text-2xl font-bold text-[#0D0F14] dark:text-[#E6EDF3] mt-1">
                {filteredInvoices.length > 0
                  ? (filteredInvoices.reduce((sum, i) => sum + i.amount, 0) / filteredInvoices.length).toFixed(2)
                  : '0.00'} EUR
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
