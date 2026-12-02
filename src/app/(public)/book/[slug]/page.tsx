import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { BookingClient } from './BookingClient'

export const instant = false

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

export default async function BookingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const supabase = await createClient()

  // Fetch meeting type (no auth required for public booking page)
  const { data: meetingType, error } = await supabase
    .from('meeting_types')
    .select(`
      id,
      organization_id,
      name,
      slug,
      description,
      duration,
      color,
      location_type,
      location_details,
      min_notice,
      max_days_ahead
    `)
    .eq('slug', slug)
    .eq('is_active', true)
    .single()

  if (error || !meetingType) {
    return notFound()
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: meetingType.color }}
          />
          <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {meetingType.name}
          </h1>
        </div>
        {meetingType.description && (
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            {meetingType.description}
          </p>
        )}
        <div className="flex items-center gap-4 mt-3 text-sm text-[#9BA0A6] dark:text-[#8B949E]">
          <span className="flex items-center gap-1">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {meetingType.duration} minutes
          </span>
          <span className="flex items-center gap-1">
            {meetingType.location_type === 'video' && (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="23 7 16 12 23 17 23 7" />
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                </svg>
                Visioconférence
              </>
            )}
            {meetingType.location_type === 'phone' && (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                Téléphone
              </>
            )}
            {meetingType.location_type === 'in_person' && (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                En personne
              </>
            )}
          </span>
        </div>
      </div>

      {/* Booking Component */}
      <BookingClient meetingType={meetingType} />
    </div>
  )
}
