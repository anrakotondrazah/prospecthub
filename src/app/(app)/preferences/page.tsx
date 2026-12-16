'use client'

import { Settings, Bell, Moon, Globe, Shield } from 'lucide-react'

export default function PreferencesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
          Preferences
        </h1>
        <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
          Personnalisez votre experience utilisateur
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-[10px] bg-[#7C3AED]/10">
              <Bell className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <div>
              <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Notifications</h3>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Gerez vos alertes</p>
            </div>
          </div>
          <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">Bientot disponible</p>
        </div>

        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-[10px] bg-[#7C3AED]/10">
              <Moon className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <div>
              <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Apparence</h3>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Theme et affichage</p>
            </div>
          </div>
          <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">Bientot disponible</p>
        </div>

        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-[10px] bg-[#7C3AED]/10">
              <Globe className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <div>
              <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Langue et region</h3>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Localisation</p>
            </div>
          </div>
          <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">Bientot disponible</p>
        </div>

        <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-[10px] bg-[#7C3AED]/10">
              <Shield className="w-5 h-5 text-[#7C3AED]" />
            </div>
            <div>
              <h3 className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">Confidentialite</h3>
              <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">Donnees et vie privee</p>
            </div>
          </div>
          <p className="text-sm text-[#9BA0A6] dark:text-[#8B949E]">Bientot disponible</p>
        </div>
      </div>
    </div>
  )
}
