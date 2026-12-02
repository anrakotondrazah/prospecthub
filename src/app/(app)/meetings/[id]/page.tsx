import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MeetingTypeDetailClient } from './MeetingTypeDetailClient'
import { CopyButton } from './CopyButton'

export const instant = false

interface MeetingSlot {
  id: string
  day_of_week: number
  start_time: string
  end_time: string
  timezone: string
}

interface MeetingBooking {
  id: string
  booker_name: string
  booker_email: string
  booker_phone: string | null
  scheduled_at: string
  timezone: string | null
  status: string
  created_at: string
}

function formatBookingTime(scheduledAt: string, timezone: string | null): string {
  try {
    const tz = timezone || 'Europe/Paris'
    return new Date(scheduledAt).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: tz,
      timeZoneName: 'short',
    })
  } catch {
    return new Date(scheduledAt).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Europe/Paris',
      timeZoneName: 'short',
    })
  }
}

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

const DAY_LABELS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']

export default async function MeetingTypeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return notFound()

  const { data: profile } = await supabase
    .from('profiles')
    .select('organization_id')
    .eq('id', user.id)
    .single()

  const orgId = typeof profile?.organization_id === 'number' ? profile.organization_id : null
  if (!orgId) return notFound()

  // Fetch meeting type
  const { data: meetingType, error } = await supabase
    .from('meeting_types')
    .select(`
      id,
      name,
      slug,
      description,
      duration,
      color,
      location_type,
      location_details,
      buffer_before,
      buffer_after,
      min_notice,
      max_days_ahead,
      requires_confirmation,
      is_active,
      created_at
    `)
    .eq('id', id)
    .eq('organization_id', orgId)
    .single()

  if (error || !meetingType) {
    return notFound()
  }

  // Fetch slots
  const { data: slots } = await supabase
    .from('meeting_slots')
    .select(`
      id,
      day_of_week,
      start_time,
      end_time,
      timezone
    `)
    .eq('meeting_type_id', id)
    .order('day_of_week', { ascending: true })
    .order('start_time', { ascending: true })

  // Fetch recent bookings with timezone for proper formatting
  const { data: bookings } = await supabase
    .from('meeting_bookings')
    .select(`
      id,
      booker_name,
      booker_email,
      booker_phone,
      scheduled_at,
      timezone,
      status,
      created_at
    `)
    .eq('meeting_type_id', id)
    .order('scheduled_at', { ascending: false })
    .limit(10)

  const bookingUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/book/${meetingType.slug}`

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/meetings"
          className="w-9 h-9 rounded-[10px] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] flex items-center justify-center transition-all duration-200 active:scale-95"
          aria-label="Retour aux meetings"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: meetingType.color }}
            />
            <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
              {meetingType.name}
            </h1>
            {!meetingType.is_active && (
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-[#F5F7F9] text-[#9BA0A6]">
                Inactif
              </span>
            )}
          </div>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            {meetingType.duration} minutes · {meetingType.location_type === 'video' ? 'Visioconférence' : meetingType.location_type === 'phone' ? 'Téléphone' : meetingType.location_type === 'in_person' ? 'En personne' : 'Autre'}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-[#E2E4E6] dark:border-[#30363D]">
        <div className="flex gap-6">
          <button className="px-1 pb-3 text-sm font-medium border-b-2 border-[#7C3AED] text-[#7C3AED]">
            Details
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          {meetingType.description && (
            <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 shadow-sm">
              <h2 className="text-sm font-medium text-[#9BA0A6] dark:text-[#8B949E] mb-2">Description</h2>
              <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] whitespace-pre-wrap">
                {meetingType.description}
              </p>
            </div>
          )}

          {/* Availability */}
          <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] shadow-sm">
            <div className="p-6 border-b border-[#E2E4E6] dark:border-[#30363D]">
              <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Disponibilités
              </h2>
            </div>
            <div className="p-6">
              {!slots || slots.length === 0 ? (
                <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                  Aucune disponibilité configurée
                </p>
              ) : (
                <div className="space-y-3">
                  {slots.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex items-center justify-between p-3 bg-[#F5F7F9] dark:bg-white/[0.05] rounded-[10px]"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                          {DAY_LABELS[slot.day_of_week]}
                        </p>
                        <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                          {slot.start_time.substring(0, 5)} - {slot.end_time.substring(0, 5)} ({slot.timezone})
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] shadow-sm">
            <div className="p-6 border-b border-[#E2E4E6] dark:border-[#30363D]">
              <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Réservations récentes
              </h2>
            </div>
            <div className="p-6">
              {!bookings || bookings.length === 0 ? (
                <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">
                  Aucune reservation pour l&apos;instant
                </p>
              ) : (
                <div className="space-y-3">
                  {bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-start justify-between p-3 bg-[#F5F7F9] dark:bg-white/[0.05] rounded-[10px]"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                          {booking.booker_name}
                        </p>
                        <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E]">
                          {booking.booker_email}
                        </p>
                        <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mt-1">
                          {formatBookingTime(booking.scheduled_at, booking.timezone)}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                          booking.status === 'confirmed'
                            ? 'bg-[#E8F5E9] text-[#147A3A]'
                            : booking.status === 'pending'
                            ? 'bg-[#FFF3E0] text-[#E65100]'
                            : booking.status === 'cancelled'
                            ? 'bg-[#F5F7F9] text-[#9BA0A6]'
                            : 'bg-[#E3F2FD] text-[#1565C0]'
                        }`}
                      >
                        {booking.status === 'confirmed' ? 'Confirme' :
                         booking.status === 'pending' ? 'En attente' :
                         booking.status === 'cancelled' ? 'Annule' :
                         booking.status === 'completed' ? 'Termine' :
                         booking.status === 'no_show' ? 'Absent' : booking.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Client component for editable form */}
          <MeetingTypeDetailClient
            meetingType={meetingType}
            organizationId={orgId}
            userId={user.id}
          />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Booking Link */}
          <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
              Lien de réservation
            </h2>
            <div className="p-3 bg-[#F5F7F9] dark:bg-white/[0.05] rounded-[10px] break-all">
              <code className="text-xs text-[#0D0F14] dark:text-[#E6EDF3]">
                {bookingUrl}
              </code>
            </div>
            <CopyButton text={bookingUrl} />
          </div>

          {/* Settings Card */}
          <div className="bg-white/80 dark:bg-[#0D1117]/80 backdrop-blur-sm rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">
              Paramètres
            </h2>

            <div>
              <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Slug</p>
              <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{meetingType.slug}</p>
            </div>

            <div>
              <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Durée</p>
              <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{meetingType.duration} minutes</p>
            </div>

            <div>
              <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Délai minimum</p>
              <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{meetingType.min_notice} minutes</p>
            </div>

            <div>
              <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Reservation a l&apos;avance</p>
              <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{meetingType.max_days_ahead} jours</p>
            </div>

            {meetingType.buffer_before > 0 && (
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Tampon avant</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{meetingType.buffer_before} minutes</p>
              </div>
            )}

            {meetingType.buffer_after > 0 && (
              <div>
                <p className="text-xs text-[#9BA0A6] dark:text-[#8B949E] mb-1">Tampon après</p>
                <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">{meetingType.buffer_after} minutes</p>
              </div>
            )}

            {meetingType.requires_confirmation && (
              <div>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-[#E3F2FD] text-[#1565C0]">
                  Confirmation requise
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
