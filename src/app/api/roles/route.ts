import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organization_id')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    // Fetch roles with user count
    const { data: roles, error: fetchError } = await supabase
      .from('roles')
      .select(`
        id,
        code,
        name,
        description,
        is_system,
        hierarchy_level,
        user_count:profiles(count)
      `)
      .eq('organization_id', profile.organization_id)
      .order('hierarchy_level', { ascending: true })

    if (fetchError) {
      return NextResponse.json(
        { success: false, message: 'Erreur lors de la recuperation des roles' },
        { status: 500 }
      )
    }

    // Fetch permissions for each role
    const roleIds = (roles || []).map((r) => r.id)

    const { data: rolePermissions } = await supabase
      .from('role_permissions')
      .select('role_id, permission:permissions(code)')
      .in('role_id', roleIds.length > 0 ? roleIds : [-1])

    // Build permissions map per role
    const permissionsMap: Record<number, string[]> = {}
    for (const rp of rolePermissions || []) {
      const permCode = Array.isArray(rp.permission)
        ? rp.permission[0]?.code
        : (rp.permission as { code: string } | null)?.code
      if (permCode) {
        if (!permissionsMap[rp.role_id]) {
          permissionsMap[rp.role_id] = []
        }
        permissionsMap[rp.role_id].push(permCode)
      }
    }

    // Transform roles
    const transformedRoles = (roles || []).map((role) => ({
      id: String(role.id),
      name: role.name,
      code: role.code,
      description: role.description || '',
      userCount: Array.isArray(role.user_count)
        ? role.user_count[0]?.count || 0
        : 0,
      isSystem: role.is_system,
      permissions: permissionsMap[role.id] || [],
    }))

    return NextResponse.json({
      success: true,
      roles: transformedRoles,
    })
  } catch (error: unknown) {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
