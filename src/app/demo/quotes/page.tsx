'use client'

import Link from 'next/link'

const DEMO_QUOTES = [
  {
    id: 1,
    number: 'DEV-2026-0001',
    name: 'Devis TechCorp - Implementation CRM',
    client: 'TechCorp SAS',
    total: 15000,
    status: 'sent',
    date: '2026-12-15',
  },
  {
    id: 2,
    number: 'DEV-2026-0002',
    name: 'Devis AgenceDigitale - Formation',
    client: 'AgenceDigitale',
    total: 3500,
    status: 'draft',
    date: '2026-12-18',
  },
  {
    id: 3,
    number: 'DEV-2026-0003',
    name: 'Devis StartupLab - Pack Premium',
    client: 'StartupLab',
    total: 24000,
    status: 'accepted',
    date: '2026-12-10',
  },
]

const STATUS_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  draft: { bg: 'bg-[#F5F7F9] dark:bg-[#21262D]', text: 'text-[#4E525A] dark:text-[#8B949E]', label: 'Brouillon' },
  sent: { bg: 'bg-[#E3F2FD]', text: 'text-[#1565C0]', label: 'Envoye' },
  accepted: { bg: 'bg-[#E8F5E9]', text: 'text-[#147A3A]', label: 'Accepte' },
  rejected: { bg: 'bg-[#FFEBEE]', text: 'text-[#C62828]', label: 'Refuse' },
}

export default function DemoQuotesPage() {
  const totalDraft = DEMO_QUOTES.filter(q => q.status === 'draft').reduce((sum, q) => sum + q.total, 0)
  const totalSent = DEMO_QUOTES.filter(q => q.status === 'sent').reduce((sum, q) => sum + q.total, 0)
  const totalAccepted = DEMO_QUOTES.filter(q => q.status === 'accepted').reduce((sum, q) => sum + q.total, 0)

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">Devis</h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Gerez vos propositions commerciales (mode demo)</p>
        </div>
        <button
          disabled
          className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] opacity-50 cursor-not-allowed rounded-[10px]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Nouveau devis
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Brouillons</p>
          <span className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(totalDraft)}
          </span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Envoyes</p>
          <span className="text-xl font-semibold text-[#1565C0]">
            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(totalSent)}
          </span>
        </div>
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4">
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mb-1">Acceptes</p>
          <span className="text-xl font-semibold text-[#147A3A]">
            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(totalAccepted)}
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#E2E4E6] dark:border-[#30363D]">
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Reference</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Nom</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase hidden md:table-cell">Client</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Montant</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase">Statut</th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-[#4E525A] dark:text-[#8B949E] uppercase hidden lg:table-cell">Date</th>
            </tr>
          </thead>
          <tbody>
            {DEMO_QUOTES.map((quote) => {
              const statusStyle = STATUS_STYLES[quote.status] || STATUS_STYLES.draft
              return (
                <tr key={quote.id} className="border-b border-[#E2E4E6] dark:border-[#30363D] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D] transition-colors">
                  <td className="px-4 py-3">
                    <span className="text-sm font-mono text-[#4E525A] dark:text-[#8B949E]">{quote.number}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{quote.name}</span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">{quote.client}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                      {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(quote.total)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded ${statusStyle.bg} ${statusStyle.text}`}>
                      {statusStyle.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                      {new Date(quote.date).toLocaleDateString('fr-FR')}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Info */}
      <div className="mt-6 p-4 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px]">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          En mode demo, la creation de devis n'est pas disponible.
          <Link href="/auth/register" className="text-[#7C3AED] hover:underline ml-1">
            Creez un compte
          </Link> pour generer des devis PDF professionnels.
        </p>
      </div>
    </div>
  )
}
