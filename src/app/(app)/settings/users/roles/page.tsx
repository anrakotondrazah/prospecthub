'use client'

import { useState, useEffect } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'
import {
 Shield,
 Users,
 Plus,
 ChevronDown,
 ChevronUp,
 AlertCircle,
} from 'lucide-react'

interface Permission {
 id: string
 label: string
}

interface PermissionGroup {
 name: string
 permissions: Permission[]
}

interface Role {
 id: string
 name: string
 description: string
 userCount: number
 isSystem: boolean
 permissions: string[]
}

const permissionGroups: PermissionGroup[] = [
 {
  name: 'Contacts',
  permissions: [
   { id: 'contacts_view', label: 'Voir' },
   { id: 'contacts_create', label: 'Créer' },
   { id: 'contacts_edit', label: 'Modifier' },
   { id: 'contacts_delete', label: 'Supprimer' },
   { id: 'contacts_export', label: 'Exporter' },
  ],
 },
 {
  name: 'Deals',
  permissions: [
   { id: 'deals_view', label: 'Voir' },
   { id: 'deals_create', label: 'Créer' },
   { id: 'deals_edit', label: 'Modifier' },
   { id: 'deals_delete', label: 'Supprimer' },
  ],
 },
 {
  name: 'Rapports',
  permissions: [
   { id: 'reports_view', label: 'Voir' },
   { id: 'reports_create', label: 'Créer' },
  ],
 },
 {
  name: 'Paramètres',
  permissions: [
   { id: 'settings_view', label: 'Voir' },
   { id: 'settings_edit', label: 'Modifier' },
  ],
 },
 {
  name: 'Utilisateurs',
  permissions: [
   { id: 'users_invite', label: 'Inviter' },
   { id: 'users_edit_roles', label: 'Modifier rôles' },
  ],
 },
]

const roleBadgeColors: Record<string, string> = {
 Admin: 'bg-[#B42318] dark:bg-[#F87171]',
 Manager: 'bg-[#7C3AED] dark:bg-blue-600',
 Sales: 'bg-[#147A3A] dark:bg-green-600',
 Marketing: 'bg-[#8B5CF6] dark:bg-purple-600',
 Support: 'bg-[#F97316] dark:bg-orange-600',
 Viewer: 'bg-[#9BA0A6] dark:bg-[#8B949E]',
}

