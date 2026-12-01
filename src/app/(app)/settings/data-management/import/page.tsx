'use client'

import { useState, useCallback } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import { Upload, FileSpreadsheet, ChevronRight, Check, AlertCircle, Clock, X } from 'lucide-react'

type ImportStep = 'upload' | 'mapping' | 'validation' | 'import'

interface ColumnMapping {
  sourceColumn: string
  targetProperty: string
}

interface ImportHistory {
  id: string
  date: string
  filename: string
  type: 'contacts' | 'companies' | 'deals'
  records: number
  status: 'success' | 'partial' | 'failed'
  errors?: number
}

const AVAILABLE_PROPERTIES = {
  contacts: ['Prenom', 'Nom', 'Email', 'Telephone', 'Entreprise', 'Poste', 'Adresse', 'Ville', 'Code postal'],
  companies: ['Nom', 'Domaine', 'Secteur', 'Effectif', 'Chiffre affaires', 'Adresse', 'Ville', 'Pays'],
  deals: ['Nom', 'Montant', 'Etape', 'Date fermeture', 'Contact', 'Entreprise', 'Proprietaire'],
}

const mockHistory: ImportHistory[] = [
  { id: '1', date: '2026-11-28 15:30', filename: 'contacts_nov2026.csv', type: 'contacts', records: 234, status: 'success' },
  { id: '2', date: '2026-11-25 10:15', filename: 'prospects_q4.xlsx', type: 'contacts', records: 156, status: 'partial', errors: 12 },
  { id: '3', date: '2026-11-20 09:00', filename: 'entreprises.csv', type: 'companies', records: 89, status: 'success' },
]

const mockPreviewData = [
  { col1: 'Jean', col2: 'Dupont', col3: 'jean.dupont@email.fr', col4: '+33612345678' },
  { col1: 'Marie', col2: 'Martin', col3: 'marie.martin@company.com', col4: '+33698765432' },
  { col1: 'Pierre', col2: 'Bernard', col3: 'p.bernard@test.fr', col4: '+33611223344' },
  { col1: 'Sophie', col2: 'Leroy', col3: 'sophie.leroy@demo.com', col4: '+33655667788' },
  { col1: 'Thomas', col2: 'Moreau', col3: 'thomas.m@example.fr', col4: '+33644556677' },
]

