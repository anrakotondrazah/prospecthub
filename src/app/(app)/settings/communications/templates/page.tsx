'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import {
  Mail,
  MessageSquare,
  Plus,
  Search,
  MoreVertical,
  Copy,
  Trash2,
  Edit3,
  Eye,
  X,
} from 'lucide-react'

type TemplateType = 'email' | 'sms' | 'whatsapp'
type Category = 'Prospection' | 'Suivi' | 'Relance' | 'Notification' | 'Custom'

interface Template {
  id: string
  name: string
  type: TemplateType
  category: Category
  updatedAt: string
  preview?: string
}

const mockTemplates: Template[] = [
  {
    id: '1',
    name: 'Bienvenue',
    type: 'email',
    category: 'Prospection',
    updatedAt: '2026-11-28',
    preview: 'Bonjour {{prenom}}, bienvenue chez ProspectHub! Nous sommes ravis de vous accueillir...',
  },
  {
    id: '2',
    name: 'Relance 7 jours',
    type: 'email',
    category: 'Relance',
    updatedAt: '2026-11-25',
    preview: 'Bonjour {{prenom}}, cela fait une semaine que nous avons echange. Avez-vous eu le temps de...',
  },
  {
    id: '3',
    name: 'Confirmation RDV',
    type: 'sms',
    category: 'Notification',
    updatedAt: '2026-11-20',
    preview: 'RDV confirme le {{date}} a {{heure}}. A bientot!',
  },
  {
    id: '4',
    name: 'Suivi devis',
    type: 'email',
    category: 'Suivi',
    updatedAt: '2026-11-18',
    preview: 'Bonjour {{prenom}}, suite a notre echange concernant le devis N {{numero_devis}}...',
  },
  {
    id: '5',
    name: 'Rappel RDV',
    type: 'sms',
    category: 'Notification',
    updatedAt: '2026-11-15',
    preview: 'Rappel: RDV demain {{date}} a {{heure}}. Confirmez votre presence.',
  },
]

const categories: Category[] = ['Prospection', 'Suivi', 'Relance', 'Notification', 'Custom']

