'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FillButton } from '@/components/ui/buttons'
import { useToast } from '@/components/ui/Toast'
import { ArrowLeft, Calendar, Clock, MapPin, Video, X, Check } from 'lucide-react'

interface Meeting {
 id: number
 uuid: string
 title: string
 description: string | null
 meeting_type: string
 start_time: string
 end_time: string
 duration_minutes: number
 location: string | null
 video_link: string | null
 status: 'scheduled' | 'completed' | 'cancelled'
 color: string
}

interface MeetingDetailClientProps {
 meeting: Meeting
 organizationId: number
}

export function MeetingDetailClient({ meeting: initialMeeting, organizationId }: MeetingDetailClientProps) {
 const router = useRouter()
 const { showToast } = useToast()
 const [meeting, setMeeting] = useState(initialMeeting)
 const [isLoading, setIsLoading] = useState(false)

 const handleCancel = useCallback(async () => {
  if (!confirm('Annuler cette réunion ?')) return
  setIsLoading(true)
  try {
   const response = await fetch('/api/meetings', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: meeting.id, status: 'cancelled' }),
   })
   if (!response.ok) throw new Error('Erreur')
   setMeeting(prev => ({ ...prev, status: 'cancelled' }))
   showToast('Réunion annulée', 'success')
  } catch {
   showToast('Erreur lors de l\'annulation', 'error')
  } finally {
   setIsLoading(false)
  }
 }, [meeting.id, showToast])

 const handleComplete = useCallback(async () => {
  setIsLoading(true)
  try {
   const response = await fetch('/api/meetings', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: meeting.id, status: 'completed' }),
   })
   if (!response.ok) throw new Error('Erreur')
   setMeeting(prev => ({ ...prev, status: 'completed' }))
   showToast('Réunion terminée', 'success')
  } catch {
   showToast('Erreur lors de la mise à jour', 'error')
  } finally {
   setIsLoading(false)
  }
 }, [meeting.id, showToast])

 const startDate = new Date(meeting.start_time)
 const endDate = new Date(meeting.end_time)

 const statusColors = {
  scheduled: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
 }

 const statusLabels = {
  scheduled: 'Planifiée',
  completed: 'Terminée',
  cancelled: 'Annulée',
 }

 return (
  <div>
   <div className="mb-6">
    <Link
     href="/meetings"
     className="inline-flex items-center gap-2 text-sm text-[#4E525A] dark:text-[#8B949E] hover:text-[#0D0F14] dark:hover:text-[#E6EDF3] transition-colors"
    >
     <ArrowLeft className="w-4 h-4" />
     Retour aux reunions
    </Link>
   </div>

   <div className="bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[14px] p-6">
    <div className="flex items-start justify-between gap-4 mb-6">
     <div className="flex items-start gap-4">
      <div
       className="w-12 h-12 rounded-[14px] flex items-center justify-center flex-shrink-0"
       style={{ backgroundColor: `${meeting.color}15` }}
      >
       <Calendar className="w-6 h-6" style={{ color: meeting.color }} />
      </div>
      <div>
       <h1 className="text-xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-1">
        {meeting.title}
       </h1>
       <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[meeting.status]}`}>
        {statusLabels[meeting.status]}
       </span>
      </div>
     </div>

     {meeting.status === 'scheduled' && (
      <div className="flex gap-2">
       {meeting.video_link && (
        <FillButton
         onClick={() => window.open(meeting.video_link!, '_blank', 'noopener,noreferrer')}
         className="text-sm px-3 py-1.5"
        >
         <Video className="w-4 h-4 mr-2" />
         Rejoindre
        </FillButton>
       )}
       <button
        onClick={handleComplete}
        disabled={isLoading}
        className="inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-[#F6F8FA] dark:hover:bg-[#21262D] disabled:opacity-50 transition-colors"
       >
        <Check className="w-4 h-4 mr-2" />
        Terminer
       </button>
       <button
        onClick={handleCancel}
        disabled={isLoading}
        className="inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-[10px] border border-[#E2E4E6] dark:border-[#30363D] text-[#0D0F14] dark:text-[#E6EDF3] hover:bg-[#F6F8FA] dark:hover:bg-[#21262D] disabled:opacity-50 transition-colors"
       >
        <X className="w-4 h-4 mr-2" />
        Annuler
       </button>
      </div>
     )}
    </div>

    <div className="space-y-4">
     <div className="flex items-center gap-3 text-[#4E525A] dark:text-[#8B949E]">
      <Calendar className="w-5 h-5 flex-shrink-0" />
      <span>
       {startDate.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
      </span>
     </div>

     <div className="flex items-center gap-3 text-[#4E525A] dark:text-[#8B949E]">
      <Clock className="w-5 h-5 flex-shrink-0" />
      <span>
       {startDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} - {endDate.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
       {' '}({meeting.duration_minutes} min)
      </span>
     </div>

     {meeting.location && (
      <div className="flex items-center gap-3 text-[#4E525A] dark:text-[#8B949E]">
       <MapPin className="w-5 h-5 flex-shrink-0" />
       <span>{meeting.location}</span>
      </div>
     )}

     {meeting.video_link && (
      <div className="flex items-center gap-3 text-[#4E525A] dark:text-[#8B949E]">
       <Video className="w-5 h-5 flex-shrink-0" />
       <a
        href={meeting.video_link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#7C3AED] hover:underline truncate"
       >
        {meeting.video_link}
       </a>
      </div>
     )}

     {meeting.description && (
      <div className="pt-4 border-t border-[#E2E4E6] dark:border-[#30363D]">
       <h3 className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
        Description
       </h3>
       <p className="text-[#4E525A] dark:text-[#8B949E] whitespace-pre-wrap">
        {meeting.description}
       </p>
      </div>
     )}
    </div>
   </div>
  </div>
 )
}
