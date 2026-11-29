'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
// DownloadButton available if needed
import {
  FileSearch,
  Clock,
  User,
  Filter,
  Calendar,
  Eye,
  History,
  Plus,
  Pencil,
  Trash2,
  LogIn,
  Shield,
  Download
} from 'lucide-react'

type ActionType = 'CREATE' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'EXPORT'

interface AuditLog {
  id: string
  date: string
  user: string
  userEmail: string
  action: ActionType
  object: string
  objectId?: string
  details: string
  ip: string
}

const mockLogs: AuditLog[] = [
  { id: '1', date: '2026-11-29 14:32', user: 'Jean Dupont', userEmail: 'jean.dupont@email.fr', action: 'UPDATE', object: 'Contact', objectId: 'c-123', details: 'Email modifie', ip: '192.168.1.1' },
  { id: '2', date: '2026-11-29 14:28', user: 'Marie Martin', userEmail: 'marie.martin@company.com', action: 'CREATE', object: 'Deal', objectId: 'd-456', details: 'Deal "Contrat ABC" cree', ip: '192.168.1.2' },
  { id: '3', date: '2026-11-29 14:15', user: 'Pierre Bernard', userEmail: 'p.bernard@test.fr', action: 'DELETE', object: 'Task', objectId: 't-789', details: 'Tache "Appel client" supprimee', ip: '192.168.1.3' },
  { id: '4', date: '2026-11-29 13:45', user: 'Sophie Leroy', userEmail: 'sophie.leroy@demo.com', action: 'LOGIN', object: 'Session', details: 'Connexion reussie', ip: '192.168.1.4' },
  { id: '5', date: '2026-11-29 12:30', user: 'Thomas Moreau', userEmail: 'thomas.m@example.fr', action: 'EXPORT', object: 'Contacts', details: 'Export CSV de 234 contacts', ip: '192.168.1.5' },
  { id: '6', date: '2026-11-29 11:20', user: 'Jean Dupont', userEmail: 'jean.dupont@email.fr', action: 'UPDATE', object: 'Company', objectId: 'co-321', details: 'Secteur et effectif mis a jour', ip: '192.168.1.1' },
  { id: '7', date: '2026-11-29 10:00', user: 'Marie Martin', userEmail: 'marie.martin@company.com', action: 'CREATE', object: 'Contact', objectId: 'c-654', details: 'Nouveau contact "Alain Robert"', ip: '192.168.1.2' },
  { id: '8', date: '2026-11-28 18:30', user: 'Admin System', userEmail: 'admin@system.local', action: 'LOGOUT', object: 'Session', details: 'Deconnexion automatique (inactivite)', ip: '127.0.0.1' },
]

const ACTION_ICONS: Record<ActionType, React.ElementType> = {
  CREATE: Plus,
  UPDATE: Pencil,
  DELETE: Trash2,
  LOGIN: LogIn,
  LOGOUT: LogIn,
  EXPORT: Download,
}

const ACTION_COLORS: Record<ActionType, string> = {
  CREATE: 'text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400',
  UPDATE: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400',
  DELETE: 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400',
  LOGIN: 'text-purple-600 bg-purple-100 dark:bg-purple-900/30 dark:text-purple-400',
  LOGOUT: 'text-[#9BA0A6] bg-[#F5F6F8] dark:bg-[#0D1117] dark:text-[#8B949E]',
  EXPORT: 'text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400',
}

const ACTION_LABELS: Record<ActionType, string> = {
  CREATE: 'Creation',
  UPDATE: 'Modification',
  DELETE: 'Suppression',
  LOGIN: 'Connexion',
  LOGOUT: 'Deconnexion',
  EXPORT: 'Export',
}