export default function ImportPage() {
  const [currentStep, setCurrentStep] = useState<ImportStep>('upload')
  const [isDragging, setIsDragging] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [importType, setImportType] = useState<'contacts' | 'companies' | 'deals'>('contacts')
  const [mappings, setMappings] = useState<ColumnMapping[]>([
    { sourceColumn: 'Colonne 1', targetProperty: '' },
    { sourceColumn: 'Colonne 2', targetProperty: '' },
    { sourceColumn: 'Colonne 3', targetProperty: '' },
    { sourceColumn: 'Colonne 4', targetProperty: '' },
  ])
  const [importOption, setImportOption] = useState<'skip' | 'update' | 'create'>('skip')
  const [isImporting, setIsImporting] = useState(false)

  const steps = [
    { key: 'upload', label: 'Fichier', icon: Upload },
    { key: 'mapping', label: 'Mapping', icon: FileSpreadsheet },
    { key: 'validation', label: 'Validation', icon: Check },
    { key: 'import', label: 'Import', icon: ChevronRight },
  ]

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file && (file.name.endsWith('.csv') || file.name.endsWith('.xlsx') || file.name.endsWith('.xls'))) {
      setUploadedFile(file)
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedFile(file)
    }
  }

  const handleMappingChange = (index: number, targetProperty: string) => {
    setMappings(prev => prev.map((m, i) => i === index ? { ...m, targetProperty } : m))
  }

  const handleStartImport = async () => {
    setIsImporting(true)
    // Simulate import process
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsImporting(false)
    // Reset to initial state
    setCurrentStep('upload')
    setUploadedFile(null)
  }

  const getStatusBadge = (status: ImportHistory['status']) => {
    switch (status) {
      case 'success':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"><Check className="w-3 h-3" /> Succes</span>
      case 'partial':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"><AlertCircle className="w-3 h-3" /> Partiel</span>
      case 'failed':
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"><X className="w-3 h-3" /> Echec</span>
    }
  }

  return (
    <>
      <SettingsHeader
        title="Import de donnees"
        description="Importez vos contacts, entreprises et deals depuis des fichiers CSV ou Excel"
        breadcrumbs={[{ label: 'Gestion des donnees', href: '/settings/data-management/import' }]}
      />

      <div className="space-y-6">
        {/* Progress Steps */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const isActive = step.key === currentStep
              const isCompleted = steps.findIndex(s => s.key === currentStep) > index
              const Icon = step.icon

              return (
                <div key={step.key} className="flex items-center flex-1 last:flex-none">
                  <div className="flex items-center gap-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      isCompleted ? 'bg-[#22c55e] text-white' :
                      isActive ? 'bg-[#7C3AED] text-white' :
                      'bg-[#F5F6F8] dark:bg-[#21262D] text-[#9BA0A6]'
                    }`}>
                      {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                    </div>
                    <span className={`text-sm font-medium hidden sm:block ${
                      isActive ? 'text-[#0D0F14] dark:text-[#E6EDF3]' : 'text-[#9BA0A6]'
                    }`}>{step.label}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${
                      isCompleted ? 'bg-[#22c55e]' : 'bg-[#E2E4E6] dark:bg-[#30363D]'
                    }`} />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          {/* Step 1: Upload */}
          {currentStep === 'upload' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Type de donnees
                </label>
                <select
                  value={importType}
                  onChange={(e) => setImportType(e.target.value as typeof importType)}
                  className="w-full max-w-xs h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                >
                  <option value="contacts">Contacts</option>
                  <option value="companies">Entreprises</option>
                  <option value="deals">Deals</option>
                </select>
              </div>

              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-[10px] p-8 text-center transition-colors ${
                  isDragging
                    ? 'border-[#7C3AED] bg-[#7C3AED]/5'
                    : uploadedFile
                      ? 'border-[#22c55e] bg-[#22c55e]/5'
                      : 'border-[#E2E4E6] dark:border-[#30363D]'
                }`}
              >
                {uploadedFile ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[#22c55e]/10 flex items-center justify-center">
                      <FileSpreadsheet className="w-6 h-6 text-[#22c55e]" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{uploadedFile.name}</p>
                      <p className="text-xs text-[#9BA0A6]">{(uploadedFile.size / 1024).toFixed(1)} Ko</p>
                    </div>
                    <button
                      onClick={() => setUploadedFile(null)}
                      className="text-sm text-red-500 hover:underline"
                    >
                      Supprimer
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="w-12 h-12 mx-auto text-[#9BA0A6] mb-4" />
                    <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
                      Glissez-deposez votre fichier ici
                    </p>
                    <p className="text-xs text-[#9BA0A6] mb-4">ou</p>
                    <>
                      <input
                        type="file"
                        id="file-upload"
                        accept=".csv,.xlsx,.xls"
                        onChange={handleFileSelect}
                        className="sr-only"
                        tabIndex={-1}
                        aria-hidden="true"
                      />
                      <button
                        type="button"
                        onClick={() => document.getElementById('file-upload')?.click()}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#7C3AED] text-white text-sm font-medium rounded-[10px] hover:bg-[#6D28D9] transition-colors focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:ring-offset-2"
                      >
                        <Upload className="w-4 h-4" aria-hidden="true" />
                        Parcourir
                      </button>
                    </>
                    <p className="text-xs text-[#9BA0A6] mt-4">Formats acceptes: CSV, Excel (.xlsx, .xls)</p>
                  </>
                )}
              </div>

              <div className="flex justify-end">
                <SaveButton onClick={() => setCurrentStep('mapping')} disabled={!uploadedFile}>
                  Continuer
                </SaveButton>
              </div>
            </div>
          )}

          {/* Step 2: Mapping */}
          {currentStep === 'mapping' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Apercu des donnees
                </h3>
                <p className="text-sm text-[#9BA0A6] mb-4">5 premieres lignes de votre fichier</p>
                <div className="overflow-x-auto border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px]">
                  <table className="w-full text-sm">
                    <thead className="bg-[#F5F6F8] dark:bg-[#21262D]">
                      <tr>
                        {Object.keys(mockPreviewData[0]).map((col) => (
                          <th key={col} className="px-4 py-2 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {mockPreviewData.map((row, i) => (
                        <tr key={i} className="border-t border-[#E2E4E6] dark:border-[#30363D]">
                          {Object.values(row).map((val, j) => (
                            <td key={j} className="px-4 py-2 text-[#4E525A] dark:text-[#8B949E]">{val}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
                  Mapping des colonnes
                </h3>
                <div className="space-y-3">
                  {mappings.map((mapping, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-1/3">
                        <span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{mapping.sourceColumn}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#9BA0A6]" />
                      <select
                        value={mapping.targetProperty}
                        onChange={(e) => handleMappingChange(index, e.target.value)}
                        className="flex-1 h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                      >
                        <option value="">-- Selectionner --</option>
                        {AVAILABLE_PROPERTIES[importType].map((prop) => (
                          <option key={prop} value={prop}>{prop}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setCurrentStep('upload')}
                  className="px-4 py-2 text-sm font-medium text-[#4E525A] hover:text-[#0D0F14] dark:text-[#8B949E] dark:hover:text-[#E6EDF3]"
                >
                  Retour
                </button>
                <SaveButton onClick={() => setCurrentStep('validation')}>
                  Continuer
                </SaveButton>
              </div>
            </div>
          )}

          {/* Step 3: Validation */}
          {currentStep === 'validation' && (
            <div className="space-y-6">
              <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-[10px] border border-green-200 dark:border-green-800">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-green-800 dark:text-green-300">Validation reussie</p>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                      {mockPreviewData.length} enregistrements prets a importer
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
                  Options d import
                </h3>
                <div className="space-y-3">
                  <label className="flex items-start gap-3 p-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] cursor-pointer hover:bg-[#F5F6F8] dark:hover:bg-[#21262D]">
                    <input
                      type="radio"
                      name="importOption"
                      value="skip"
                      checked={importOption === 'skip'}
                      onChange={() => setImportOption('skip')}
                      className="mt-0.5"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Ignorer les doublons</p>
                      <p className="text-xs text-[#9BA0A6]">Les enregistrements existants ne seront pas modifies</p>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 p-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] cursor-pointer hover:bg-[#F5F6F8] dark:hover:bg-[#21262D]">
                    <input
                      type="radio"
                      name="importOption"
                      value="update"
                      checked={importOption === 'update'}
                      onChange={() => setImportOption('update')}
                      className="mt-0.5"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Mettre a jour les existants</p>
                      <p className="text-xs text-[#9BA0A6]">Les enregistrements existants seront mis a jour avec les nouvelles valeurs</p>
                    </div>
                  </label>
                  <label className="flex items-start gap-3 p-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] cursor-pointer hover:bg-[#F5F6F8] dark:hover:bg-[#21262D]">
                    <input
                      type="radio"
                      name="importOption"
                      value="create"
                      checked={importOption === 'create'}
                      onChange={() => setImportOption('create')}
                      className="mt-0.5"
                    />
                    <div>
                      <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Creer uniquement les nouveaux</p>
                      <p className="text-xs text-[#9BA0A6]">Seuls les nouveaux enregistrements seront crees</p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setCurrentStep('mapping')}
                  className="px-4 py-2 text-sm font-medium text-[#4E525A] hover:text-[#0D0F14] dark:text-[#8B949E] dark:hover:text-[#E6EDF3]"
                >
                  Retour
                </button>
                <SaveButton onClick={() => setCurrentStep('import')}>
                  Lancer l import
                </SaveButton>
              </div>
            </div>
          )}

          {/* Step 4: Import */}
          {currentStep === 'import' && (
            <div className="space-y-6">
              <div className="text-center py-8">
                {isImporting ? (
                  <>
                    <div
                      className="w-16 h-16 mx-auto mb-4 rounded-full border-4 border-[#7C3AED] border-t-transparent animate-spin"
                      role="status"
                      aria-label="Import en cours"
                    />
                    <p className="text-lg font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Import en cours...</p>
                    <p className="text-sm text-[#9BA0A6] mt-1">Veuillez patienter</p>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Check className="w-8 h-8 text-green-600" aria-hidden="true" />
                    </div>
                    <p className="text-lg font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Pret a importer</p>
                    <p className="text-sm text-[#9BA0A6] mt-1">{mockPreviewData.length} enregistrements seront importes</p>
                    <div className="mt-6">
                      <SaveButton onClick={handleStartImport}>
                        Demarrer l import
                      </SaveButton>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Import History */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
            Historique des imports
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#F5F6F8] dark:bg-[#21262D]">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Date</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Fichier</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Type</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Enregistrements</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Statut</th>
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
                    <td className="px-4 py-3 text-[#0D0F14] dark:text-[#E6EDF3] font-medium">{item.filename}</td>
                    <td className="px-4 py-3 text-[#4E525A] dark:text-[#8B949E] capitalize">{item.type}</td>
                    <td className="px-4 py-3 text-[#4E525A] dark:text-[#8B949E]">
                      {item.records}
                      {item.errors && <span className="text-amber-500 ml-1">({item.errors} erreurs)</span>}
                    </td>
                    <td className="px-4 py-3">{getStatusBadge(item.status)}</td>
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
