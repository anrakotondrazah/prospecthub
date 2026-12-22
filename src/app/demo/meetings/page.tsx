'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useDemo } from '@/components/demo/DemoProvider'

const DEMO_MEETINGS = [
  {
    id: 1,
    title: 'Demo produit TechCorp',
    description: 'Presentation des fonctionnalites CRM',
    start_time: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 45,
    meeting_type: 'video' as const,
    video_link: 'https://meet.google.com/abc-defg-hij',
    status: 'scheduled' as const,
    color: '#7C3AED',
    participants: ['Marie Dupont', 'Jean Martin'],
  },
  {
    id: 2,
    title: 'Suivi projet AgenceDigitale',
    description: 'Point hebdomadaire',
    start_time: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 30,
    meeting_type: 'phone' as const,
    video_link: null,
    status: 'scheduled' as const,
    color: '#147A3A',
    participants: ['Sophie Bernard'],
  },
  {
    id: 3,
    title: 'Negociation StartupLab',
    description: 'Discussion contrat annuel',
    start_time: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 60,
    meeting_type: 'in_person' as const,
    video_link: null,
    status: 'scheduled' as const,
    color: '#E65100',
    participants: ['Claire Moreau', 'Thomas Dubois'],
  },
  {
    id: 4,
    title: 'Formation equipe commerciale',
    description: 'Nouvelles fonctionnalites Q1',
    start_time: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    duration_minutes: 90,
    meeting_type: 'video' as const,
    video_link: 'https://zoom.us/j/123456789',
    status: 'scheduled' as const,
    color: '#1565C0',
    participants: ['Equipe Sales'],
  },
]

const MEETING_TYPE_ICONS: Record<string, string> = {
  video: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
  phone: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
  in_person: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })
}

function formatTime(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

function MiniCalendar({ meetings }: { meetings: typeof DEMO_MEETINGS }) {
  const today = new Date()
  const [displayedMonth, setDisplayedMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1))

  const currentMonth = displayedMonth.getMonth()
  const currentYear = displayedMonth.getFullYear()

  const firstDay = new Date(currentYear, currentMonth, 1)
  const lastDay = new Date(currentYear, currentMonth + 1, 0)
  const startPadding = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1

  const days: { day: number | null; hasMeeting: boolean; isToday?: boolean }[] = []
  for (let i = 0; i < startPadding; i++) {
    days.push({ day: null, hasMeeting: false })
  }
  for (let d = 1; d <= lastDay.getDate(); d++) {
    const hasMeeting = meetings.some(m => {
      const meetingDate = new Date(m.start_time)
      return meetingDate.getDate() === d &&
             meetingDate.getMonth() === currentMonth &&
             meetingDate.getFullYear() === currentYear
    })
    const isToday = d === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()
    days.push({ day: d, hasMeeting, isToday })
  }

  const monthName = displayedMonth.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })

  const goToPrevMonth = () => {
    setDisplayedMonth(new Date(currentYear, currentMonth - 1, 1))
  }

  const goToNextMonth = () => {
    setDisplayedMonth(new Date(currentYear, currentMonth + 1, 1))
  }

  return (
    <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3] capitalize">{monthName}</h3>
        <div className="flex gap-1">
          <button onClick={goToPrevMonth} className="p-1.5 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D]" data-demo-safe aria-label="Mois precedent">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#4E525A] dark:text-[#8B949E]" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button onClick={goToNextMonth} className="p-1.5 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D]" data-demo-safe aria-label="Mois suivant">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#4E525A] dark:text-[#8B949E]" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di'].map(d => (
          <div key={d} className="text-xs font-medium text-[#9BA0A6] dark:text-[#8B949E] py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((item, i) => (
          <div
            key={i}
            className={`relative aspect-square flex items-center justify-center text-sm rounded-[10px] ${
              item.day === null
                ? ''
                : item.isToday
                  ? 'bg-[#7C3AED] text-white font-medium'
                  : 'text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-[#F5F7F9] dark:hover:bg-[#21262D]'
            }`}
          >
            {item.day}
            {item.hasMeeting && !item.isToday && (
              <div className="absolute bottom-1 w-1 h-1 rounded-full bg-[#7C3AED]" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function DemoMeetingsPage() {
  const { triggerAction } = useDemo()

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl lg:text-[23.5px] font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
            Reunions
          </h1>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
            Planifiez et gerez vos rendez-vous (mode demo)
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Planifier
        </button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Widget */}
        <div className="lg:col-span-1">
          <MiniCalendar meetings={DEMO_MEETINGS} />
        </div>

        {/* Upcoming Meetings */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] overflow-hidden">
            <div className="p-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
              <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
                Prochaines reunions
              </h3>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                {DEMO_MEETINGS.length} reunions a venir
              </p>
            </div>

            <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
              {DEMO_MEETINGS.map((meeting) => (
                <div
                  key={meeting.id}
                  onClick={() => triggerAction('view_meeting')}
                  className="p-4 bg-[#F5F7F9] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] hover:border-[#7C3AED] transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    {/* Color indicator */}
                    <div
                      className="w-1 h-full min-h-[60px] rounded-full flex-shrink-0"
                      style={{ backgroundColor: meeting.color }}
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h4 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
                            {meeting.title}
                          </h4>
                          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
                            {meeting.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D]">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#4E525A] dark:text-[#8B949E]" aria-hidden="true">
                            <path d={MEETING_TYPE_ICONS[meeting.meeting_type]} />
                          </svg>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-1.5 text-[#4E525A] dark:text-[#8B949E]">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                          <span className="capitalize">{formatDate(meeting.start_time)}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[#4E525A] dark:text-[#8B949E]">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                          </svg>
                          <span>{formatTime(meeting.start_time)} ({meeting.duration_minutes} min)</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mt-3">
                        <div className="flex -space-x-2">
                          {meeting.participants.slice(0, 3).map((p, i) => (
                            <div
                              key={i}
                              className="w-6 h-6 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xs font-medium border-2 border-white dark:border-[#0D1117]"
                              title={p}
                            >
                              {p.split(' ').map(n => n[0]).join('')}
                            </div>
                          ))}
                        </div>
                        <span className="text-xs text-[#4E525A] dark:text-[#8B949E]">
                          {meeting.participants.join(', ')}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      {meeting.video_link && (
                        <button className="px-3 py-1.5 text-xs font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors">
                          Rejoindre
                        </button>
                      )}
                      <button className="p-1.5 text-[#4E525A] dark:text-[#8B949E] hover:text-[#B42318] hover:bg-[#FFEBEE] dark:hover:bg-[#B42318]/10 rounded-[10px] transition-colors" aria-label="Plus d'options">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <circle cx="12" cy="12" r="1" />
                          <circle cx="19" cy="12" r="1" />
                          <circle cx="5" cy="12" r="1" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-6 p-4 bg-[#7C3AED]/5 border border-[#7C3AED]/20 rounded-[14px]">
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          En mode demo, les reunions ne peuvent pas etre modifiees.
          <Link href="/auth/register" className="text-[#7C3AED] hover:underline ml-1">
            Creez un compte
          </Link> pour planifier de vraies reunions avec synchronisation calendrier.
        </p>
      </div>
    </div>
  )
}
