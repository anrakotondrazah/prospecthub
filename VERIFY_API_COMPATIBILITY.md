# Verification API Compatibility

**Date:** 2026-11-29
**Agent:** API Integration Specialist

## Resume

| Statut | Nombre |
|--------|--------|
| Endpoints OK | 5 |
| Endpoints MANQUANTS | 15 |
| Formats INCOMPATIBLES | 2 |

---

## Endpoints EXISTANTS et COMPATIBLES

| Endpoint | Methode | Utilise par | Status |
|----------|---------|-------------|--------|
| `/api/settings/preferences` | GET | account/preferences, account/notifications, account/regional, SettingsClient | OK |
| `/api/settings/preferences` | PATCH | account/preferences, account/notifications, account/regional, SettingsClient | OK |
| `/api/settings/profile` | GET | account/profile | OK |
| `/api/settings/profile` | PATCH | account/profile | OK |
| `/api/members` | GET | users/members, SettingsClient | OK |
| `/api/members` | POST | users/members (invite) | OK - Invite via meme endpoint |
| `/api/teams` | GET | users/teams, SettingsClient | OK |
| `/api/teams` | POST | users/teams (create) | OK |
| `/api/settings/security` | POST | account/security (change password) | OK |

---

## Endpoints MANQUANTS (a creer)

| Endpoint | Methode | Utilise par | Action requise |
|----------|---------|-------------|----------------|
| `/api/settings/billing` | GET | billing/subscription | Creer route.ts avec GET |
| `/api/settings/properties/stats` | GET | data/properties | Creer route.ts avec GET |
| `/api/settings/api-keys` | GET | integrations/api-keys | Creer route.ts avec GET, POST |
| `/api/settings/api-keys` | POST | integrations/api-keys | Creer dans meme route.ts |
| `/api/settings/api-keys/[id]` | DELETE | integrations/api-keys | Creer [id]/route.ts avec DELETE |
| `/api/settings/webhooks` | GET | integrations/api-keys | Creer route.ts avec GET, POST |
| `/api/settings/webhooks` | POST | integrations/api-keys | Creer dans meme route.ts |
| `/api/settings/webhooks/[id]` | DELETE | integrations/api-keys | Creer [id]/route.ts avec DELETE |
| `/api/settings/branding` | GET | organization/branding | Creer route.ts avec GET, POST |
| `/api/settings/branding` | POST | organization/branding | Creer dans meme route.ts |
| `/api/settings/organization` | GET | organization/general | Creer route.ts avec GET, POST |
| `/api/settings/organization` | POST | organization/general | Creer dans meme route.ts |
| `/api/settings/security/2fa` | POST | security/2fa | Creer route.ts avec POST |
| `/api/settings/security/2fa/reminders` | POST | security/2fa | Creer reminders/route.ts avec POST |
| `/api/settings/security/ip-restrictions` | POST | security/ip-restrictions | Creer route.ts avec POST |
| `/api/settings/security/login` | POST | security/login | Creer route.ts avec POST |
| `/api/settings/security/privacy` | POST | security/privacy | Creer route.ts avec POST |
| `/api/settings/security/sso` | POST | security/sso | Creer route.ts avec POST |
| `/api/settings/security/sso/test` | POST | security/sso | Creer test/route.ts avec POST |

---

## Endpoints avec FORMAT INCOMPATIBLE

| Endpoint | Probleme | Fix suggere |
|----------|----------|-------------|
| `/api/settings/security` | Frontend fait GET pour charger twoFactorEnabled et sessions, mais API n'a que POST | Ajouter handler GET dans route.ts existant |
| `/api/members/invite` | Frontend appelle `/api/members/invite` mais l'API attend POST sur `/api/members` | Frontend doit appeler `/api/members` avec POST, OU creer `/api/members/invite/route.ts` |

---

## Details des formats attendus

### 1. `/api/settings/security` - GET manquant

**Frontend attend (account/security/page.tsx L41-46):**
```typescript
{
  success: boolean
  twoFactorEnabled: boolean
  sessions: Session[]  // {id, device, browser, location, lastActive, isCurrent}
}
```

**API actuelle:** POST uniquement (change_password, get_sessions, revoke_session)

**Fix:** Ajouter GET handler:
```typescript
export async function GET() {
  return NextResponse.json({
    success: true,
    twoFactorEnabled: false, // A implementer
    sessions: []  // A implementer
  })
}
```

### 2. `/api/members/invite` - Endpoint different

**Frontend appelle (users/members/page.tsx L318):**
```typescript
fetch('/api/members/invite', {
  method: 'POST',
  body: JSON.stringify({ email, role_id, first_name, last_name })
})
```

**API actuelle:** `/api/members` POST accepte ces champs mais le frontend appelle `/api/members/invite`

**Fix:** Soit modifier le frontend pour appeler `/api/members`, soit creer `/api/members/invite/route.ts` qui redirige vers la logique existante.

---

## Structure des fichiers API a creer

```
src/app/api/
  settings/
    billing/
      route.ts                    # GET
    organization/
      route.ts                    # GET, POST
    branding/
      route.ts                    # GET, POST
    api-keys/
      route.ts                    # GET, POST
      [id]/
        route.ts                  # DELETE
    webhooks/
      route.ts                    # GET, POST
      [id]/
        route.ts                  # DELETE
    properties/
      stats/
        route.ts                  # GET
    security/
      route.ts                    # Modifier: Ajouter GET
      2fa/
        route.ts                  # POST
        reminders/
          route.ts                # POST
      ip-restrictions/
        route.ts                  # POST
      login/
        route.ts                  # POST
      privacy/
        route.ts                  # POST
      sso/
        route.ts                  # POST
        test/
          route.ts                # POST
  members/
    invite/
      route.ts                    # POST (optionnel, peut etre corrige cote frontend)
```

---

## VERDICT

- **5 endpoints OK** (preferences GET/PATCH, profile GET/PATCH, members GET/POST, teams GET/POST, security POST)
- **15 endpoints manquants** (billing, organization, branding, api-keys, webhooks, properties/stats, security/*)
- **2 formats incompatibles** (security GET manquant, members/invite path incorrect)

### Priorite de correction

1. **CRITIQUE:** Ajouter GET a `/api/settings/security` - Page security bloquee
2. **HAUTE:** Creer `/api/settings/organization` et `/api/settings/branding` - Pages organisation non fonctionnelles
3. **HAUTE:** Creer `/api/settings/billing` - Page facturation non fonctionnelle
4. **MOYENNE:** Creer `/api/settings/api-keys` et `/api/settings/webhooks` - Integrations non fonctionnelles
5. **BASSE:** Endpoints security/* (2fa, sso, etc.) - Fonctionnalites avancees
