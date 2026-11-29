# QA AUDIT REPORT - Settings Refactor

**Date:** 2026-11-29
**Auditeur:** QA Senior / Testeur Integration
**Scope:** 4 pages critiques utilisant des APIs existantes
**Reference:** Ancien SettingsClient.tsx (873 lignes)

---

## RESUME EXECUTIF

| Page | Statut | Bugs Critiques | Bugs Majeurs | Alertes |
|------|--------|----------------|--------------|---------|
| notifications/page.tsx | ECHEC | 2 | 1 | 0 |
| security/page.tsx | OK | 0 | 0 | 1 |
| members/page.tsx | ECHEC | 3 | 0 | 0 |
| teams/page.tsx | ECHEC | 3 | 0 | 0 |

**VERDICT GLOBAL:** 3 pages sur 4 ont des bugs CRITIQUES qui casseront l'application en production.

---

## 1. NOTIFICATIONS PAGE

**Fichier:** `src/app/(app)/settings/account/notifications/page.tsx`

### BUG CRITIQUE #1 - Structure de donnees incompatible

**Severite:** CRITIQUE
**Ligne:** 125-127

**Ancien code (SettingsClient.tsx L93-99):**
```typescript
if (data.success && data.settings?.notifications) {
  setNotifications({
    emailNewLead: data.settings.notifications.email_new_lead ?? true,
    emailWeeklyReport: data.settings.notifications.email_weekly_report ?? false,
    emailTaskReminder: data.settings.notifications.email_task_reminder ?? true,
    browserNotifications: data.settings.notifications.browser ?? false,
  })
}
```

**Nouveau code (notifications/page.tsx L124-127):**
```typescript
if (data.success && data.settings?.notifications_advanced) {
  setSettings({ ...defaultSettings, ...data.settings.notifications_advanced })
}
```

**Probleme:** Le nouveau code attend `data.settings.notifications_advanced` alors que l'API retourne `data.settings.notifications`. Les preferences ne seront JAMAIS chargees.

**Correction requise:**
```typescript
// Ligne 124-127 - REMPLACER PAR:
if (data.success && data.settings?.notifications) {
  setSettings({
    // Mapper les anciens champs vers les nouveaux
    prospects_email: data.settings.notifications.email_new_lead ?? true,
    tasks_email: data.settings.notifications.email_task_reminder ?? true,
    reports_email: data.settings.notifications.email_weekly_report ?? false,
    // ... ou revenir a la structure simple de l'ancien
  })
}
```

---

### BUG CRITIQUE #2 - Format de sauvegarde incompatible

**Severite:** CRITIQUE
**Ligne:** 152-155

**Ancien code (SettingsClient.tsx L237-247):**
```typescript
body: JSON.stringify({
  notifications: {
    email_new_lead: notifications.emailNewLead,
    email_weekly_report: notifications.emailWeeklyReport,
    email_task_reminder: notifications.emailTaskReminder,
    browser: notifications.browserNotifications,
  },
}),
```

**Nouveau code (notifications/page.tsx L152-155):**
```typescript
body: JSON.stringify({
  notifications_advanced: settings,
}),
```

**Probleme:** L'API attend `notifications` avec 4 champs specifiques. Le nouveau code envoie `notifications_advanced` avec 12 champs. La sauvegarde echouera ou sera ignoree.

**Correction requise:**
```typescript
// Ligne 152-155 - REMPLACER PAR:
body: JSON.stringify({
  notifications: {
    email_new_lead: settings.prospects_email,
    email_weekly_report: settings.reports_email,
    email_task_reminder: settings.tasks_email,
    browser: settings.prospects_desktop || settings.tasks_desktop,
  },
}),
```

---

### BUG MAJEUR #3 - Structure de donnees differente

**Severite:** MAJEUR
**Ligne:** 7-39

**Ancien code - 4 toggles:**
- emailNewLead (Nouveaux leads)
- emailWeeklyReport (Rapport hebdomadaire)
- emailTaskReminder (Rappels de taches)
- browserNotifications (Notifications navigateur)

**Nouveau code - 12 toggles organises en matrice:**
- prospects_email, prospects_desktop, prospects_app
- tasks_email, tasks_desktop, tasks_app
- team_email, team_desktop, team_app
- reports_email, reports_desktop, reports_app

**Probleme:** L'UI a ete completement redesignee mais l'API n'a pas ete mise a jour. Il faut soit:
1. Revenir aux 4 toggles de l'ancien code
2. Mettre a jour l'API pour supporter la nouvelle structure

**Recommendation:** Option 1 (revenir aux 4 toggles) car c'est la solution la moins risquee.

---

## 2. SECURITY PAGE

**Fichier:** `src/app/(app)/settings/account/security/page.tsx`

### STATUT: OK

