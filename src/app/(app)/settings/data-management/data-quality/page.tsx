'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
// SaveButton available if needed
import {
  Sparkles,
  Users,
  Building2,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  Merge,
  Clock,
  Mail,
  Phone,
  MapPin
} from 'lucide-react'

interface DuplicateGroup {
  id: string
  type: 'contacts' | 'companies'
  count: number
  sample: string[]
  confidence: number
}

interface EmptyField {
  field: string
  object: string
  emptyCount: number
  totalCount: number
  percentage: number
}

interface InvalidFormat {
  field: string
  type: 'email' | 'phone' | 'url'
  invalidCount: number
  sample: string[]
}

interface CleanupHistory {
  id: string
  date: string
  type: string
  fixed: number
  details: string
}

const mockDuplicates: DuplicateGroup[] = [
  { id: '1', type: 'contacts', count: 12, sample: ['Jean Dupont', 'J. Dupont', 'Jean DUPONT'], confidence: 95 },
  { id: '2', type: 'contacts', count: 8, sample: ['marie.martin@email.fr', 'marie.martin@company.com'], confidence: 87 },
  { id: '3', type: 'companies', count: 5, sample: ['Acme Corp', 'ACME Corporation', 'Acme'], confidence: 92 },
]

const mockEmptyFields: EmptyField[] = [
  { field: 'Telephone', object: 'Contacts', emptyCount: 145, totalCount: 523, percentage: 72.3 },
  { field: 'Secteur', object: 'Entreprises', emptyCount: 67, totalCount: 189, percentage: 64.6 },
  { field: 'Poste', object: 'Contacts', emptyCount: 89, totalCount: 523, percentage: 83.0 },
  { field: 'Site web', object: 'Entreprises', emptyCount: 98, totalCount: 189, percentage: 48.1 },
  { field: 'Adresse', object: 'Contacts', emptyCount: 234, totalCount: 523, percentage: 55.3 },
]

const mockInvalidFormats: InvalidFormat[] = [
  { field: 'Email', type: 'email', invalidCount: 23, sample: ['jean.dupont@', 'invalid-email', 'test@.com'] },
  { field: 'Telephone', type: 'phone', invalidCount: 45, sample: ['0612345', 'abc123', '33 6 12'] },
]

const mockCleanupHistory: CleanupHistory[] = [
  { id: '1', date: '2026-11-28 15:30', type: 'Doublons fusionnes', fixed: 8, details: '8 contacts fusionnes' },
  { id: '2', date: '2026-11-25 10:00', type: 'Formats corriges', fixed: 34, details: '34 numeros de telephone normalises' },
  { id: '3', date: '2026-11-20 14:15', type: 'Doublons fusionnes', fixed: 3, details: '3 entreprises fusionnees' },
]

