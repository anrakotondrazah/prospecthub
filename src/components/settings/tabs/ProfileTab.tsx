'use client'

import { ProfileImageUpload } from '@/components/settings/ProfileImageUpload'

interface ProfileTabProps {
 fullName: string
 email: string
 initials: string
 firstName: string
 lastName: string
 orgName: string
 orgIndustry: string
 userId: string
 currentAvatarUrl: string | null
 onAvatarUpdate: (newUrl: string | null) => void
}

export function ProfileTab({
 fullName,
 email,
 initials,
 firstName,
 lastName,
 orgName,
 orgIndustry,
 userId,
 currentAvatarUrl,
 onAvatarUpdate,
}: ProfileTabProps) {
 return (
  <>
   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
    <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Photo de profil</h2>
    <div className="mb-6">
     <ProfileImageUpload
      currentAvatarUrl={currentAvatarUrl}
      initials={initials}
      userId={userId}
      onUploadComplete={onAvatarUpdate}
     />
    </div>
    <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Informations</h2>
    <div className="mb-4">
     <p className="font-medium text-[#0D0F14] dark:text-[#E6EDF3]">{fullName}</p>
     <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">{email}</p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
     <div>
      <label htmlFor="firstName" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Prenom</label>
      <input
       id="firstName"
       type="text"
       defaultValue={firstName}
       className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-[#F5F7F9] dark:bg-[#0D1117] text-[#9BA0A6] dark:text-[#8B949E] cursor-not-allowed"
       disabled
       aria-describedby="firstName-hint"
      />
      <p id="firstName-hint" className="sr-only">Modification non disponible</p>
     </div>
     <div>
      <label htmlFor="lastName" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Nom</label>
      <input
       id="lastName"
       type="text"
       defaultValue={lastName}
       className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-[#F5F7F9] dark:bg-[#0D1117] text-[#9BA0A6] dark:text-[#8B949E] cursor-not-allowed"
       disabled
       aria-describedby="lastName-hint"
      />
      <p id="lastName-hint" className="sr-only">Modification non disponible</p>
     </div>
    </div>
   </div>

   <div className="bg-white dark:bg-[#161B22] rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] p-4 lg:p-6 transition-colors duration-200">
    <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-4">Organisation</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
     <div>
      <label htmlFor="orgName" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Nom</label>
      <input
       id="orgName"
       type="text"
       defaultValue={orgName}
       className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-[#F5F7F9] dark:bg-[#0D1117] text-[#9BA0A6] dark:text-[#8B949E] cursor-not-allowed"
       disabled
      />
     </div>
     <div>
      <label htmlFor="orgIndustry" className="block text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3] mb-2">Secteur</label>
      <input
       id="orgIndustry"
       type="text"
       defaultValue={orgIndustry}
       className="w-full h-10 px-3 border border-[#E2E4E6] dark:border-[#30363D] rounded-[10px] text-sm bg-[#F5F7F9] dark:bg-[#0D1117] text-[#9BA0A6] dark:text-[#8B949E] cursor-not-allowed"
       disabled
      />
     </div>
    </div>
   </div>
  </>
 )
}