La logique de changement de mot de passe est IDENTIQUE a l'ancien code:
- Meme endpoint: POST `/api/settings/security`
- Meme format: `{ action: 'change_password', currentPassword, newPassword }`
- Meme validation: 8 caracteres minimum, confirmation match
- Memes messages d'erreur
- Meme timeout: 5000ms
- Reset form apres succes

**Code compare (identique):**

Ancien (L264-285):
```typescript
const response = await fetch('/api/settings/security', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    action: 'change_password',
    currentPassword: passwordForm.currentPassword,
    newPassword: passwordForm.newPassword,
  }),
})
```

Nouveau (L104-113):
```typescript
const response = await fetch('/api/settings/security', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    action: 'change_password',
    currentPassword: passwordForm.currentPassword,
    newPassword: passwordForm.newPassword,
  }),
})
```

---

### ALERTE #1 - GET au mount peut echouer

**Severite:** ALERTE (non bloquant)
**Ligne:** 36-86

**Probleme:** Le nouveau code fait un GET vers `/api/settings/security` au mount pour charger les sessions. L'ancien code ne faisait pas ce GET. Si l'API ne supporte pas GET, ca generera une erreur 405 (silencieuse grace au try/catch).

**Impact:** Faible - le code gere deja l'erreur avec des valeurs par defaut.

**Code concerne:**
```typescript
useEffect(() => {
  async function loadSecurityData() {
    // ...
    const response = await fetch('/api/settings/security')
    // Si l'API ne supporte pas GET, retourne 404/405
    // Le code gere avec des valeurs par defaut - OK
  }
  loadSecurityData()
}, [])
```

---

## 3. MEMBERS PAGE

**Fichier:** `src/app/(app)/settings/users/members/page.tsx`

### BUG CRITIQUE #1 - Aucun appel API

**Severite:** CRITIQUE
**Ligne:** 63

**Ancien code (SettingsClient.tsx L140-150):**
```typescript
const [membersRes, teamsRes] = await Promise.all([
  fetch('/api/members'),
  fetch('/api/teams'),
])

if (membersRes.ok) {
  const membersData = await membersRes.json()
  if (membersData.success) {
    setMembers(membersData.members || [])
    setIsOwner(membersData.currentUserIsOwner || false)
  }
}
```

**Nouveau code (members/page.tsx L63):**
```typescript
const [members] = useState<Member[]>(mockMembers)
```

**Probleme:** Le nouveau code utilise des donnees MOCK hardcodees au lieu d'appeler l'API `/api/members`. Les vrais membres ne seront JAMAIS affiches.

**Correction requise:**
```typescript
// AJOUTER un useEffect pour charger les membres:
const [members, setMembers] = useState<Member[]>([])
const [isLoading, setIsLoading] = useState(true)
const [isOwner, setIsOwner] = useState(false)

useEffect(() => {
  async function loadMembers() {
    setIsLoading(true)
    try {
      const response = await fetch('/api/members')
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setMembers(data.members || [])
          setIsOwner(data.currentUserIsOwner || false)
        }
      }
    } catch (error) {
      console.error('Failed to load members:', error)
    } finally {
      setIsLoading(false)
    }
  }
  loadMembers()
}, [])
```

---

### BUG CRITIQUE #2 - Structure de donnees incompatible

**Severite:** CRITIQUE
**Ligne:** 19-27

**Structure API (SettingsClient.tsx L62-71):**
```typescript
interface Member {
  id: string
  first_name: string | null
  last_name: string | null
  avatar_url: string | null
  job_title: string | null
  is_owner: boolean
  is_active: boolean
  role: { id: number; code: string; name: string } | null
}
```

**Structure nouveau code (members/page.tsx L19-27):**
```typescript
interface Member {
  id: string
  name: string              // DIFFERENT: pas first_name/last_name
  email: string             // DIFFERENT: pas dans l'API
  role: 'Admin' | 'Manager' | 'Sales' | 'Marketing' | 'Support' | 'Viewer'  // DIFFERENT: string au lieu d'objet
  status: 'active' | 'invited' | 'disabled'  // DIFFERENT: pas is_owner/is_active
  lastSeen: string | null   // DIFFERENT: pas dans l'API
  avatarUrl?: string        // DIFFERENT: avatar_url dans l'API
}
```

**Correction requise:** Utiliser l'interface de l'ancien code et adapter l'affichage.

---

### BUG CRITIQUE #3 - Badge Proprietaire manquant

**Severite:** CRITIQUE
**Ligne:** N/A (manquant)

**Ancien code (SettingsClient.tsx L657-660):**
```typescript
{member.is_owner && (
  <span className="ml-2 px-1.5 py-0.5 text-[10px] font-semibold bg-[#E8F5E9] dark:bg-[#147A3A]/20 text-[#147A3A] dark:text-[#4ADE80] rounded">
    Proprietaire
  </span>
)}
```