export default function RolesPage() {
 const [roles, setRoles] = useState<Role[]>([])
 const [loading, setLoading] = useState(true)
 const [error, setError] = useState<string | null>(null)
 const [selectedRole, setSelectedRole] = useState<Role | null>(null)
 const [expandedGroups, setExpandedGroups] = useState<string[]>(permissionGroups.map((g) => g.name))
 const [isSaving, setIsSaving] = useState(false)
 const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

 const fetchRoles = async () => {
  setLoading(true)
  setError(null)
  try {
   const response = await fetch('/api/roles')
   const data = await response.json()
   if (data.success) {
    setRoles(data.roles)
   } else {
    setError('Erreur lors du chargement des rôles')
   }
  } catch {
   setError('Impossible de charger les rôles')
  } finally {
   setLoading(false)
  }
 }

 useEffect(() => {
  fetchRoles()
 }, [])

 const toggleGroup = (groupName: string) => {
  setExpandedGroups((prev) =>
   prev.includes(groupName)
    ? prev.filter((g) => g !== groupName)
    : [...prev, groupName]
  )
 }

 const togglePermission = (permissionId: string) => {
  if (!selectedRole) return

  setSelectedRole((prev) => {
   if (!prev) return prev
   const hasPermission = prev.permissions.includes(permissionId)
   return {
    ...prev,
    permissions: hasPermission
     ? prev.permissions.filter((p) => p !== permissionId)
     : [...prev.permissions, permissionId],
   }
  })
 }

 const handleSavePermissions = async () => {
  if (!selectedRole) return
  setIsSaving(true)
  setSaveMessage(null)

  try {
   const response = await fetch(`/api/roles/${selectedRole.id}/permissions`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ permissions: selectedRole.permissions }),
   })
   const data = await response.json()

   if (data.success) {
    setRoles((prev) =>
     prev.map((r) => (r.id === selectedRole.id ? selectedRole : r))
    )
    setSaveMessage({ type: 'success', text: 'Permissions enregistrées' })
   } else {
    setSaveMessage({ type: 'error', text: data.message || 'Erreur lors de la sauvegarde' })
   }
  } catch {
   setSaveMessage({ type: 'error', text: 'Erreur de connexion' })
  } finally {
   setIsSaving(false)
   setTimeout(() => setSaveMessage(null), 3000)
  }
 }

 if (loading) {
  return (
   <>
    <SettingsHeader
     title="Rôles et Permissions"
     description="Configurez les niveaux d'accès pour chaque rôle"
     breadcrumbs={[{ label: 'Utilisateurs', href: '/settings/users/members' }]}
    />
    <div className="flex items-center justify-center py-12">
     <div
      className="animate-spin w-6 h-6 border-2 border-[#7C3AED] border-t-transparent rounded-full"
      role="status"
      aria-label="Chargement en cours"
     />
    </div>
   </>
  )
 }

 if (error) {
  return (
   <>
    <SettingsHeader
     title="Rôles et Permissions"
     description="Configurez les niveaux d'accès pour chaque rôle"
     breadcrumbs={[{ label: 'Utilisateurs', href: '/settings/users/members' }]}
    />
    <div className="flex flex-col items-center justify-center py-12 gap-4">
     <AlertCircle className="w-12 h-12 text-red-500" aria-hidden="true" />
     <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">{error}</p>
     <button
      onClick={fetchRoles}
      className="px-4 py-2 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors"
     >
      Réessayer
     </button>
    </div>
   </>
  )
 }

 return (
  <>
   <SettingsHeader
    title="Rôles et Permissions"
    description="Configurez les niveaux d'accès pour chaque rôle"
    breadcrumbs={[{ label: 'Utilisateurs', href: '/settings/users/members' }]}
   />

   <div className="mb-6">
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
     <Shield className="w-3.5 h-3.5" />
     Admin Only
    </span>
   </div>

   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div className="lg:col-span-1 space-y-4">
     <div className="flex items-center justify-between">
      <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] uppercase tracking-wide">
       Rôles
      </h2>
      <button className="inline-flex items-center gap-1 text-sm text-[#7C3AED] dark:text-[#58A6FF] hover:underline">
       <Plus className="w-4 h-4" />
       Créer rôle
      </button>
     </div>

     <div className="space-y-3">
      {roles.map((role) => (
       <button
        key={role.id}
        onClick={() => setSelectedRole(role)}
        className={`w-full text-left rounded-[14px] border p-4 transition-all ${
         selectedRole?.id === role.id
          ? 'border-[#7C3AED] dark:border-[#58A6FF] bg-[#7C3AED]/5 dark:bg-[#58A6FF]/5'
          : 'border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] hover:border-[#7C3AED]/50 dark:hover:border-[#58A6FF]/50'
        }`}
       >
        <div className="flex items-start gap-3">
         <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
           roleBadgeColors[role.name] || 'bg-[#9BA0A6]'
          }`}
         >
          <Shield className="w-5 h-5 text-white" />
         </div>
         <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
           <h3 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
            {role.name}
           </h3>
           {role.isSystem && (
            <span className="text-xs text-[#9BA0A6] dark:text-[#6E7681] uppercase">
             Système
            </span>
           )}
          </div>
          <p className="text-xs text-[#4E525A] dark:text-[#8B949E] mt-0.5 line-clamp-1">
           {role.description}
          </p>
          <div className="flex items-center gap-1 mt-2 text-xs text-[#4E525A] dark:text-[#8B949E]">
           <Users className="w-3.5 h-3.5" />
           {role.userCount} utilisateur{role.userCount > 1 ? 's' : ''}
          </div>
         </div>
        </div>
       </button>
      ))}

      {roles.length === 0 && (
       <div className="text-center py-8 text-sm text-[#4E525A] dark:text-[#8B949E]">
        Aucun rôle configuré
       </div>
      )}
     </div>
    </div>

    <div className="lg:col-span-2">
     {selectedRole ? (
      <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] overflow-hidden">
       <div className="flex items-center justify-between p-4 border-b border-[#E2E4E6] dark:border-[#30363D]">
        <div className="flex items-center gap-3">
         <div
          className={`w-10 h-10 rounded-full flex items-center justify-center ${
           roleBadgeColors[selectedRole.name] || 'bg-[#9BA0A6]'
          }`}
         >
          <Shield className="w-5 h-5 text-white" />
         </div>
         <div>
          <h2 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3]">
           {selectedRole.name}
          </h2>
          <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
           {selectedRole.description}
          </p>
         </div>
        </div>
        <div className="flex items-center gap-3">
         {saveMessage && (
          <span
           className={`text-sm ${
            saveMessage.type === 'success' ? 'text-[#147A3A]' : 'text-[#B42318]'
           }`}
          >
           {saveMessage.text}
          </span>
         )}
         <SaveButton onClick={handleSavePermissions} disabled={isSaving}>
          {isSaving ? 'Enregistrement...' : 'Enregistrer'}
         </SaveButton>
        </div>
       </div>

       <div className="divide-y divide-[#E2E4E6] dark:divide-[#30363D]">
        {permissionGroups.map((group) => (
         <div key={group.name}>
          <button
           onClick={() => toggleGroup(group.name)}
           className="w-full flex items-center justify-between p-4 hover:bg-[#F8F9FA] dark:hover:bg-[#21262D]/50 transition-colors"
          >
           <span className="text-sm font-medium text-[#0D0F14] dark:text-[#E6EDF3]">
            {group.name}
           </span>
           {expandedGroups.includes(group.name) ? (
            <ChevronUp className="w-4 h-4 text-[#9BA0A6]" />
           ) : (
            <ChevronDown className="w-4 h-4 text-[#9BA0A6]" />
           )}
          </button>

          {expandedGroups.includes(group.name) && (
           <div className="px-4 pb-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {group.permissions.map((permission) => (
             <AnimatedCheckbox
              key={permission.id}
              id={`${selectedRole.id}-${permission.id}`}
              checked={selectedRole.permissions.includes(permission.id)}
              onChange={() => togglePermission(permission.id)}
              label={permission.label}
             />
            ))}
           </div>
          )}
         </div>
        ))}
       </div>
      </div>
     ) : (
      <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] p-12 text-center">
       <Shield className="w-12 h-12 mx-auto text-[#9BA0A6] dark:text-[#6E7681] mb-4" />
       <h3 className="text-lg font-semibold text-[#0D0F14] dark:text-[#E6EDF3] mb-2">
        Sélectionnez un rôle
       </h3>
       <p className="text-sm text-[#4E525A] dark:text-[#8B949E]">
        Choisissez un rôle dans la liste pour configurer ses permissions
       </p>
      </div>
     )}
    </div>
   </div>
  </>
 )
}
