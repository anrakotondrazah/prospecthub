'use client'

import { useState, useCallback, useEffect, useMemo } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { LeadsTable } from './LeadsTable'
import { generateCSV, downloadCSV } from '@/lib/utils/csv'
import { createClient } from '@/lib/supabase/client'
import { DownloadButton, UploadButton, FillButton } from '@/components/ui/buttons'
import { usePagination } from '@/hooks'
import { PaginationControls } from '@/components/ui/PaginationControls'

// Lazy load heavy CSV import modal (380 lines) - only loads when user clicks "Import"
const ImportCSVModal = dynamic(
 () => import('@/components/modals/ImportCSVModal').then(mod => ({ default: mod.ImportCSVModal })),
 {
  loading: () => null,
  ssr: false
 }
)

interface Lead {
 id: number
 uuid: string
 first_name: string | null
 last_name: string | null
 email: string | null
 phone: string | null
 status: string
 score: number | null
 is_hot: boolean
 source: string | null
 company_name: string | null
 created_at: string
 owner_id: number | null
}

interface LeadsPageClientProps {
 initialLeads: Lead[]
 organizationId: number
 totalCount: number
 /** True if count query failed but leads might still exist */
 hasCountError?: boolean
}

export function LeadsPageClient({ initialLeads, organizationId, totalCount, hasCountError }: LeadsPageClientProps) {
 const [leads, setLeads] = useState<Lead[]>(initialLeads)

 // Sync leads when pagination changes (server re-fetches with new offset)
 useEffect(() => {
  setLeads(initialLeads)
 }, [initialLeads])

 const pagination = usePagination({ totalCount, defaultLimit: 50 })
 const [isImportModalOpen, setIsImportModalOpen] = useState(false)
 const [isExporting, setIsExporting] = useState(false)

 // Memoize supabase client to avoid recreating on each render
 const supabase = useMemo(() => createClient(), [])

 const handleImport = useCallback(async (importedLeads: Record<string, string>[]) => {
  try {
   const response = await fetch('/api/leads/import', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ leads: importedLeads }),
   })

   const result = await response.json()

   if (!response.ok) {
    return { success: 0, errors: importedLeads.length }
   }

   if (result.imported > 0) {
    // Reload leads with shared_info for badge display
    const { data: rawLeads } = await supabase
     .from('leads')
     .select(`
       id, uuid, first_name, last_name, email, phone, status, score, is_hot, source, company_name, created_at, owner_id,
       shared_leads_organizations(
         shared_lead:shared_leads(
           organizations_count
         )
       )
     `)
     .eq('organization_id', organizationId)
     .order('created_at', { ascending: false })
     .limit(50)

    if (rawLeads) {
     const transformedLeads = rawLeads.map(lead => {
      const slo = lead.shared_leads_organizations as Array<{ shared_lead: Array<{ organizations_count: number }> }> | null
      const sharedLead = slo?.[0]?.shared_lead?.[0]
      return {
       ...lead,
       shared_leads_organizations: undefined,
       shared_info: sharedLead ? {
        isShared: sharedLead.organizations_count > 1,
        organizationsCount: sharedLead.organizations_count,
       } : null,
      }
     })
     setLeads(transformedLeads)
    }
   }

   return { success: result.imported || 0, errors: result.errors || 0 }
  } catch {
   return { success: 0, errors: importedLeads.length }
  }
 }, [organizationId, supabase])

 const handleExport = useCallback(async () => {
  setIsExporting(true)

  try {
   const { data: allLeads } = await supabase
    .from('leads')
    .select('first_name, last_name, email, phone, company_name, company_siret, address_city, address_postal_code, status, score, source, created_at')
    .eq('organization_id', organizationId)
    .order('created_at', { ascending: false })

   if (allLeads && allLeads.length > 0) {
    const headers = ['first_name', 'last_name', 'email', 'phone', 'company_name', 'company_siret', 'address_city', 'address_postal_code', 'status', 'score', 'source', 'created_at']
    const csv = generateCSV(headers, allLeads)
    const filename = `leads_export_${new Date().toISOString().split('T')[0]}.csv`
    downloadCSV(filename, csv)
   }
  } catch (err: unknown) {
   alert('Erreur lors de l\'export')
  }

  setIsExporting(false)
 }, [organizationId, supabase])

 return (
  <div>
   {/* Recoverable error alert when count query failed */}
   {hasCountError && (
    <div className="mb-4 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-[10px] flex items-start gap-3">
     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" aria-hidden="true">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
     </svg>
     <div>
      <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
       Erreur de comptage
      </p>
      <p className="text-sm text-amber-700 dark:text-amber-300 mt-0.5">
       Le nombre total de leads n&apos;a pas pu etre recupere. La pagination peut etre imprecise.
      </p>
     </div>
    </div>
   )}
   <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
    <div>
     <h1 className="text-[23.5px] font-semibold text-foreground mb-1">Leads</h1>
     <p className="text-sm text-muted-foreground">
      {hasCountError ? 'Leads' : `${totalCount.toLocaleString('fr-FR')} lead${totalCount !== 1 ? 's' : ''}`}
     </p>
    </div>
    <div className="flex items-center gap-3">
     <UploadButton
      onClick={() => setIsImportModalOpen(true)}
      tooltip="Importer CSV"
     />
     <DownloadButton
      onClick={handleExport}
      tooltip="Exporter CSV"
      disabled={isExporting || leads.length === 0}
     />
     <Link href="/base-entreprises">
      <FillButton>
       <span className="flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
         <line x1="12" y1="5" x2="12" y2="19" />
         <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Trouver leads
       </span>
      </FillButton>
     </Link>
    </div>
   </div>

   <LeadsTable leads={leads} />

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

   <ImportCSVModal
    isOpen={isImportModalOpen}
    onClose={() => setIsImportModalOpen(false)}
    onImport={handleImport}
   />
  </div>
 )
}
