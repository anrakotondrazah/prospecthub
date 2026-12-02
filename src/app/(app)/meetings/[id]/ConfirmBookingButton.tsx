'use client'

import { useState } from 'react'

interface ConfirmBookingButtonProps {
  meetingTypeId: string
  bookingId: string
  onConfirm?: () => void
}

export function ConfirmBookingButton({ meetingTypeId, bookingId, onConfirm }: ConfirmBookingButtonProps) {
  const [isConfirming, setIsConfirming] = useState(false)

  async function handleConfirm() {
    if (isConfirming) return

    setIsConfirming(true)
    try {
      const response = await fetch(`/api/meeting-types/${meetingTypeId}/bookings/${bookingId}`, {
        method: 'PATCH',
      })

      const data = await response.json()

      if (data.success) {
        onConfirm?.()
        window.location.reload()
      } else {
        alert(data.message || 'Erreur lors de la confirmation')
      }
    } catch (error) {
      console.error('Error confirming booking:', error)
      alert('Erreur lors de la confirmation')
    } finally {
      setIsConfirming(false)
    }
  }

  return (
    <button
      onClick={handleConfirm}
      disabled={isConfirming}
      className="bg-green-600 hover:bg-green-700 text-white text-xs px-2 py-1 rounded-[10px] transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
      aria-label="Confirmer la reservation"
    >
      {isConfirming ? (
        <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      ) : (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      )}
      Confirmer
    </button>
  )
}
