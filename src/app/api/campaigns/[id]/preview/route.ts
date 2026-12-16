import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

// Token placeholders for preview when no contact is provided
// Format matches CampaignEditor: {token_name}
const PLACEHOLDER_VALUES: Record<string, string> = {
  '{first_name}': 'Jean',
  '{last_name}': 'Dupont',
  '{email}': 'jean.dupont@example.com',
  '{company}': 'Entreprise Exemple',
  '{phone}': '+33 1 23 45 67 89',
  '{position}': 'Directeur Commercial',
  '{city}': 'Paris',
  '{country}': 'France',
  '{prenom}': 'Jean',
  '{nom}': 'Dupont',
  '{entreprise}': 'Entreprise Exemple',
  '{telephone}': '+33 1 23 45 67 89',
  '{poste}': 'Directeur Commercial',
  '{ville}': 'Paris',
  '{pays}': 'France',
}

// Helper to parse campaign ID (supports numeric id or uuid)
function parseIdParam(id: string): { type: 'id' | 'uuid'; value: string | number } {
  const numericId = parseInt(id, 10)
  if (!isNaN(numericId) && numericId > 0) {
    return { type: 'id', value: numericId }
  }
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  if (uuidRegex.test(id)) {
    return { type: 'uuid', value: id }
  }
  return { type: 'id', value: -1 }
}

// Replace tokens in text with actual values
// Uses callback to avoid $ being treated as special replacement pattern
function replaceTokens(text: string, values: Record<string, string>): string {
  let result = text
  for (const [token, value] of Object.entries(values)) {
    result = result.replace(new RegExp(token.replace(/[{}]/g, '\\$&'), 'g'), () => value)
  }
  return result
}

interface RouteContext {
  params: Promise<{ id: string }>
}

// POST - Generate preview HTML with tokens replaced
export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const supabase = await createClient()
    const { id } = await context.params

    // Auth check
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ success: false, message: 'Non authentifie' }, { status: 401 })
    }

    // Get organization_id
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

    // Parse ID
    const parsed = parseIdParam(id)
    if (parsed.value === -1) {
      return NextResponse.json(
        { success: false, message: 'Identifiant de campagne invalide' },
        { status: 400 }
      )
    }

    // Get campaign
    let campaignQuery = supabase
      .from('campaigns')
      .select('id, subject, body')
      .eq('organization_id', profile.organization_id)

    if (parsed.type === 'id') {
      campaignQuery = campaignQuery.eq('id', parsed.value)
    } else {
      campaignQuery = campaignQuery.eq('uuid', parsed.value)
    }

    const { data: campaign, error: campaignError } = await campaignQuery.single()

    if (campaignError || !campaign) {
      return NextResponse.json(
        { success: false, message: 'Campagne non trouvee' },
        { status: 404 }
      )
    }

    // Parse request body
    const body = await request.json().catch(() => ({}))
    const contactId = body?.contact_id

    let tokenValues = { ...PLACEHOLDER_VALUES }

    // If contact_id provided, fetch contact data
    if (contactId && typeof contactId === 'number') {
      const { data: contact } = await supabase
        .from('contacts')
        .select('first_name, last_name, email, phone, company, position, city, country')
        .eq('id', contactId)
        .eq('organization_id', profile.organization_id)
        .single()

      if (contact) {
        tokenValues = {
          '{first_name}': contact.first_name || PLACEHOLDER_VALUES['{first_name}'],
          '{last_name}': contact.last_name || PLACEHOLDER_VALUES['{last_name}'],
          '{email}': contact.email || PLACEHOLDER_VALUES['{email}'],
          '{company}': contact.company || PLACEHOLDER_VALUES['{company}'],
          '{phone}': contact.phone || PLACEHOLDER_VALUES['{phone}'],
          '{position}': contact.position || PLACEHOLDER_VALUES['{position}'],
          '{city}': contact.city || PLACEHOLDER_VALUES['{city}'],
          '{country}': contact.country || PLACEHOLDER_VALUES['{country}'],
          '{prenom}': contact.first_name || PLACEHOLDER_VALUES['{prenom}'],
          '{nom}': contact.last_name || PLACEHOLDER_VALUES['{nom}'],
          '{entreprise}': contact.company || PLACEHOLDER_VALUES['{entreprise}'],
          '{telephone}': contact.phone || PLACEHOLDER_VALUES['{telephone}'],
          '{poste}': contact.position || PLACEHOLDER_VALUES['{poste}'],
          '{ville}': contact.city || PLACEHOLDER_VALUES['{ville}'],
          '{pays}': contact.country || PLACEHOLDER_VALUES['{pays}'],
        }
      }
    }

    // Replace tokens in subject and body
    const previewSubject = campaign.subject ? replaceTokens(campaign.subject, tokenValues) : ''
    const previewBody = campaign.body ? replaceTokens(campaign.body, tokenValues) : ''

    // Generate preview HTML
    const previewHtml = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(previewSubject)}</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
    }
    .email-header {
      border-bottom: 1px solid #e2e4e6;
      padding-bottom: 16px;
      margin-bottom: 20px;
    }
    .subject {
      font-size: 18px;
      font-weight: 600;
      color: #0d0f14;
    }
    .email-body {
      white-space: pre-wrap;
    }
  </style>
</head>
<body>
  <div class="email-header">
    <div class="subject">${escapeHtml(previewSubject)}</div>
  </div>
  <div class="email-body">${escapeHtml(previewBody)}</div>
</body>
</html>
    `.trim()

    return NextResponse.json({
      success: true,
      preview: {
        subject: previewSubject,
        body: previewBody,
        html: previewHtml,
        usedPlaceholders: !contactId,
      },
    })
  } catch {
    return NextResponse.json({ success: false, message: 'Erreur serveur' }, { status: 500 })
  }
}