export default function DataQualityPage() {
  const [isScanning, setIsScanning] = useState(false)
  const [isCleaning, setIsCleaning] = useState(false)
  const [qualityScore] = useState(78)

  const handleScan = async () => {
    setIsScanning(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsScanning(false)
  }

  const handleAutoClean = async () => {
    setIsCleaning(true)
    await new Promise(resolve => setTimeout(resolve, 2500))
    setIsCleaning(false)
  }

  const handleMergeDuplicates = (groupId: string) => {
    console.log('Merge duplicates:', groupId)
  }

  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'text-green-500'
    if (score >= 60) return 'text-amber-500'
    return 'text-red-500'
  }

  const getProgressBarColor = (percentage: number): string => {
    if (percentage >= 80) return 'bg-green-500'
    if (percentage >= 60) return 'bg-amber-500'
    return 'bg-red-500'
  }

  return (
    <>
      <SettingsHeader
        title="Qualite des donnees"
        description="Analysez et ameliorez la qualite de vos donnees CRM"
        breadcrumbs={[{ label: 'Gestion des donnees', href: '/settings/data-management/data-quality' }]}
      />

      <div className="space-y-6">
        {/* Quality Score */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#7C3AED]/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#7C3AED]" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Score de qualite global
                </h2>
                <p className="text-sm text-[#9BA0A6]">Base sur completude, doublons et formats</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleScan}
                disabled={isScanning}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-[10px] text-sm font-medium transition-colors border ${
                  isScanning
                    ? 'border-[#E2E4E6] dark:border-[#30363D] text-[#9BA0A6] cursor-not-allowed'
                    : 'border-[#E2E4E6] dark:border-[#30363D] text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-[#F5F6F8] dark:hover:bg-[#21262D]'
                }`}
              >
                {isScanning ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span role="status">Analyse...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" aria-hidden="true" />
                    Lancer un scan
                  </>
                )}
              </button>
              <button
                onClick={handleAutoClean}
                disabled={isCleaning}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-[10px] text-sm font-medium transition-colors ${
                  isCleaning
                    ? 'bg-[#E2E4E6] dark:bg-[#21262D] text-[#9BA0A6] cursor-not-allowed'
                    : 'bg-[#7C3AED] text-white hover:bg-[#6D28D9]'
                }`}
              >
                {isCleaning ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-pulse" />
                    Nettoyage...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Nettoyer automatiquement
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Score Display */}
          <div className="flex items-center gap-8">
            {/* Circular Progress */}
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="12"
                  className="text-[#E2E4E6] dark:text-[#30363D]"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  fill="none"
                  stroke="url(#scoreGradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={`${(qualityScore / 100) * 352} 352`}
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" className={`${qualityScore >= 80 ? 'stop-green-500' : qualityScore >= 60 ? 'stop-amber-500' : 'stop-red-500'}`} stopColor={qualityScore >= 80 ? '#22c55e' : qualityScore >= 60 ? '#f59e0b' : '#ef4444'} />
                    <stop offset="100%" className={`${qualityScore >= 80 ? 'stop-green-400' : qualityScore >= 60 ? 'stop-amber-400' : 'stop-red-400'}`} stopColor={qualityScore >= 80 ? '#4ade80' : qualityScore >= 60 ? '#fbbf24' : '#f87171'} />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-3xl font-bold ${getScoreColor(qualityScore)}`}>
                  {qualityScore}%
                </span>
              </div>
            </div>

            {/* Score Breakdown */}
            <div className="flex-1 space-y-3">
              <div>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-[#4E525A] dark:text-[#8B949E]">Completude</span>
                  <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">72%</span>
                </div>
                <div className="h-2 bg-[#E2E4E6] dark:bg-[#30363D] rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '72%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-[#4E525A] dark:text-[#8B949E]">Sans doublons</span>
                  <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">85%</span>
                </div>
                <div className="h-2 bg-[#E2E4E6] dark:bg-[#30363D] rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-[#4E525A] dark:text-[#8B949E]">Formats valides</span>
                  <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">91%</span>
                </div>
                <div className="h-2 bg-[#E2E4E6] dark:bg-[#30363D] rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: '91%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Duplicates Section */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Doublons detectes
              </h2>
            </div>
            <span className="text-sm text-[#9BA0A6]">
              {mockDuplicates.reduce((acc, d) => acc + d.count, 0)} enregistrements concernes
            </span>
          </div>

          <div className="space-y-3">
            {mockDuplicates.map((group) => (
              <div
                key={group.id}
                className="flex items-center justify-between p-4 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px]"
              >
                <div className="flex items-center gap-4">
                  {group.type === 'contacts' ? (
                    <Users className="w-8 h-8 text-[#9BA0A6]" />
                  ) : (
                    <Building2 className="w-8 h-8 text-[#9BA0A6]" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                      {group.count} {group.type === 'contacts' ? 'contacts' : 'entreprises'} similaires
                    </p>
                    <p className="text-xs text-[#9BA0A6]">
                      {group.sample.join(' / ')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    group.confidence >= 90 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                  }`}>
                    {group.confidence}% confiance
                  </span>
                  <button
                    onClick={() => handleMergeDuplicates(group.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] text-sm font-medium bg-[#7C3AED] text-white hover:bg-[#6D28D9] transition-colors"
                  >
                    <Merge className="w-4 h-4" />
                    Fusionner
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Empty Fields Section */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Champs vides
            </h2>
          </div>

          <div className="space-y-4">
            {mockEmptyFields.map((field, index) => (
              <div key={index}>
                <div className="flex items-center justify-between text-sm mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{field.field}</span>
                    <span className="text-xs text-[#9BA0A6]">({field.object})</span>
                  </div>
                  <span className={`font-medium ${getScoreColor(field.percentage)}`}>
                    {field.percentage.toFixed(1)}% rempli
                  </span>
                </div>
                <div className="h-2 bg-[#E2E4E6] dark:bg-[#30363D] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${getProgressBarColor(field.percentage)}`}
                    style={{ width: `${field.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-[#9BA0A6] mt-1">
                  {field.emptyCount} sur {field.totalCount} vides
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Invalid Formats Section */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Formats invalides
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockInvalidFormats.map((item, index) => (
              <div
                key={index}
                className="p-4 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px]"
              >
                <div className="flex items-center gap-3 mb-3">
                  {item.type === 'email' ? (
                    <Mail className="w-5 h-5 text-red-500" />
                  ) : item.type === 'phone' ? (
                    <Phone className="w-5 h-5 text-red-500" />
                  ) : (
                    <MapPin className="w-5 h-5 text-red-500" />
                  )}
                  <div>
                    <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{item.field}</p>
                    <p className="text-xs text-red-500">{item.invalidCount} invalides</p>
                  </div>
                </div>
                <div className="space-y-1">
                  {item.sample.map((s, i) => (
                    <code key={i} className="block text-xs bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-2 py-1 rounded">
                      {s}
                    </code>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cleanup History */}
        <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-5 h-5 text-[#9BA0A6]" />
            <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              Historique des nettoyages
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#F5F6F8] dark:bg-[#21262D]">
                <tr>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Date</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Type</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Corrections</th>
                  <th className="px-4 py-3 text-left font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Details</th>
                </tr>
              </thead>
              <tbody>
                {mockCleanupHistory.map((item) => (
                  <tr key={item.id} className="border-t border-[#E2E4E6] dark:border-[#30363D]">
                    <td className="px-4 py-3 text-[#4E525A] dark:text-[#8B949E]">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {item.date}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#0D0F14] dark:text-[#E6EDF3] font-medium">{item.type}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 text-green-600 dark:text-green-400">
                        <CheckCircle2 className="w-4 h-4" />
                        {item.fixed}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#4E525A] dark:text-[#8B949E]">{item.details}</td>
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
