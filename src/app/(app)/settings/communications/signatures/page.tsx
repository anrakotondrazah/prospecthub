'use client'

// TODO: Scoper STORAGE_KEY par userId pour isolation multi-comptes

import { useState, useRef, useEffect } from 'react'

const STORAGE_KEY = 'prospecthub_signatures'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton } from '@/components/ui/buttons'
import {
  PenTool,
  Plus,
  User,
  Image as ImageIcon,
  Trash2,
  Star,
  Upload,
  X,
} from 'lucide-react'

interface Signature {
  id: string
  name: string
  content: string
  assignedTo: string
  isDefault: boolean
  logoUrl?: string
}

const mockSignatures: Signature[] = [
  {
    id: '1',
    name: 'Signature principale',
    content: '{{nom}}\n{{fonction}}\nProspectHub\nTel: {{tel}}\nEmail: {{email}}',
    assignedTo: 'Jean Dupont',
    isDefault: true,
    logoUrl: undefined,
  },
  {
    id: '2',
    name: 'Signature minimaliste',
    content: '{{nom}} - {{fonction}}\n{{tel}}',
    assignedTo: 'Marie Martin',
    isDefault: false,
    logoUrl: undefined,
  },
]

const availableVariables = [
  { key: '{{nom}}', label: 'Nom complet' },
  { key: '{{prenom}}', label: 'Prenom' },
  { key: '{{fonction}}', label: 'Fonction' },
  { key: '{{tel}}', label: 'Telephone' },
  { key: '{{email}}', label: 'Email' },
  { key: '{{entreprise}}', label: 'Entreprise' },
]