export default function AuditLogsPage() {
  const [logs] = useState<AuditLog[]>(mockLogs)
  const [filterUser, setFilterUser] = useState('')
  const [filterAction, setFilterAction] = useState<ActionType | ''>('')
  const [filterDateStart, setFilterDateStart] = useState('')
  const [filterDateEnd, setFilterDateEnd] = useState('')
  const [isExporting, setIsExporting] = useState(false)

  // Get unique users for filter
  const uniqueUsers = Array.from(new Set(logs.map(log => log.user)))

  // Filter logs
  const filteredLogs = logs.filter(log => {
    if (filterUser && log.user !== filterUser) return false
    if (filterAction && log.action !== filterAction) return false
    // Date filtering would be implemented with actual date comparison
    return true
  })

  const handleExportLogs = async () => {
    setIsExporting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsExporting(false)
  }

  const handleViewEntity = (log: AuditLog) => {
    // Would navigate to entity detail
    console.log('View entity:', log.objectId)
  }

  const handleViewUserHistory = (user: string) => {
    // Would filter by user
    setFilterUser(user)
  }

  return (
    <>
      <SettingsHeader
        title="Logs d'audit"
        description="Consultez l'historique des actions effectuees dans votre CRM"
        breadcrumbs={[{ label: 'Gestion des donnees', href: '/settings/data-management/audit-logs' }]}
      />

      <div className="space-y-6">
        {/* Admin Only Badge & Retention Notice */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
              <Shield className="w-3.5 h-3.5" />
              Admin Only
            </span>
            <span className="text-sm text-[#9BA0A6]">
              Retention: 90 jours
            </span>
          </div>
          <button
            onClick={handleExportLogs}
            disabled={isExporting}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-[10px] text-sm font-medium transition-colors ${
              isExporting
                ? 'bg-[#E2E4E6] dark:bg-[#21262D] text-[#9BA0A6] cursor-not-allowed'
                : 'bg-[#0066FF] text-white hover:bg-[#0052CC]'
            }`}
          >
            {isExporting ? (
              <>
                <div
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                  role="status"
                  aria-label="Export en cours"
                />
                Export...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" aria-hidden="true" />
                Exporter CSV
              </>
            )}
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-[#9BA0A6]" />
            <h2 className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Filtres</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* User Filter */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                <User className="w-4 h-4" />
                Utilisateur
              </label>
              <select
                value={filterUser}
                onChange={(e) => setFilterUser(e.target.value)}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
              >
                <option value="">Tous les utilisateurs</option>
                {uniqueUsers.map(user => (
                  <option key={user} value={user}>{user}</option>
                ))}
              </select>
            </div>

            {/* Action Filter */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                <FileSearch className="w-4 h-4" />
                Type d action
              </label>
              <select
                value={filterAction}
                onChange={(e) => setFilterAction(e.target.value as ActionType | '')}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
              >
                <option value="">Toutes les actions</option>
                <option value="CREATE">Creation</option>
                <option value="UPDATE">Modification</option>
                <option value="DELETE">Suppression</option>
                <option value="LOGIN">Connexion</option>
                <option value="LOGOUT">Deconnexion</option>
                <option value="EXPORT">Export</option>
              </select>
            </div>

            {/* Date Range - Start */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                <Calendar className="w-4 h-4" />
                Date debut
              </label>
              <input
                type="date"
                value={filterDateStart}
                onChange={(e) => setFilterDateStart(e.target.value)}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
              />
            </div>

            {/* Date Range - End */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                <Calendar className="w-4 h-4" />
                Date fin
              </label>
              <input
                type="date"
                value={filterDateEnd}
                onChange={(e) => setFilterDateEnd(e.target.value)}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
              />
            </div>
          </div>

          {/* Clear Filters */}
          {(filterUser || filterAction || filterDateStart || filterDateEnd) && (
            <button
              onClick={() => {
                setFilterUser('')
                setFilterAction('')
                setFilterDateStart('')
                setFilterDateEnd('')
              }}
              className="mt-4 text-sm text-[#0066FF] hover:underline"
            >
              Reinitialiser les filtres
            </button>
          )}
        </div>

        {/* Logs Table */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#F5F6F8] dark:bg-[#21262D]">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Date/Heure</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Utilisateur</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Action</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Objet</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Details</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">IP</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => {
                  const ActionIcon = ACTION_ICONS[log.action]
                  return (
                    <tr key={log.id} className="border-t border-[#E2E4E6] dark:border-[#30363D] hover:bg-[#F5F6F8] dark:hover:bg-[#21262D]/50">
                      <td className="px-4 py-3 text-[#4E525A] dark:text-[#8B949E]">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {log.date}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-[#0D0F14] dark:text-[#E6EDF3] font-medium">{log.user}</p>
                          <p className="text-xs text-[#9BA0A6]">{log.userEmail}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${ACTION_COLORS[log.action]}`}>
                          <ActionIcon className="w-3 h-3" />
                          {ACTION_LABELS[log.action]}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[#0D0F14] dark:text-[#E6EDF3]">
                        {log.object}
                        {log.objectId && (
                          <span className="text-xs text-[#9BA0A6] ml-1">({log.objectId})</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[#4E525A] dark:text-[#8B949E] max-w-xs truncate">
                        {log.details}
                      </td>
                      <td className="px-4 py-3 text-[#9BA0A6] font-mono text-xs">
                        {log.ip}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {log.objectId && (
                            <button
                              onClick={() => handleViewEntity(log)}
                              className="p-1.5 rounded-[10px] hover:bg-[#F5F6F8] dark:hover:bg-[#30363D] text-[#9BA0A6] hover:text-[#0066FF] transition-colors"
                              title="Voir l'entite"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleViewUserHistory(log.user)}
                            className="p-1.5 rounded-[10px] hover:bg-[#F5F6F8] dark:hover:bg-[#30363D] text-[#9BA0A6] hover:text-[#0066FF] transition-colors"
                            title="Historique utilisateur"
                          >
                            <History className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination / Info */}
          <div className="px-4 py-3 border-t border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F6F8] dark:bg-[#21262D]">
            <p className="text-sm text-[#9BA0A6]">
              Affichage de {filteredLogs.length} sur {logs.length} entrees
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
