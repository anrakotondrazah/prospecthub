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

    const orgId = profile.organization_id

    // Get subscription with plan
    const { data: subscription } = await supabase
      .from('subscriptions')
      .select(`
        *,
        plan:plans(*)
      `)
      .eq('organization_id', orgId)
      .single()

    // Get usage counts
    const [
      { count: usersCount },
      { count: contactsCount },
      { count: emailsCount }
    ] = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('organization_id', orgId),
      supabase.from('leads').select('*', { count: 'exact', head: true }).eq('organization_id', orgId),
      supabase.from('activities').select('*', { count: 'exact', head: true }).eq('organization_id', orgId).eq('type', 'email')
    ])

    // Get storage usage (placeholder - would need Supabase storage API)
    const storageUsedGb = 0.5

    // Build response
    const plan = subscription?.plan || { name: 'Free', price_monthly: 0 }
    const limits = subscription?.plan?.limits || {
      users: 1,
      contacts: 100,
      emails_per_month: 50,
      storage_gb: 0.5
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
          current: usersCount || 0,
          max: limits.users === -1 ? Infinity : limits.users,
          unit: 'utilisateurs'
        },
        {
          name: 'Contacts',
          current: contactsCount || 0,
          max: limits.contacts === -1 ? Infinity : limits.contacts,
          unit: 'contacts'
        },
        {
          name: 'Emails/mois',
          current: emailsCount || 0,
          max: limits.emails_per_month === -1 ? Infinity : limits.emails_per_month,
          unit: 'emails'
        },
        {
          name: 'Stockage',
          current: storageUsedGb,
          max: limits.storage_gb === -1 ? Infinity : limits.storage_gb,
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
  } catch (error) {
    console.error('Billing API error:', error)
    return NextResponse.json({ success: false, error: 'Erreur serveur' }, { status: 500 })
  }
}
