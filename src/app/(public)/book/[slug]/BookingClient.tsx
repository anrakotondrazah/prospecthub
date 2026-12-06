'use client'

import { useState, useEffect, useRef } from 'react'

interface MeetingType {
  id: string
  organization_id: number
  name: string
  slug: string
  description: string | null
  duration: number
  color: string
  location_type: string
  location_details: string | null
  min_notice: number
  max_days_ahead: number
}

interface TimeSlot {
  start: Date
  end: Date
  formatted: string
}

interface ApiSlot {
  slot_start: string
  slot_end: string
}

interface BookingClientProps {
  meetingType: MeetingType
}

export function BookingClient({ meetingType }: BookingClientProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null)
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([])
  const [isLoadingSlots, setIsLoadingSlots] = useState(false)
  const [slotsLoadError, setSlotsLoadError] = useState(false)

  // Form state
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  // Store confirmed booking details to prevent race condition with selectedSlot
  const [confirmedBooking, setConfirmedBooking] = useState<{
    slot: TimeSlot
    email: string
    isPending: boolean
  } | null>(null)
  // Idempotency key - persists across retries to allow recovery from lost responses
  const idempotencyKeyRef = useRef<string | null>(null)

  // Generate calendar dates for current month
  const getDaysInMonth = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days: (Date | null)[] = []

    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }

    return days
  }

  const days = getDaysInMonth()
  const now = new Date()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Calculate min booking time from NOW (not midnight) + min_notice
  const minBookingTime = new Date(now.getTime() + meetingType.min_notice * 60 * 1000)
  // Max date is calculated from today's date + max_days_ahead
  const maxDate = new Date(today.getTime() + meetingType.max_days_ahead * 24 * 60 * 60 * 1000)

  const isDateAvailable = (date: Date | null): boolean => {
    if (!date) return false
    // A day is available if its END (23:59:59) is after minBookingTime
    // This allows selecting today if there are slots later in the day
    const endOfDay = new Date(date)
    endOfDay.setHours(23, 59, 59, 999)
    return endOfDay.getTime() >= minBookingTime.getTime() && date.getTime() <= maxDate.getTime()
  }

  const isDateSelected = (date: Date | null): boolean => {
    if (!date || !selectedDate) return false
    return date.toDateString() === selectedDate.toDateString()
  }

  // Load available slots when date is selected
  useEffect(() => {
    if (!selectedDate) {
      // Slots cleared by month/date handlers, just return
      return
    }

    // Track current date to prevent race conditions
    const requestedDate = selectedDate
    const abortController = new AbortController()

    const loadSlots = async () => {
      setIsLoadingSlots(true)
      setSlotsLoadError(false)
      try {
        // Format date to YYYY-MM-DD using local date components (not UTC)
        // toISOString() converts to UTC which can shift the date
        const year = selectedDate.getFullYear()
        const month = String(selectedDate.getMonth() + 1).padStart(2, '0')
        const day = String(selectedDate.getDate()).padStart(2, '0')
        const dateStr = `${year}-${month}-${day}`

        let visitorTimezone = 'Europe/Paris'
        try {
          visitorTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Paris'
        } catch {
          // Fallback for environments where Intl is not fully supported
        }
        const response = await fetch(
          `/api/book/${meetingType.slug}?date=${dateStr}&timezone=${encodeURIComponent(visitorTimezone)}`,
          { signal: abortController.signal }
        )
        const result = await response.json()

        // Check if request was aborted (date changed triggers abort in cleanup)
        if (abortController.signal.aborted) return

        if (!result.success) throw new Error(result.message)

        // Handle slots_load_failed from API
        if (result.slots_load_failed) {
          setSlotsLoadError(true)
          setAvailableSlots([])
          return
        }

        const slots: TimeSlot[] = (result.available_slots || []).map((slot: ApiSlot) => ({
          start: new Date(slot.slot_start),
          end: new Date(slot.slot_end),
          formatted: new Date(slot.slot_start).toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        }))

        setAvailableSlots(slots)
      } catch (err) {
        // Ignore abort errors (expected when date changes)
        if (err instanceof Error && err.name === 'AbortError') return
        console.error('Error loading slots:', err)
        setSlotsLoadError(true)
        setAvailableSlots([])
      } finally {
        // Only set loading false if request was not aborted (date changed triggers abort)
        if (!abortController.signal.aborted) {
          setIsLoadingSlots(false)
        }
      }
    }

    loadSlots()

    // Cleanup: abort request if date changes
    return () => abortController.abort()
  }, [selectedDate, meetingType.slug])

  const handlePreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    setSelectedDate(null)
    setSelectedSlot(null)
    setAvailableSlots([])
    idempotencyKeyRef.current = null
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    setSelectedDate(null)
    setSelectedSlot(null)
    setAvailableSlots([])
    idempotencyKeyRef.current = null
  }

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
    setSelectedSlot(null)
    idempotencyKeyRef.current = null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedSlot) {
      setError('Veuillez sélectionner un créneau')
      return
    }

    if (!name.trim() || !email.trim()) {
      setError('Nom et email sont obligatoires')
      return
    }

    setIsSubmitting(true)
    setError(null)

    // Generate idempotency key once per submission attempt (reused on retry if response lost)
    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = crypto.randomUUID()
    }

    // Safe timezone lookup with fallback
    let visitorTimezone = 'Europe/Paris'
    try {
      visitorTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Paris'
    } catch {
      // Fallback already set
    }

    try {
      const response = await fetch(`/api/book/${meetingType.slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scheduled_at: selectedSlot.start.toISOString(),
          booker_name: name.trim(),
          booker_email: email.trim(),
          booker_phone: phone.trim() || undefined,
          timezone: visitorTimezone,
          idempotency_key: idempotencyKeyRef.current,
          expected_organization_id: meetingType.organization_id,
          expected_meeting_type_id: meetingType.id,
        }),
      })

      const result = await response.json()

      if (!result.success) {
        throw new Error(result.message || 'Erreur lors de la réservation')
      }

      // Success - clear idempotency key for next booking
      idempotencyKeyRef.current = null

      // Store confirmed booking details BEFORE setting success
      // This prevents race condition if user changes selectedSlot while POST was pending
      setConfirmedBooking({
        slot: selectedSlot,
        email: email,
        isPending: result.booking?.requires_confirmation ?? false,
      })
      setSuccess(true)
    } catch (err) {
      // Keep idempotency key on error - allows retry with same key
      setError(err instanceof Error ? err.message : 'Erreur lors de la réservation')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (success && confirmedBooking) {
    const isPending = confirmedBooking.isPending
    return (
      <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-8 text-center">
        <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
          isPending ? 'bg-[#FFF3E0]' : 'bg-[#E8F5E9]'
        }`}>
          {isPending ? (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#E65100" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          ) : (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#147A3A" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>
        <h2 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
          {isPending ? 'Reservation en attente' : 'Reservation confirmee'}
        </h2>
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E] mb-6">
          {isPending
            ? 'Votre demande de rendez-vous a ete enregistree et est en attente de confirmation.'
            : 'Votre rendez-vous a ete reserve avec succes.'
          }
        </p>
        <div className="p-4 bg-[#F5F7F9] dark:bg-white/[0.05] rounded-[10px]">
          <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
            {confirmedBooking.slot.start.toLocaleDateString('fr-FR', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            {confirmedBooking.slot.formatted}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Calendar */}
      <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handlePreviousMonth}
            className="w-9 h-9 rounded-[10px] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] flex items-center justify-center transition-all duration-200"
            aria-label="Mois précédent"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <h2 className="text-base font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {currentDate.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
          </h2>
          <button
            onClick={handleNextMonth}
            className="w-9 h-9 rounded-[10px] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] flex items-center justify-center transition-all duration-200"
            aria-label="Mois suivant"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map((day) => (
            <div key={day} className="text-center text-xs font-medium text-[#9BA0A6] dark:text-[#8B949E] p-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((date, index) => (
            <button
              key={index}
              onClick={() => date && isDateAvailable(date) && handleDateSelect(date)}
              disabled={!date || !isDateAvailable(date)}
              className={`
                aspect-square rounded-[10px] text-sm font-medium transition-all duration-200
                ${!date ? 'invisible' : ''}
                ${
                  isDateAvailable(date)
                    ? isDateSelected(date)
                      ? 'bg-[#7C3AED] text-white'
                      : 'hover:bg-black/[0.04] dark:hover:bg-white/[0.05] text-[#0D0F14] dark:text-[#E6EDF3]'
                    : 'text-[#9BA0A6] dark:text-[#8B949E] opacity-40 cursor-not-allowed'
                }
              `}
            >
              {date?.getDate()}
            </button>
          ))}
        </div>
      </div>

      {/* Slots & Form */}
      <div className="bg-white/80 dark:bg-[#161B22]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6">
        {!selectedDate ? (
          <div className="text-center py-12">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="mx-auto mb-3 text-[#9BA0A6]" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
              Sélectionnez une date pour voir les créneaux disponibles
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Slots */}
            <div>
              <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-3">
                {selectedDate.toLocaleDateString('fr-FR', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}
              </h3>

              {isLoadingSlots ? (
                <div className="text-center py-8">
                  <div className="inline-block w-6 h-6 border-2 border-[#7C3AED] border-t-transparent rounded-full animate-spin" role="status" aria-label="Chargement" />
                </div>
              ) : slotsLoadError ? (
                <div className="text-center py-4">
                  <p className="text-sm text-[#B42318] mb-2">
                    Erreur lors du chargement des creneaux
                  </p>
                  <button
                    onClick={() => setSelectedDate(new Date(selectedDate))}
                    className="text-sm text-[#7C3AED] hover:underline"
                  >
                    Reessayer
                  </button>
                </div>
              ) : availableSlots.length === 0 ? (
                <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                  Aucun creneau disponible ce jour
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-2 max-h-[200px] overflow-y-auto">
                  {availableSlots.map((slot, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedSlot(slot)}
                      className={`
                        px-3 py-2 rounded-[10px] text-sm font-medium transition-all duration-200
                        ${
                          selectedSlot === slot
                            ? 'bg-[#7C3AED] text-white'
                            : 'bg-[#F5F7F9] dark:bg-white/[0.05] hover:bg-[#E2E4E6] dark:hover:bg-white/[0.08] text-[#0D0F14] dark:text-[#E6EDF3]'
                        }
                      `}
                    >
                      {slot.formatted}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Form */}
            {selectedSlot && (
              <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-[#E2E4E6] dark:border-[#30363D]">
                <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                  Vos informations
                </h3>

                {error && (
                  <div className="p-3 bg-[#FDE8E5] rounded-[14px] text-sm text-[#B42318]">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="booking-name" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
                    Nom complet *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#F5F7F9] dark:bg-white/[0.05] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
                    placeholder="Jean Dupont"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="booking-email" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
                    Email *
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#F5F7F9] dark:bg-white/[0.05] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
                    placeholder="jean@exemple.fr"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="booking-phone" className="block text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1.5">
                    Telephone
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2.5 bg-[#F5F7F9] dark:bg-white/[0.05] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm text-[#0D0F14] dark:text-[#E6EDF3] focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/20 focus:border-[#7C3AED]"
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-4 py-2.5 bg-[#7C3AED] text-white rounded-[10px] text-sm font-medium hover:bg-[#6D28D9] transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'Réservation...' : 'Confirmer la réservation'}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
