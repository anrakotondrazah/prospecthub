import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

interface RouteParams {
  params: Promise<{ id: string }>
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id: roleId } = await params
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
      .select('organization_id, role:roles(code)')
      .eq('id', user.id)
      .single()

    if (profileError || !profile?.organization_id) {
      return NextResponse.json(
        { success: false, message: 'Organisation non trouvee' },
        { status: 400 }
      )
    }

    const roleData = profile.role as { code: string } | { code: string }[] | null
    const roleCode = Array.isArray(roleData) ? roleData[0]?.code : roleData?.code
    if (roleCode !== 'admin' && roleCode !== 'owner') {
      return NextResponse.json(
        { success: false, message: 'Acces refuse - seuls les admins peuvent modifier les permissions' },
        { status: 403 }
      )
    }

    const { data: role, error: roleError } = await supabase
      .from('roles')
      .select('id')
      .eq('id', parseInt(roleId, 10))
      .eq('organization_id', profile.organization_id)
      .single()

    if (roleError || !role) {
      return NextResponse.json(
        { success: false, message: 'Role non trouve' },
        { status: 404 }
      )
    }

    const body = await request.json()
    const permissionCodes: string[] = body.permissions || []

    const { data: permissions } = await supabase
      .from('permissions')
      .select('id, code')
      .in('code', permissionCodes.length > 0 ? permissionCodes : ['__none__'])

    const permissionIds = (permissions || []).map((p) => p.id)

    await supabase
      .from('role_permissions')
      .delete()
      .eq('role_id', parseInt(roleId, 10))

    if (permissionIds.length > 0) {
      const inserts = permissionIds.map((permId) => ({
        role_id: parseInt(roleId, 10),
        permission_id: permId,
      }))

      const { error: insertError } = await supabase
        .from('role_permissions')
        .insert(inserts)

      if (insertError) {
        return NextResponse.json(
          { success: false, message: 'Erreur lors de la mise a jour des permissions' },
          { status: 500 }
        )
      }
    }

    return NextResponse.json({ success: true, message: 'Permissions mises a jour' })
  } catch (error: unknown) {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
