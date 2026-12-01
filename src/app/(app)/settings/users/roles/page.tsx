'use client'

import { useState } from 'react'
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { FillButton, SaveButton, AnimatedCheckbox } from '@/components/ui/buttons'
import {
  Shield,
  Users,
  Plus,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'

// Types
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

// Permission groups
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

// Mock roles with their permissions
const mockRoles: Role[] = [
  {
    id: '1',
    name: 'Admin',
    description: 'Accès complet à toutes les fonctionnalités',
    userCount: 2,
    isSystem: true,
    permissions: permissionGroups.flatMap((g) => g.permissions.map((p) => p.id)),
  },
  {
    id: '2',
    name: 'Manager',
    description: 'Gestion des équipes et supervision',
    userCount: 3,
    isSystem: true,
    permissions: [
      'contacts_view', 'contacts_create', 'contacts_edit', 'contacts_export',
      'deals_view', 'deals_create', 'deals_edit',
      'reports_view', 'reports_create',
      'settings_view',
      'users_invite',
    ],
  },
  {
    id: '3',
    name: 'Sales',
    description: 'Gestion des prospects et deals',
    userCount: 8,
    isSystem: true,
    permissions: [
      'contacts_view', 'contacts_create', 'contacts_edit',
      'deals_view', 'deals_create', 'deals_edit',
      'reports_view',
    ],
  },
  {
    id: '4',
    name: 'Marketing',
    description: 'Campagnes et analyses',
    userCount: 4,
    isSystem: true,
    permissions: [
      'contacts_view', 'contacts_create', 'contacts_export',
      'reports_view', 'reports_create',
    ],
  },
  {
    id: '5',
    name: 'Support',
    description: 'Assistance client et tickets',
    userCount: 5,
    isSystem: true,
    permissions: [
      'contacts_view', 'contacts_edit',
      'deals_view',
    ],
  },
  {
    id: '6',
    name: 'Viewer',
    description: 'Accès en lecture seule',
    userCount: 10,
    isSystem: true,
    permissions: [
      'contacts_view',
      'deals_view',
      'reports_view',
    ],
  },
]

// Role badge colors
const roleBadgeColors: Record<string, string> = {
  Admin: 'bg-[#B42318] dark:bg-[#F87171]',
  Manager: 'bg-[#7C3AED] dark:bg-[#58A6FF] dark:bg-blue-600',
  Sales: 'bg-[#147A3A] dark:bg-[#4ADE80] dark:bg-green-600',
  Marketing: 'bg-[#8B5CF6] dark:bg-[#A78BFA] dark:bg-purple-600',
  Support: 'bg-[#F97316] dark:bg-[#FB923C] dark:bg-orange-600',
  Viewer: 'bg-[#9BA0A6] dark:bg-[#8B949E]',
}

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>(mockRoles)
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [expandedGroups, setExpandedGroups] = useState<string[]>(permissionGroups.map((g) => g.name))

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

  const handleSavePermissions = () => {
    if (!selectedRole) return
    setRoles((prev) =>
      prev.map((r) => (r.id === selectedRole.id ? selectedRole : r))
    )
    // TODO: API call to save permissions
    console.log('Saving permissions for role:', selectedRole.name, selectedRole.permissions)
  }

  return (
    <>
      <SettingsHeader
        title="Roles et Permissions"
        description="Configurez les niveaux d'accès pour chaque rôle"
        breadcrumbs={[{ label: 'Utilisateurs', href: '/settings/users/members' }]}
      />

      {/* Admin Only Badge */}
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
          <Shield className="w-3.5 h-3.5" />
          Admin Only
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Roles List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#0D0F14] dark:text-[#E6EDF3] uppercase tracking-wide">
              Roles
            </h2>
            <button className="inline-flex items-center gap-1 text-sm text-[#7C3AED] dark:text-[#58A6FF] hover:underline">
              <Plus className="w-4 h-4" />
              Créer role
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
                        <span className="text-[10px] text-[#9BA0A6] dark:text-[#6E7681] uppercase">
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
          </div>
        </div>

        {/* Permissions Panel */}
        <div className="lg:col-span-2">
          {selectedRole ? (
            <div className="rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22] overflow-hidden">
              {/* Header */}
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
                <SaveButton onClick={handleSavePermissions}>
                  Enregistrer
                </SaveButton>
              </div>

              {/* Permission Groups */}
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
