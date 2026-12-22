'use client'

import { useState } from 'react'
import Link from 'next/link'

type Conversation = {
  id: number
  contact: {
    name: string
    email: string
    company: string
    avatar: string
  }
  lastMessage: string
  date: string
  unread: boolean
  messages: Message[]
}

type Message = {
  id: number
  content: string
  fromMe: boolean
  time: string
}

const DEMO_CONVERSATIONS: Conversation[] = [
  {
    id: 1,
    contact: { name: 'Marie Dupont', email: 'marie.dupont@techcorp.fr', company: 'TechCorp SAS', avatar: 'MD' },
    lastMessage: 'Merci pour votre proposition, nous allons...',
    date: 'Il y a 2h',
    unread: true,
    messages: [
      { id: 1, content: 'Bonjour Marie, suite a notre appel, je vous envoie notre proposition commerciale.', fromMe: true, time: '10:30' },
      { id: 2, content: 'Bonjour, merci pour votre reactivite! Je regarde ca avec mon equipe.', fromMe: false, time: '11:15' },
      { id: 3, content: 'Parfait, n\'hesitez pas si vous avez des questions.', fromMe: true, time: '11:20' },
      { id: 4, content: 'Merci pour votre proposition, nous allons en discuter en reunion demain matin.', fromMe: false, time: '14:30' },
    ]
  },
  {
    id: 2,
    contact: { name: 'Pierre Martin', email: 'p.martin@conseilpro.com', company: 'ConseilPro', avatar: 'PM' },
    lastMessage: 'Pouvez-vous me rappeler demain?',
    date: 'Hier',
    unread: true,
    messages: [
      { id: 1, content: 'Bonjour Pierre, avez-vous eu le temps de consulter notre offre?', fromMe: true, time: '09:00' },
      { id: 2, content: 'Pas encore, j\'ai ete deborde cette semaine. Pouvez-vous me rappeler demain?', fromMe: false, time: '17:45' },
    ]
  },
  {
    id: 3,
    contact: { name: 'Sophie Bernard', email: 'sophie.b@agencedigitale.fr', company: 'AgenceDigitale', avatar: 'SB' },
    lastMessage: 'Super, on signe la semaine prochaine!',
    date: 'Lun',
    unread: false,
    messages: [
      { id: 1, content: 'Sophie, j\'ai ajuste les tarifs comme convenu.', fromMe: true, time: '14:00' },
      { id: 2, content: 'Super, on signe la semaine prochaine!', fromMe: false, time: '14:30' },
    ]
  },
  {
    id: 4,
    contact: { name: 'Claire Moreau', email: 'claire.moreau@startuplab.io', company: 'StartupLab', avatar: 'CM' },
    lastMessage: 'Le budget est valide par la direction.',
    date: '12 dec',
    unread: false,
    messages: [
      { id: 1, content: 'Claire, ou en etes-vous avec la validation interne?', fromMe: true, time: '10:00' },
      { id: 2, content: 'Le budget est valide par la direction. On peut avancer!', fromMe: false, time: '16:20' },
    ]
  },
]