export default function SignaturesPage() {
  // Signatures state - use mockSignatures for SSR, load from localStorage after mount
  const [signatures, setSignatures] = useState<Signature[]>(mockSignatures)

  // Load signatures from localStorage after mount (SSR hydration safe)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const data = JSON.parse(saved)
        if (Array.isArray(data) && data.length > 0) {
          setSignatures(data)
        }
      }
    } catch (err) {
      console.error('Failed to load signatures from localStorage:', err)
    }
  }, [])

  const [editingSignature, setEditingSignature] = useState<Signature | null>(null)
  const [showEditor, setShowEditor] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [newSignature, setNewSignature] = useState<Signature>({
    id: '',
    name: '',
    content: '',
    assignedTo: '',
    isDefault: false,
    logoUrl: undefined,
  })

  const handleCreateNew = () => {
    setEditingSignature(null)
    setNewSignature({
      id: Date.now().toString(),
      name: '',
      content: '',
      assignedTo: '',
      isDefault: false,
      logoUrl: undefined,
    })
    setShowEditor(true)
  }

  const handleEdit = (signature: Signature) => {
    setEditingSignature(signature)
    setNewSignature({ ...signature })
    setShowEditor(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveMessage(null)
    try {
      let updatedSignatures: Signature[]
      if (editingSignature) {
        updatedSignatures = signatures.map((s) => (s.id === editingSignature.id ? newSignature : s))
      } else {
        updatedSignatures = [...signatures, newSignature]
      }
      setSignatures(updatedSignatures)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSignatures))
      setSaveMessage({ type: 'success', text: 'Preferences enregistrees (non appliquees au moteur)' })
      setShowEditor(false)
    } catch (err) {
      console.error('Failed to save settings:', err)
      setSaveMessage({ type: 'error', text: 'Erreur de sauvegarde' })
    } finally {
      setIsSaving(false)
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  const handleDelete = (id: string) => {
    try {
      const updatedSignatures = signatures.filter((s) => s.id !== id)
      setSignatures(updatedSignatures)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSignatures))
    } catch (err) {
      console.error('Failed to delete signature:', err)
    }
  }

  const handleSetDefault = (id: string) => {
    try {
      const updatedSignatures = signatures.map((s) => ({
        ...s,
        isDefault: s.id === id,
      }))
      setSignatures(updatedSignatures)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSignatures))
    } catch (err) {
      console.error('Failed to set default signature:', err)
    }
  }

  const handleInsertVariable = (variable: string) => {
    setNewSignature((prev) => ({
      ...prev,
      content: prev.content + variable,
    }))
  }

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Convert to base64 for persistent storage (blob URLs are temporary)
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        setNewSignature((prev) => ({ ...prev, logoUrl: base64 }))
      }
      reader.readAsDataURL(file)
    }
  }

  const renderPreview = (content: string, logoUrl?: string) => {
    const previewContent = content
      .replaceAll('{{nom}}', 'Jean Dupont')
      .replaceAll('{{prenom}}', 'Jean')
      .replaceAll('{{fonction}}', 'Commercial')
      .replaceAll('{{tel}}', '+33 1 23 45 67 89')
      .replaceAll('{{email}}', 'jean.dupont@prospecthub.com')
      .replaceAll('{{entreprise}}', 'ProspectHub')

    return (
      <div className="bg-[#F5F6F8] dark:bg-[#0D1117] rounded-[10px] p-4 text-sm">
        {logoUrl && (
          <img
            src={logoUrl}
            alt="Logo signature"
            className="w-24 h-auto mb-3 object-contain"
          />
        )}
        <div className="whitespace-pre-wrap text-[#0D0F14] dark:text-[#E6EDF3]">
          {previewContent}
        </div>
      </div>
    )
  }

  return (
    <div>
      <SettingsHeader
        title="Signatures"
        description="Gerez vos signatures email pour personnaliser vos communications"
        breadcrumbs={[{ label: 'Communications', href: '/settings/communications' }]}
      />

      {/* Save message notification - visible in main page */}
      {saveMessage && (
        <div
          className={`mb-4 px-4 py-3 rounded-[10px] text-sm font-medium ${
            saveMessage.type === 'success'
              ? 'bg-[#147A3A]/10 text-[#147A3A] border border-[#147A3A]/20'
              : 'bg-[#B42318]/10 text-[#B42318] border border-[#B42318]/20'
          }`}
          role="status"
          aria-live="polite"
        >
          {saveMessage.text}
        </div>
      )}

      <div className="space-y-6">
        {/* Header with create button */}
        <div className="flex justify-end">
          <button
            onClick={handleCreateNew}
            className="inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-white bg-[#0066FF] rounded-[14px] hover:bg-[#0052CC] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Creer signature
          </button>
        </div>

        {/* Signatures Grid */}
        {signatures.length === 0 ? (
          <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-12 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#F5F6F8] dark:bg-[#0D1117] flex items-center justify-center">
              <PenTool className="w-8 h-8 text-[#4E525A] dark:text-[#8B949E]" />
            </div>
            <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
              Aucune signature
            </h3>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-4">
              Creez votre premiere signature email
            </p>
            <button
              onClick={handleCreateNew}
              className="inline-flex items-center gap-2 h-10 px-4 text-sm font-medium text-white bg-[#0066FF] rounded-[14px] hover:bg-[#0052CC] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Creer signature
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {signatures.map((signature) => (
              <div
                key={signature.id}
                className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                        {signature.name}
                      </h3>
                      {signature.isDefault && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#0066FF]/10 text-[#0066FF] dark:bg-[#58A6FF]/10 dark:text-[#58A6FF] text-xs font-medium">
                          <Star className="w-3 h-3" />
                          Par defaut
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-xs text-[#4E525A] dark:text-[#8B949E]">
                      <User className="w-3 h-3" />
                      {signature.assignedTo}
                    </div>
                  </div>
                </div>

                {/* Preview miniature */}
                <div className="mb-4">{renderPreview(signature.content, signature.logoUrl)}</div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEdit(signature)}
                    className="flex-1 h-9 px-3 text-sm font-medium text-[#0066FF] dark:text-[#58A6FF] border border-[#0066FF] dark:border-[#58A6FF] rounded-[10px] hover:bg-[#0066FF]/5 dark:hover:bg-[#58A6FF]/10 transition-colors"
                  >
                    Modifier
                  </button>
                  {!signature.isDefault && (
                    <>
                      <button
                        onClick={() => handleSetDefault(signature.id)}
                        className="h-9 px-3 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] hover:bg-[#F5F6F8] dark:hover:bg-[#0D1117] transition-colors"
                        title="Definir par defaut"
                      >
                        <Star className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(signature.id)}
                        className="h-9 px-3 text-sm font-medium text-red-600 border border-red-200 dark:border-red-800 rounded-[10px] hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Editor Modal */}
      {showEditor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="signature-modal-title"
        >
          <div className="bg-white dark:bg-[#161B22] rounded-[14px] w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
              <h3 id="signature-modal-title" className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                {editingSignature ? 'Modifier la signature' : 'Nouvelle signature'}
              </h3>
              <button
                onClick={() => setShowEditor(false)}
                className="p-2 rounded-[10px] hover:bg-[#F5F6F8] dark:hover:bg-[#0D1117]"
                aria-label="Fermer"
              >
                <X className="w-5 h-5 text-[#4E525A] dark:text-[#8B949E]" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Nom de la signature
                </label>
                <input
                  type="text"
                  value={newSignature.name}
                  onChange={(e) =>
                    setNewSignature((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                  placeholder="Ma signature"
                />
              </div>

              {/* Assigned user */}
              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Utilisateur assigne
                </label>
                <input
                  type="text"
                  value={newSignature.assignedTo}
                  onChange={(e) =>
                    setNewSignature((prev) => ({ ...prev, assignedTo: e.target.value }))
                  }
                  className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent"
                  placeholder="Nom de l'utilisateur"
                />
              </div>

              {/* Logo upload */}
              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Logo / Image
                </label>
                <div className="flex items-center gap-4">
                  {newSignature.logoUrl ? (
                    <div className="relative">
                      <img
                        src={newSignature.logoUrl}
                        alt="Logo"
                        className="w-20 h-20 object-contain rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D]"
                      />
                      <button
                        onClick={() =>
                          setNewSignature((prev) => ({ ...prev, logoUrl: undefined }))
                        }
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex items-center gap-2 px-4 py-2 border border-dashed border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#4E525A] dark:text-[#8B949E] hover:border-[#0066FF] dark:hover:border-[#58A6FF] transition-colors"
                    >
                      <Upload className="w-4 h-4" />
                      Uploader un logo
                    </button>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Content editor */}
              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Contenu de la signature
                </label>

                {/* Variables */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {availableVariables.map((v) => (
                    <button
                      key={v.key}
                      onClick={() => handleInsertVariable(v.key)}
                      className="px-2 py-1 text-xs font-mono bg-[#F5F6F8] dark:bg-[#0D1117] text-[#4E525A] dark:text-[#8B949E] rounded hover:bg-[#E2E4E6] dark:hover:bg-[#30363D] transition-colors"
                      title={v.label}
                    >
                      {v.key}
                    </button>
                  ))}
                </div>

                <textarea
                  value={newSignature.content}
                  onChange={(e) =>
                    setNewSignature((prev) => ({ ...prev, content: e.target.value }))
                  }
                  rows={6}
                  className="w-full px-3 py-2 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-white dark:bg-[#0D1117] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#0066FF] focus:border-transparent font-mono"
                  placeholder="{{nom}}&#10;{{fonction}}&#10;Tel: {{tel}}"
                />
              </div>

              {/* Default toggle */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isDefault"
                  checked={newSignature.isDefault}
                  onChange={(e) =>
                    setNewSignature((prev) => ({ ...prev, isDefault: e.target.checked }))
                  }
                  className="w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#0066FF] focus:ring-[#0066FF]"
                />
                <label
                  htmlFor="isDefault"
                  className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]"
                >
                  Definir comme signature par defaut
                </label>
              </div>

              {/* Preview */}
              <div>
                <label className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
                  Apercu
                </label>
                {renderPreview(newSignature.content, newSignature.logoUrl)}
              </div>
            </div>

            <div className="p-4 border-t border-[#E2E4E6] dark:border-[#30363D] flex justify-end gap-3">
              <button
                onClick={() => setShowEditor(false)}
                className="h-10 px-4 text-sm font-medium text-[#4E525A] dark:text-[#8B949E] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] hover:bg-[#F5F6F8] dark:hover:bg-[#0D1117] transition-colors"
              >
                Annuler
              </button>
              <SaveButton onClick={handleSave} disabled={isSaving || !newSignature.name}>
                {isSaving ? 'Enregistrement...' : 'Enregistrer'}
              </SaveButton>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