export default function TemplatesPage() {
  const [activeTab, setActiveTab] = useState<TemplateType>('email')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all')
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null)

  const filteredTemplates = mockTemplates.filter((template) => {
    const matchesType = template.type === activeTab
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    return matchesType && matchesSearch && matchesCategory
  })

  const getTypeIcon = (type: TemplateType) => {
    switch (type) {
      case 'email':
        return <Mail className="w-4 h-4" />
      case 'sms':
        return <MessageSquare className="w-4 h-4" />
      case 'whatsapp':
        return <MessageSquare className="w-4 h-4" />
    }
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div>
      <SettingsHeader
        title="Templates"
        description="Gerez vos modeles d'emails, SMS et messages WhatsApp"
        breadcrumbs={[{ label: 'Communications', href: '/settings/communications' }]}
      />

      <div className="space-y-6">
        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-[#E2E4E6] dark:border-[#30363D]">
          <button
            onClick={() => setActiveTab('email')}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'email'
                ? 'border-[#0066FF] text-[#0066FF] dark:border-[#58A6FF] dark:text-[#58A6FF]'
                : 'border-transparent text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
            }`}
          >
            <Mail className="w-4 h-4" />
            Email
          </button>
          <button
            onClick={() => setActiveTab('sms')}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'sms'
                ? 'border-[#0066FF] text-[#0066FF] dark:border-[#58A6FF] dark:text-[#58A6FF]'
                : 'border-transparent text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            SMS
          </button>
          <button
            onClick={() => setActiveTab('whatsapp')}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'whatsapp'
                ? 'border-[#0066FF] text-[#0066FF] dark:border-[#58A6FF] dark:text-[#58A6FF]'
                : 'border-transparent text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3]'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            WhatsApp
            <span className="bg-[#F5F6F8] text-[#9BA0A6] dark:bg-[#0D1117] dark:text-[#8B949E] px-2 py-0.5 rounded text-xs">
              Bientot
            </span>
          </button>
        </div>

        {/* Filters & Actions */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4E525A] dark:text-[#8B949E]" />
              <input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 h-10 pl-10 pr-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
              />
            </div>

            {/* Category filter */}
            <label htmlFor="category-filter" className="sr-only">Filtrer par categorie</label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as Category | 'all')}
              className="h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
            >
              <option value="all">Toutes les categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Create button */}
          <button
            disabled
            title="Fonctionnalite a venir"
            className="inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-white bg-[#0066FF] rounded-[10px] opacity-50 cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
            Creer template
          </button>
        </div>

        {/* Templates Grid */}
        {activeTab === 'whatsapp' ? (
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#F5F6F8] dark:bg-[#0D1117] flex items-center justify-center">
              <MessageSquare className="w-8 h-8 text-[#4E525A] dark:text-[#8B949E]" />
            </div>
            <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
              WhatsApp Business API
            </h3>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] max-w-md mx-auto">
              L&apos;integration WhatsApp sera bientot disponible. Vous pourrez creer et gerer vos templates de messages approuves par Meta.
            </p>
          </div>
        ) : filteredTemplates.length === 0 ? (
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-12 text-center">
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
              Aucun template trouve
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6 hover:border-[#0066FF]/30 dark:hover:border-[#58A6FF]/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-[10px] bg-[#0066FF]/10 dark:bg-[#58A6FF]/10 flex items-center justify-center text-[#0066FF] dark:text-[#58A6FF]">
                      {getTypeIcon(template.type)}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                        {template.name}
                      </h3>
                      <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                        {template.category}
                      </span>
                    </div>
                  </div>

                  {/* Actions menu */}
                  <div className="relative">
                    <button
                      onClick={() => setOpenMenuId(openMenuId === template.id ? null : template.id)}
                      className="p-1.5 rounded-[10px] hover:bg-[#F5F6F8] dark:hover:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E]"
                      aria-label={`Actions pour ${template.name}`}
                    >
                      <MoreVertical className="w-4 h-4" aria-hidden="true" />
                    </button>

                    {openMenuId === template.id && (
                      <div className="absolute right-0 top-full mt-1 w-40 bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] shadow-lg z-10">
                        <button
                          onClick={() => {
                            setPreviewTemplate(template)
                            setOpenMenuId(null)
                          }}
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-[#F5F6F8] dark:hover:bg-[#0D1117]"
                        >
                          <Eye className="w-4 h-4" />
                          Apercu
                        </button>
                        <button
                          disabled
                          title="Fonctionnalite a venir"
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-[#9BA0A6] dark:text-[#4E525A] cursor-not-allowed"
                        >
                          <Edit3 className="w-4 h-4" />
                          Modifier
                        </button>
                        <button
                          disabled
                          title="Fonctionnalite a venir"
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-[#9BA0A6] dark:text-[#4E525A] cursor-not-allowed"
                        >
                          <Copy className="w-4 h-4" />
                          Dupliquer
                        </button>
                        <button
                          disabled
                          title="Fonctionnalite a venir"
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm text-[#9BA0A6] dark:text-[#4E525A] cursor-not-allowed"
                        >
                          <Trash2 className="w-4 h-4" />
                          Supprimer
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Preview */}
                <div className="bg-[#F5F6F8] dark:bg-[#0D1117] rounded-[10px] p-4 text-sm text-[#4E525A] dark:text-[#8B949E] line-clamp-3 mb-3">
                  {template.preview || 'Aucun apercu disponible'}
                </div>

                <p className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                  Modifie le {formatDate(template.updatedAt)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewTemplate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="template-preview-title"
        >
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] w-full max-w-lg max-h-[80vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
              <h3 id="template-preview-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Apercu: {previewTemplate.name}
              </h3>
              <button
                onClick={() => setPreviewTemplate(null)}
                className="p-2 rounded-[10px] hover:bg-[#F5F6F8] dark:hover:bg-[#0D1117]"
                aria-label="Fermer"
              >
                <X className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6">
              <div className="bg-[#F5F6F8] dark:bg-[#0D1117] rounded-[10px] p-4 text-sm text-[#0D0F14] dark:text-[#E6EDF3] whitespace-pre-wrap">
                {previewTemplate.preview || 'Aucun contenu disponible'}
              </div>
              <div className="mt-4 flex items-center gap-4 text-xs text-[#4E525A] dark:text-[#8B949E]">
                <span>Type: {previewTemplate.type.toUpperCase()}</span>
                <span>Categorie: {previewTemplate.category}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