export default function DemoInboxPage() {
  const [selectedId, setSelectedId] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredConversations = DEMO_CONVERSATIONS.filter(conv => {
    if (!searchQuery.trim()) return true
    const query = searchQuery.toLowerCase()
    return conv.contact.name.toLowerCase().includes(query) ||
           conv.lastMessage.toLowerCase().includes(query) ||
           conv.contact.company.toLowerCase().includes(query)
  })

  const selected = DEMO_CONVERSATIONS.find(c => c.id === selectedId) || DEMO_CONVERSATIONS[0]

  return (
    <div className="h-[calc(100vh-80px)] flex">
      {/* Left: Conversations list */}
      <div className="w-80 border-r border-[#E2E4E6] dark:border-[#30363D] flex flex-col bg-white dark:bg-[#0D1117]">
        <div className="p-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">Messages</h1>
            <button
              className="p-2 rounded-[10px] hover:bg-[#F5F7F9] dark:hover:bg-[#161B22] transition-colors"
              aria-label="Nouveau message"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#4E525A] dark:text-[#8B949E]" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9BA0A6]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-3 text-sm bg-[#F5F7F9] dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] text-[#0D0F14] dark:text-[#E6EDF3]"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Aucune conversation trouvee</p>
            </div>
          ) : filteredConversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedId(conv.id)}
              className={`w-full p-4 text-left border-b border-[#E2E4E6] dark:border-[#30363D] hover:bg-[#F5F7F9] dark:hover:bg-[#161B22] transition-colors ${
                selectedId === conv.id ? 'bg-[#7C3AED]/5' : ''
              }`}
              data-demo-safe
            >
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                  {conv.contact.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`font-medium truncate ${conv.unread ? 'text-[#0D0F14] dark:text-[#E6EDF3]' : 'text-[#4E525A] dark:text-[#8B949E]'}`}>
                      {conv.contact.name}
                    </span>
                    <span className="text-xs text-[#9BA0A6] flex-shrink-0 ml-2">{conv.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className={`text-sm truncate ${conv.unread ? 'text-[#0D0F14] dark:text-[#E6EDF3] font-medium' : 'text-[#4E525A] dark:text-[#8B949E]'}`}>
                      {conv.lastMessage}
                    </p>
                    {conv.unread && (
                      <span className="w-2 h-2 rounded-full bg-[#7C3AED] flex-shrink-0" />
                    )}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Center: Chat */}
      <div className="flex-1 flex flex-col bg-[#FAFBFC] dark:bg-[#0D1117]">
        <div className="p-4 border-b border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-sm font-medium">
              {selected.contact.avatar}
            </div>
            <div>
              <h2 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{selected.contact.name}</h2>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">{selected.contact.company}</p>
            </div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {selected.messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.fromMe ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] px-4 py-2.5 rounded-[14px] ${
                msg.fromMe
                  ? 'bg-[#7C3AED] text-white'
                  : 'bg-white dark:bg-[#161B22] border border-[#E2E4E6] dark:border-[#30363D] text-[#0D0F14] dark:text-[#E6EDF3]'
              }`}>
                <p className="text-sm">{msg.content}</p>
                <p className={`text-xs mt-1 ${msg.fromMe ? 'text-white/70' : 'text-[#9BA0A6]'}`}>{msg.time}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 border-t border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22]">
          <div className="flex gap-3">
            <input
              type="text"
              placeholder="Creez un compte pour repondre..."
              disabled
              className="flex-1 h-10 px-4 text-sm bg-[#F5F7F9] dark:bg-[#0D1117] border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-[#9BA0A6] cursor-not-allowed"
            />
            <button className="px-4 py-2 bg-[#7C3AED] text-white rounded-[10px] font-medium hover:bg-[#6D28D9] transition-colors">
              Envoyer
            </button>
          </div>
        </div>
      </div>

      {/* Right: Contact details */}
      <div className="w-72 border-l border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#0D1117] hidden xl:block">
        <div className="p-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
          <h3 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">Details du contact</h3>
        </div>
        <div className="p-4">
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 rounded-full bg-[#7C3AED] flex items-center justify-center text-white text-xl font-medium mb-3">
              {selected.contact.avatar}
            </div>
            <h4 className="font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">{selected.contact.name}</h4>
            <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">{selected.contact.company}</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-[#9BA0A6] uppercase">Email</label>
              <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] mt-1">{selected.contact.email}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-[#9BA0A6] uppercase">Entreprise</label>
              <p className="text-sm text-[#0D0F14] dark:text-[#E6EDF3] mt-1">{selected.contact.company}</p>
            </div>
            <div>
              <label className="text-xs font-medium text-[#9BA0A6] uppercase">Statut</label>
              <span className="inline-flex mt-1 px-2 py-1 text-xs font-medium rounded bg-[#E8F5E9] text-[#147A3A]">
                Lead qualifie
              </span>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-[#E2E4E6] dark:border-[#30363D]">
            <Link
              href="/auth/register"
              className="block w-full text-center px-4 py-2.5 text-sm font-medium text-white bg-[#7C3AED] hover:bg-[#6D28D9] rounded-[10px] transition-colors"
            >
              Voir la fiche complete
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
