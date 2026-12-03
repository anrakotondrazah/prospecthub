'use client'

import { useState, useEffect, useCallback } from 'react'

interface MeetingSlot {
  id: string
  day_of_week: number
  start_time: string
  end_time: string
  timezone: string
}

interface MeetingSlotsEditorProps {
  meetingTypeId: string
  initialSlots?: MeetingSlot[]
}

const DAY_LABELS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']

const TIMEZONES = [
  'Europe/Paris',
  'Europe/London',
  'Europe/Berlin',
  'Europe/Madrid',
  'Europe/Rome',
  'Europe/Brussels',
  'America/New_York',
  'America/Los_Angeles',
  'America/Chicago',
  'Asia/Tokyo',
  'Asia/Shanghai',
  'Australia/Sydney',
]

export function MeetingSlotsEditor({ meetingTypeId, initialSlots = [] }: MeetingSlotsEditorProps) {
  const [slots, setSlots] = useState<MeetingSlot[]>(initialSlots)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [deletingSlotId, setDeletingSlotId] = useState<string | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    day_of_week: 1,
    start_time: '09:00',
    end_time: '17:00',
    timezone: 'Europe/Paris',
  })
  const [formError, setFormError] = useState<string | null>(null)

  const fetchSlots = useCallback(async () => {
    try {
      const response = await fetch(`/api/meeting-types/${meetingTypeId}/slots`)
      const data = await response.json()
      if (data.success) {
        setSlots(data.slots)
      }
    } catch {
      // Silent fail on refresh - we have initial data
    }
  }, [meetingTypeId])

  useEffect(() => {
    // Refresh slots on mount if no initial slots
    if (initialSlots.length === 0) {
      fetchSlots()
    }
  }, [initialSlots.length, fetchSlots])

  const clearMessages = () => {
    setError(null)
    setSuccessMessage(null)
    setFormError(null)
  }

  const validateForm = (): boolean => {
    const { start_time, end_time } = formData
    if (end_time <= start_time) {
      setFormError("L'heure de fin doit etre apres l'heure de debut")
      return false
    }
    setFormError(null)
    return true
  }

  const handleAddSlot = async () => {
    clearMessages()
    if (!validateForm()) return

    setIsLoading(true)
    try {
      const response = await fetch(`/api/meeting-types/${meetingTypeId}/slots`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        setError(data.message || 'Erreur lors de la creation du creneau')
        return
      }

      setSlots((prev) => [...prev, data.slot].sort((a, b) => {
        if (a.day_of_week !== b.day_of_week) return a.day_of_week - b.day_of_week
        return a.start_time.localeCompare(b.start_time)
      }))
      setSuccessMessage('Creneau ajoute avec succes')
      setShowForm(false)
      setFormData({
        day_of_week: 1,
        start_time: '09:00',
        end_time: '17:00',
        timezone: 'Europe/Paris',
      })

      setTimeout(() => setSuccessMessage(null), 3000)
    } catch {
      setError('Erreur reseau lors de la creation du creneau')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteSlot = async (slotId: string) => {
    clearMessages()
    setDeletingSlotId(slotId)

    try {
      const response = await fetch(
        `/api/meeting-types/${meetingTypeId}/slots?slot_id=${slotId}`,
        { method: 'DELETE' }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        setError(data.message || 'Erreur lors de la suppression du creneau')
        return
      }

      setSlots((prev) => prev.filter((slot) => slot.id !== slotId))
      setSuccessMessage('Creneau supprime avec succes')
      setTimeout(() => setSuccessMessage(null), 3000)
    } catch {
      setError('Erreur reseau lors de la suppression du creneau')
    } finally {
      setDeletingSlotId(null)
    }
  }

  // Group slots by day
  const slotsByDay = slots.reduce<Record<number, MeetingSlot[]>>((acc, slot) => {
    if (!acc[slot.day_of_week]) acc[slot.day_of_week] = []
    acc[slot.day_of_week].push(slot)
    return acc
  }, {})

  return (
    <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] shadow-sm">
      {/* Header */}
      <div className="p-6 border-b border-[#E2E4E6] dark:border-[#30363D] flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
          Disponibilites
        </h2>
        <button
          onClick={() => {
            clearMessages()
            setShowForm(!showForm)
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-[10px] bg-[#7C3AED] text-white hover:bg-[#6D28D9] transition-all duration-200 active:scale-95 disabled:opacity-50"
          disabled={isLoading}
        >
          {showForm ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
              Annuler
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Ajouter
            </>
          )}
        </button>
      </div>

      {/* Messages */}
      {error && (
        <div className="mx-6 mt-4 p-3 bg-[#FEE2E2] dark:bg-[#B42318]/20 border border-[#FECACA] dark:border-[#B42318]/30 rounded-[10px]">
          <p className="text-xs text-[#B42318] dark:text-[#FCA5A5]">{error}</p>
        </div>
      )}

      {successMessage && (
        <div className="mx-6 mt-4 p-3 bg-[#D1FAE5] dark:bg-[#147A3A]/20 border border-[#A7F3D0] dark:border-[#147A3A]/30 rounded-[10px]" role="status">
          <p className="text-xs text-[#147A3A] dark:text-[#6EE7B7]">{successMessage}</p>
        </div>
      )}

      {/* Add Form */}
      {showForm && (
        <div className="p-6 border-b border-[#E2E4E6] dark:border-[#30363D] bg-[#F5F7F9]/50 dark:bg-white/[0.02]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Day */}
            <div>
              <label htmlFor="slot-day" className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-1.5">
                Jour
              </label>
              <select
                id="slot-day"
                value={formData.day_of_week}
                onChange={(e) => setFormData((prev) => ({ ...prev, day_of_week: parseInt(e.target.value, 10) }))}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED]"
              >
                {DAY_LABELS.map((label, index) => (
                  <option key={index} value={index}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Timezone */}
            <div>
              <label htmlFor="slot-timezone" className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-1.5">
                Fuseau horaire
              </label>
              <select
                id="slot-timezone"
                value={formData.timezone}
                onChange={(e) => setFormData((prev) => ({ ...prev, timezone: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED]"
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
            </div>

            {/* Start Time */}
            <div>
              <label htmlFor="slot-start-time" className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-1.5">
                Heure de debut
              </label>
              <input
                id="slot-start-time"
                type="time"
                value={formData.start_time}
                onChange={(e) => setFormData((prev) => ({ ...prev, start_time: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED]"
              />
            </div>

            {/* End Time */}
            <div>
              <label htmlFor="slot-end-time" className="block text-xs font-medium text-[#4E525A] dark:text-[#8B949E] mb-1.5">
                Heure de fin
              </label>
              <input
                id="slot-end-time"
                type="time"
                value={formData.end_time}
                onChange={(e) => setFormData((prev) => ({ ...prev, end_time: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/30 focus:border-[#7C3AED]"
              />
            </div>
          </div>

          {/* Form Error */}
          {formError && (
            <p className="mt-3 text-xs text-[#B42318] dark:text-[#FCA5A5]">{formError}</p>
          )}

          {/* Submit Button */}
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleAddSlot}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-[10px] bg-[#7C3AED] text-white hover:bg-[#6D28D9] transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" role="status" aria-label="Chargement">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Ajout en cours...
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                  Ajouter le creneau
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Slots List */}
      <div className="p-6">
        {slots.length === 0 ? (
          <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
            Aucune disponibilite configuree
          </p>
        ) : (
          <div className="space-y-4">
            {Object.entries(slotsByDay)
              .sort(([a], [b]) => parseInt(a) - parseInt(b))
              .map(([dayIndex, daySlots]) => (
                <div key={dayIndex}>
                  <h3 className="text-xs font-semibold text-[#4E525A] dark:text-[#8B949E] mb-2 uppercase tracking-wide">
                    {DAY_LABELS[parseInt(dayIndex)]}
                  </h3>
                  <div className="space-y-2">
                    {daySlots.map((slot) => (
                      <div
                        key={slot.id}
                        className="flex items-center justify-between p-3 bg-[#F5F7F9] dark:bg-white/[0.05] rounded-[10px] group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-[8px] bg-[#7C3AED]/10 flex items-center justify-center">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7C3AED" strokeWidth="2">
                              <circle cx="12" cy="12" r="10" />
                              <path d="M12 6v6l4 2" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                              {slot.start_time.substring(0, 5)} - {slot.end_time.substring(0, 5)}
                            </p>
                            <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                              {slot.timezone}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteSlot(slot.id)}
                          disabled={deletingSlotId === slot.id}
                          className="w-8 h-8 rounded-[8px] flex items-center justify-center text-[#9BA0A6] hover:text-[#B42318] hover:bg-[#FEE2E2] dark:hover:bg-[#B42318]/20 transition-all duration-200 opacity-0 group-hover:opacity-100 disabled:opacity-50"
                          aria-label="Supprimer ce creneau"
                        >
                          {deletingSlotId === slot.id ? (
                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none" role="status" aria-label="Suppression en cours">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                          ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                            </svg>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  )
}
