'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface MeetingType {
  id: string
  name: string
  slug: string
  description: string | null
  duration: number
  color: string
  location_type: string
  location_details: string | null
  buffer_before: number
  buffer_after: number
  min_notice: number
  max_days_ahead: number
  requires_confirmation: boolean
  is_active: boolean
  created_at: string
}

interface MeetingTypeDetailClientProps {
  meetingType: MeetingType
  organizationId: number
  userId: string
}

export function MeetingTypeDetailClient({
  meetingType,
  organizationId,
  userId,
}: MeetingTypeDetailClientProps) {
  const router = useRouter()
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Form state
  const [name, setName] = useState(meetingType.name)
  const [description, setDescription] = useState(meetingType.description || '')
  const [duration, setDuration] = useState(meetingType.duration)
  const [color, setColor] = useState(meetingType.color)
  const [locationType, setLocationType] = useState(meetingType.location_type)
  const [locationDetails, setLocationDetails] = useState(meetingType.location_details || '')
  const [isActive, setIsActive] = useState(meetingType.is_active)

  const handleSave = async () => {
    if (!name.trim()) {
      setError('Le nom est obligatoire')
      return
    }

    if (duration < 5 || duration > 480) {
      setError('La durée doit être entre 5 et 480 minutes')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/meeting-types/${meetingType.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim() || null,
          duration,
          color,
          location_type: locationType,
          location_details: locationDetails.trim() || null,
          is_active: isActive,
        }),
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.message || 'Erreur lors de la mise à jour')
      }

      setIsEditing(false)
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la mise à jour')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    setName(meetingType.name)
    setDescription(meetingType.description || '')
    setDuration(meetingType.duration)
    setColor(meetingType.color)
    setLocationType(meetingType.location_type)
    setLocationDetails(meetingType.location_details || '')
    setIsActive(meetingType.is_active)
    setIsEditing(false)
    setError(null)
  }

  const handleDelete = async () => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce type de meeting ?')) {
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/meeting-types/${meetingType.id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.message || 'Erreur lors de la suppression')
      }

      router.push('/meetings')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la suppression')
      setIsLoading(false)
    }
  }

  if (!isEditing) {
    return (
      <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            Actions
          </h2>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-[#FDE8E5] rounded-[14px] text-sm text-[#B42318]">
            {error}
          </div>
        )}

        <div className="flex gap-2">
          <button
            onClick={() => setIsEditing(true)}
            className="flex-1 px-4 py-2.5 bg-[#7C3AED] text-white rounded-[10px] text-sm font-medium hover:bg-[#6D28D9] transition-colors"
          >
            Modifier
          </button>
          <button
            onClick={handleDelete}
            disabled={isLoading}
            className="px-4 py-2.5 bg-black/[0.03] dark:bg-white/[0.03] border border-[#B42318]/20 text-[#B42318] rounded-[10px] text-sm font-medium hover:bg-[#FDE8E5] transition-colors disabled:opacity-50"
          >
            Supprimer
          </button>
        </div>
      </div>
    )
  }

  // Edit form
  return (
    <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 shadow-sm">
      <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-6">
        Modifier le type de meeting
      </h2>

      {error && (
        <div className="mb-4 p-3 bg-[#FDE8E5] rounded-[14px] text-sm text-[#B42318]">
          {error}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSave()
        }}
        className="space-y-4"
      >
        {/* Name */}
        <div>
          <label htmlFor="meeting-name" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
            Nom *
          </label>
          <input
            id="meeting-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2.5 bg-[#F5F7F9] dark:bg-white/[0.05] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
            placeholder="Nom du type de meeting"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="meeting-description" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
            Description
          </label>
          <textarea
            id="meeting-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-3 py-2.5 bg-[#F5F7F9] dark:bg-white/[0.05] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED] resize-none"
            placeholder="Description du type de meeting..."
          />
        </div>

        {/* Duration */}
        <div>
          <label htmlFor="meeting-duration" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
            Durée (minutes) *
          </label>
          <input
            id="meeting-duration"
            type="number"
            value={duration}
            onChange={(e) => setDuration(parseInt(e.target.value, 10))}
            min={5}
            max={480}
            step={5}
            className="w-full px-3 py-2.5 bg-[#F5F7F9] dark:bg-white/[0.05] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
            required
          />
        </div>

        {/* Color */}
        <div>
          <label htmlFor="meeting-color" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
            Couleur
          </label>
          <input
            id="meeting-color"
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-20 h-10 rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] cursor-pointer"
          />
        </div>

        {/* Location Type */}
        <div>
          <label htmlFor="meeting-location-type" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
            Type de lieu
          </label>
          <select
            id="meeting-location-type"
            value={locationType}
            onChange={(e) => setLocationType(e.target.value)}
            className="w-full px-3 py-2.5 bg-[#F5F7F9] dark:bg-white/[0.05] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
          >
            <option value="video">Visioconférence</option>
            <option value="phone">Téléphone</option>
            <option value="in_person">En personne</option>
            <option value="custom">Autre</option>
          </select>
        </div>

        {/* Location Details */}
        <div>
          <label htmlFor="meeting-location-details" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
            Détails du lieu
          </label>
          <input
            id="meeting-location-details"
            type="text"
            value={locationDetails}
            onChange={(e) => setLocationDetails(e.target.value)}
            className="w-full px-3 py-2.5 bg-[#F5F7F9] dark:bg-white/[0.05] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
            placeholder="Lien Zoom, adresse, etc."
          />
        </div>

        {/* Is Active */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isActive"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="w-4 h-4 rounded border-[#E2E4E6] dark:border-[#30363D] text-[#7C3AED] focus:ring-[#7C3AED]/20"
          />
          <label htmlFor="isActive" className="text-sm text-[#4E525A] dark:text-[#8B949E] cursor-pointer">
            Actif (visible pour les réservations)
          </label>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 px-4 py-2.5 bg-[#7C3AED] text-white rounded-[10px] text-sm font-medium hover:bg-[#6D28D9] transition-colors disabled:opacity-50"
          >
            {isLoading ? 'Enregistrement...' : 'Enregistrer'}
          </button>
          <button
            type="button"
            onClick={handleCancel}
            disabled={isLoading}
            className="px-4 py-2.5 bg-black/[0.03] dark:bg-white/[0.03] border border-[#E2E4E6] dark:border-[#30363D] text-[#0D0F14] dark:text-[#E6EDF3] rounded-[10px] text-sm font-medium hover:bg-black/[0.06] dark:hover:bg-white/[0.06] transition-colors disabled:opacity-50"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  )
}