**Nouveau code:** N'a pas de concept de "Proprietaire" (is_owner). Le role "Admin" n'est pas la meme chose.

---

## 4. TEAMS PAGE

**Fichier:** `src/app/(app)/settings/users/teams/page.tsx`

### BUG CRITIQUE #1 - Aucun appel API

**Severite:** CRITIQUE
**Ligne:** 81

**Ancien code (SettingsClient.tsx L153-158):**
```typescript
if (teamsRes.ok) {
  const teamsData = await teamsRes.json()
  if (teamsData.success) {
    setTeams(teamsData.teams || [])
  }
}
```

**Nouveau code (teams/page.tsx L81):**
```typescript
const [teams] = useState<Team[]>(mockTeams)
```

**Probleme:** Le nouveau code utilise des donnees MOCK hardcodees au lieu d'appeler l'API `/api/teams`. Les vraies equipes ne seront JAMAIS affichees.

**Correction requise:**
```typescript
// AJOUTER un useEffect pour charger les equipes:
const [teams, setTeams] = useState<Team[]>([])
const [isLoading, setIsLoading] = useState(true)

useEffect(() => {
  async function loadTeams() {
    setIsLoading(true)
    try {
      const response = await fetch('/api/teams')
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setTeams(data.teams || [])
        }
      }
    } catch (error) {
      console.error('Failed to load teams:', error)
    } finally {
      setIsLoading(false)
    }
  }
  loadTeams()
}, [])
```

---

### BUG CRITIQUE #2 - Structure de donnees incompatible

**Severite:** CRITIQUE
**Ligne:** 20-35

**Structure API (SettingsClient.tsx L72-78):**
```typescript
interface Team {
  id: number                // number, pas string
  name: string
  description: string | null
  members_count: number     // nombre, pas array de membres
  manager: { id: string; first_name: string | null; last_name: string | null } | null
}
```

**Structure nouveau code (teams/page.tsx L20-35):**
```typescript
interface Team {
  id: string                // DIFFERENT: string au lieu de number
  name: string
  manager: TeamMember       // DIFFERENT: pas first_name/last_name
  members: TeamMember[]     // DIFFERENT: array au lieu de members_count
  region: string            // DIFFERENT: pas dans l'API
  objectives: string[]      // DIFFERENT: pas dans l'API
  createdAt: string         // DIFFERENT: pas dans l'API
}
```

**Correction requise:** Utiliser l'interface de l'ancien code.

---

### BUG CRITIQUE #3 - Affichage manager incorrect

**Severite:** CRITIQUE
**Ligne:** 175-178

**Ancien code (SettingsClient.tsx L719-720):**
```typescript
{team.manager && ` - Manager: ${team.manager.first_name || ''} ${team.manager.last_name || ''}`}
```

**Nouveau code (teams/page.tsx L175-178):**
```typescript
<span className="text-sm text-[#0D0F14] dark:text-[#E6EDF3]">
  {team.manager.name}
</span>
```

**Probleme:** Le nouveau code attend `manager.name` mais l'API retourne `manager.first_name` et `manager.last_name`.

---

## ACTIONS CORRECTIVES PRIORITAIRES

### PRIORITE 1 - Bloquants pour la PR

| # | Action | Fichier | Effort |
|---|--------|---------|--------|
| 1 | Revenir a la structure 4 toggles pour notifications | notifications/page.tsx | 2h |
| 2 | Ajouter appel API /api/members | members/page.tsx | 1h |
| 3 | Adapter interface Member a l'API | members/page.tsx | 1h |
| 4 | Ajouter appel API /api/teams | teams/page.tsx | 1h |
| 5 | Adapter interface Team a l'API | teams/page.tsx | 1h |

### PRIORITE 2 - Ameliorations

| # | Action | Fichier | Effort |
|---|--------|---------|--------|
| 6 | Ajouter badge "Proprietaire" | members/page.tsx | 30min |
| 7 | Ajouter badge "Inactif" | members/page.tsx | 30min |
| 8 | Verifier GET /api/settings/security existe | security/page.tsx | 15min |

---

## CONCLUSION

**3 pages sur 4 sont CASSEES** et ne fonctionneront pas en production:
- `notifications/page.tsx` - Structure API completement differente
- `members/page.tsx` - Pas d'appel API, donnees mock
- `teams/page.tsx` - Pas d'appel API, donnees mock

**1 page est OK:**
- `security/page.tsx` - Logique identique a l'ancien code

**Estimation correction:** 6-7 heures de travail

**Recommandation:** NE PAS MERGER cette PR avant correction des 8 bugs identifies.

---

**FIN DU RAPPORT QA**
