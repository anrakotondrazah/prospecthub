'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { DownloadButton, AnimatedCheckbox } from '@/components/ui/buttons'
import { Download, FileDown, Check, Clock, Calendar, User } from 'lucide-react'

interface ExportHistory {
  id: string
  date: string
  objects: string[]
  format: 'csv' | 'excel' | 'json'
  records: number
  size: string
  status: 'completed' | 'processing' | 'failed'
}

type ExportFormat = 'csv' | 'excel' | 'json'

interface ObjectConfig {
  key: string
  label: string
  properties: string[]
}

const EXPORT_OBJECTS: ObjectConfig[] = [
  {
    key: 'contacts',
    label: 'Contacts',
    properties: ['Prenom', 'Nom', 'Email', 'Telephone', 'Entreprise', 'Poste', 'Date creation', 'Derniere activite'],
  },
  {
    key: 'companies',
    label: 'Entreprises',
    properties: ['Nom', 'Domaine', 'Secteur', 'Effectif', 'Chiffre affaires', 'Ville', 'Pays', 'Date creation'],
  },
  {
    key: 'deals',
    label: 'Deals',
    properties: ['Nom', 'Montant', 'Etape', 'Probabilite', 'Date fermeture', 'Proprietaire', 'Contact', 'Entreprise'],
  },
  {
    key: 'tasks',
    label: 'Taches',
    properties: ['Titre', 'Type', 'Priorite', 'Statut', 'Date echeance', 'Assigne a', 'Contact associe'],
  },
]

const mockHistory: ExportHistory[] = [
  { id: '1', date: '2026-11-29 10:15', objects: ['Contacts', 'Entreprises'], format: 'csv', records: 1245, size: '2.3 MB', status: 'completed' },
  { id: '2', date: '2026-11-28 16:30', objects: ['Deals'], format: 'excel', records: 89, size: '156 KB', status: 'completed' },
  { id: '3', date: '2026-11-27 09:00', objects: ['Contacts'], format: 'json', records: 523, size: '1.1 MB', status: 'completed' },
]

