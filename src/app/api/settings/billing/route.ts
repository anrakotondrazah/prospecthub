import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, error: 'Non authentifie' }, { status: 401 })
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('organization_id, role:roles(code)')
      .eq('id', user.id)
      .single()

    if (!profile?.organization_id) {
      return NextResponse.json({ success: false, error: 'Organisation non trouvee' }, { status: 404 })
    }

    // Check admin role
    const role = profile.role as { code: string } | { code: string }[] | null
    const roleCode = Array.isArray(role) ? role[0]?.code : role?.code
    if (!roleCode || !['admin', 'super_admin'].includes(roleCode)) {
      return NextResponse.json({ success: false, error: 'Acces refuse - role admin requis' }, { status: 403 })
    }

    const orgId = profile.organization_id

    // Get subscription with plan (handle errors)
    // Uses existing subscription_plans table from migration 001
    const { data: subscription, error: subscriptionError } = await supabase
      .from('subscriptions')
      .select(`
        *,
        plan:subscription_plans(*)
      `)
      .eq('organization_id', orgId)
      .neq('status', 'canceled')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    if (subscriptionError) {
      console.error('Subscription query error:', { message: subscriptionError.message, code: subscriptionError.code })
      return NextResponse.json({ success: false, error: 'Erreur lors du chargement de l\'abonnement' }, { status: 500 })
    }

    // Get current month start for email usage
    const monthStart = new Date()
    monthStart.setDate(1)
    monthStart.setHours(0, 0, 0, 0)

    // Get usage counts (handle errors)
    const [usersResult, contactsResult, emailsResult] = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('organization_id', orgId),
      supabase.from('leads').select('*', { count: 'exact', head: true }).eq('organization_id', orgId),
      supabase.from('activities')
        .select('*', { count: 'exact', head: true })
        .eq('organization_id', orgId)
        .eq('type', 'email')
        .gte('created_at', monthStart.toISOString()) // Only current month emails
    ])

    if (usersResult.error || contactsResult.error || emailsResult.error) {
      console.error('Usage query errors:', {
        users: usersResult.error?.message,
        contacts: contactsResult.error?.message,
        emails: emailsResult.error?.message
      })
    }

    // Storage: 0 until real Supabase storage API is integrated
    const storageUsedGb = 0

    // Build response with fallback to Free plan
    // subscription_plans uses max_users/max_leads/max_emails_month columns
    // or limits JSONB if populated by migration 021
    const plan = subscription?.plan || { name: 'Free', price_monthly: 0 }
    const planData = subscription?.plan as Record<string, unknown> | null

    // Try limits JSONB first, fallback to individual columns
    // Check if limits is a non-empty object (empty {} is truthy but useless)
    const limitsJson = planData?.limits as Record<string, number> | null
    const hasValidLimits = limitsJson && Object.keys(limitsJson).length > 0

    const defaultLimits = {
      users: (planData?.max_users as number) || 1,
      contacts: (planData?.max_leads as number) || 100,
      emails_per_month: (planData?.max_emails_month as number) || 50,
      storage_gb: 0.5
    }

    // Use JSONB limits if present and non-empty, else fallback per field
    const limits = {
      users: hasValidLimits && limitsJson.users !== undefined ? limitsJson.users : defaultLimits.users,
      contacts: hasValidLimits && limitsJson.contacts !== undefined ? limitsJson.contacts : defaultLimits.contacts,
      emails_per_month: hasValidLimits && limitsJson.emails_per_month !== undefined ? limitsJson.emails_per_month : defaultLimits.emails_per_month,
      storage_gb: hasValidLimits && limitsJson.storage_gb !== undefined ? limitsJson.storage_gb : defaultLimits.storage_gb
    }

    // Helper to convert -1 (unlimited) to a large displayable number for JSON
    // JSON.stringify converts Infinity to null which breaks frontend
    const formatLimit = (value: number): number => {
      if (value === -1) return 999999 // Unlimited represented as large number
      return value
    }

    return NextResponse.json({
      success: true,
      plan: {
        name: plan.name,
        price: plan.price_monthly,
        renewalDate: subscription?.current_period_end
          ? new Date(subscription.current_period_end).toLocaleDateString('fr-FR')
          : '-',
        billingCycle: subscription?.billing_cycle || 'mensuel',
        status: subscription?.status || 'active'
      },
      limits: [
        {
          name: 'Utilisateurs',
          current: usersResult.count || 0,
          max: formatLimit(limits.users),
          unlimited: limits.users === -1,
          unit: 'utilisateurs'
        },
        {
          name: 'Contacts',
          current: contactsResult.count || 0,
          max: formatLimit(limits.contacts),
          unlimited: limits.contacts === -1,
          unit: 'contacts'
        },
        {
          name: 'Emails/mois',
          current: emailsResult.count || 0,
          max: formatLimit(limits.emails_per_month),
          unlimited: limits.emails_per_month === -1,
          unit: 'emails'
        },
        {
          name: 'Stockage',
          current: storageUsedGb,
          max: formatLimit(limits.storage_gb),
          unlimited: limits.storage_gb === -1,
          unit: 'Go'
        }
      ],
      subscription: subscription ? {
        id: subscription.id,
        status: subscription.status,
        cancelAtPeriodEnd: subscription.cancel_at_period_end,
        trialEnd: subscription.trial_end
      } : null
    })
  } catch (error: unknown) {
    console.error('Billing API error:', { message: error instanceof Error ? error.message : 'Unknown error' })
    return NextResponse.json({ success: false, error: 'Erreur serveur' }, { status: 500 })
  }
}