export default function ExportPage() {
  const [selectedObjects, setSelectedObjects] = useState<string[]>([])
  const [selectedProperties, setSelectedProperties] = useState<Record<string, string[]>>({})
  const [format, setFormat] = useState<ExportFormat>('csv')
  const [dateRange, setDateRange] = useState({ start: '', end: '' })
  const [owner, setOwner] = useState('')
  const [isExporting, setIsExporting] = useState(false)

  const toggleObject = (key: string) => {
    setSelectedObjects(prev =>
      prev.includes(key) ? prev.filter(o => o !== key) : [...prev, key]
    )
    // Initialize properties when object is selected
    if (!selectedObjects.includes(key)) {
      const obj = EXPORT_OBJECTS.find(o => o.key === key)
      if (obj) {
        setSelectedProperties(prev => ({ ...prev, [key]: obj.properties }))
      }
    }
  }

  const toggleProperty = (objectKey: string, property: string) => {
    setSelectedProperties(prev => {
      const current = prev[objectKey] || []
      return {
        ...prev,
        [objectKey]: current.includes(property)
          ? current.filter(p => p !== property)
          : [...current, property]
      }
    })
  }

  const toggleAllProperties = (objectKey: string) => {
    const obj = EXPORT_OBJECTS.find(o => o.key === objectKey)
    if (!obj) return

    setSelectedProperties(prev => {
      const current = prev[objectKey] || []
      const allSelected = current.length === obj.properties.length
      return {
        ...prev,
        [objectKey]: allSelected ? [] : [...obj.properties]
      }
    })
  }

  const calculateEstimatedSize = (): string => {
    if (selectedObjects.length === 0) return '0 KB'
    // Mock calculation
    const totalProps = selectedObjects.reduce((acc, key) => {
      return acc + (selectedProperties[key]?.length || 0)
    }, 0)
    const size = totalProps * 50 // ~50KB per property selected
    return size > 1000 ? `${(size / 1000).toFixed(1)} MB` : `${size} KB`
  }

  const handleExport = async () => {
    // Fonctionnalite a venir - pour l'instant juste une simulation
    setIsExporting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsExporting(false)
    alert('Export termine. Fonctionnalite complete a venir.')
  }

  const getStatusBadge = (status: ExportHistory['status']) => {
    switch (status) {
      case 'completed':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"><Check className="w-3 h-3" /> Termine</span>
      case 'processing':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"><Clock className="w-3 h-3" /> En cours</span>
      case 'failed':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Echec</span>
    }
  }

  return (
    <>
      <SettingsHeader
        title="Export de donnees"
        description="Exportez vos donnees CRM dans differents formats"
        breadcrumbs={[{ label: 'Gestion des donnees', href: '/settings/data-management/export' }]}
      />

      <div className="space-y-6">
        {/* Object Selection */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Objets a exporter
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {EXPORT_OBJECTS.map((obj) => (
              <label
                key={obj.key}
                className={`flex items-center gap-3 p-4 border rounded-[10px] cursor-pointer transition-colors ${
                  selectedObjects.includes(obj.key)
                    ? 'border-[#0066FF] bg-[#0066FF]/5'
                    : 'border-[#E2E4E6] dark:border-[#30363D] hover:bg-[#F5F6F8] dark:hover:bg-[#21262D]'
                }`}
              >
                <AnimatedCheckbox
                  id={`export-object-${obj.key}`}
                  checked={selectedObjects.includes(obj.key)}
                  onChange={() => toggleObject(obj.key)}
                  aria-label={`Exporter ${obj.label}`}
                />
                <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                  {obj.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Property Selection */}
        {selectedObjects.length > 0 && (
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
              Proprietes a inclure
            </h2>
            <div className="space-y-6">
              {selectedObjects.map((objectKey) => {
                const obj = EXPORT_OBJECTS.find(o => o.key === objectKey)
                if (!obj) return null
                const selectedProps = selectedProperties[objectKey] || []
                const allSelected = selectedProps.length === obj.properties.length

                return (
                  <div key={objectKey}>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                        {obj.label}
                      </h3>
                      <button
                        onClick={() => toggleAllProperties(objectKey)}
                        className="text-xs text-[#0066FF] hover:underline"
                      >
                        {allSelected ? 'Tout deselectionner' : 'Tout selectionner'}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {obj.properties.map((prop) => (
                        <label
                          key={prop}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs cursor-pointer transition-colors ${
                            selectedProps.includes(prop)
                              ? 'bg-[#0066FF] text-white'
                              : 'bg-[#F5F6F8] dark:bg-[#21262D] text-[#4E525A] dark:text-[#8B949E] hover:bg-[#E2E4E6] dark:hover:bg-[#30363D]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={selectedProps.includes(prop)}
                            onChange={() => toggleProperty(objectKey, prop)}
                            className="sr-only"
                          />
                          {prop}
                        </label>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Format & Filters */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Format et filtres
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Format */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                <FileDown className="w-4 h-4" />
                Format
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as ExportFormat)}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
              >
                <option value="csv">CSV</option>
                <option value="excel">Excel (.xlsx)</option>
                <option value="json">JSON</option>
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
                value={dateRange.start}
                onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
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
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
              />
            </div>

            {/* Owner */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                <User className="w-4 h-4" />
                Proprietaire
              </label>
              <select
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF]"
              >
                <option value="">Tous</option>
                <option value="me">Mes donnees</option>
                <option value="team">Mon equipe</option>
              </select>
            </div>
          </div>
        </div>

        {/* Export Button */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
                <span className="font-medium">{selectedObjects.length}</span> objet(s) selectionne(s)
              </p>
              <p className="text-xs text-[#9BA0A6]">
                Taille estimee: {calculateEstimatedSize()}
              </p>
            </div>
            <button
              onClick={handleExport}
              disabled={selectedObjects.length === 0 || isExporting}
              className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-[10px] text-sm font-medium transition-colors ${
                selectedObjects.length === 0 || isExporting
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
                  Export en cours...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Exporter
                </>
              )}
            </button>
          </div>
        </div>

        {/* Export History */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
            Historique des exports
          </h2>
          <p className="text-sm text-[#9BA0A6] mb-4">(Donnees de demonstration)</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#F5F6F8] dark:bg-[#21262D]">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Date</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Objets</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Format</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Enregistrements</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Taille</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Statut</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]"></th>
                </tr>
              </thead>
              <tbody>
                {mockHistory.map((item) => (
                  <tr key={item.id} className="border-t border-[#E2E4E6] dark:border-[#30363D]">
                    <td className="px-4 py-3 text-[#4E525A] dark:text-[#8B949E]">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {item.date}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#0D0F14] dark:text-[#E6EDF3]">{item.objects.join(', ')}</td>
                    <td className="px-4 py-3 text-[#4E525A] dark:text-[#8B949E] uppercase">{item.format}</td>
                    <td className="px-4 py-3 text-[#4E525A] dark:text-[#8B949E]">{item.records.toLocaleString()}</td>
                    <td className="px-4 py-3 text-[#4E525A] dark:text-[#8B949E]">{item.size}</td>
                    <td className="px-4 py-3">{getStatusBadge(item.status)}</td>
                    <td className="px-4 py-3">
                      {item.status === 'completed' && (
                        <DownloadButton
                          tooltip="Telecharger (demo)"
                          disabled={true}
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
