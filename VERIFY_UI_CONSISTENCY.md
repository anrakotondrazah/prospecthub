# Verification UI Consistency - Settings Pages

## Design System Reference

**Couleurs exactes:**
- Texte principal: `text-[#0D0F14] dark:text-[#E6EDF3]`
- Texte secondaire: `text-[#4E525A] dark:text-[#8B949E]`
- Texte muted: `text-[#9BA0A6] dark:text-[#8B949E]`
- Primary blue: `text-[#0066FF] dark:text-[#58A6FF]`
- Success: `text-[#147A3A] dark:text-[#4ADE80]`
- Error: `text-[#B42318] dark:text-red-400`

**Cards:**
- `rounded-[14px] border border-[#E2E4E6] dark:border-[#30363D] bg-white dark:bg-[#161B22]`

**Inputs:**
- `rounded-[10px]` (pas `rounded-lg`)
- Disabled: `bg-[#F5F7F9] dark:bg-[#0D1117]`

**Buttons:**
- Primary: `bg-[#0066FF] hover:bg-[#0052CC] rounded-[10px]`

---

## Pages CONFORMES

### Account (5/5)
- account/profile/page.tsx - OK
- account/preferences/page.tsx - OK
- account/regional/page.tsx - OK
- account/security/page.tsx - OK
- account/notifications/page.tsx - OK

### Users (4/4)
- users/members/page.tsx - OK
- users/teams/page.tsx - OK
- users/roles/page.tsx - OK
- users/presets/page.tsx - OK

### Organization (2/5)
- organization/general/page.tsx - OK
- organization/branding/page.tsx - OK

---

## Pages avec INCOHERENCES

### organization/domains/page.tsx

| Ligne | Probleme | Attendu | Trouve |
|-------|----------|---------|--------|
| 77 | Couleur texte | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-600 dark:text-gray-400` |
| 95 | Style bouton | `rounded-[10px]` | `rounded-lg` |
| 106 | Couleur header table | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 109 | Couleur header table | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 112 | Couleur header table | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 132 | Couleur date | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 153 | Couleur texte | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |

### organization/tracking/page.tsx

| Ligne | Probleme | Attendu | Trouve |
|-------|----------|---------|--------|
| 91 | Couleur texte | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 105-106 | Couleur label | `text-[#0D0F14] dark:text-[#E6EDF3]` | `text-gray-700 dark:text-gray-300` |
| 119 | Style input | `rounded-[10px]` | `rounded-lg` |
| 141 | Couleur texte | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 155-156 | Couleur label | `text-[#0D0F14] dark:text-[#E6EDF3]` | `text-gray-700 dark:text-gray-300` |
| 167 | Style input | `rounded-[10px]` | `rounded-lg` |
| 188 | Couleur texte | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 200-201 | Couleur label | `text-[#0D0F14] dark:text-[#E6EDF3]` | `text-gray-700 dark:text-gray-300` |
| 212 | Style input | `rounded-[10px]` | `rounded-lg` |
| 228 | Couleur texte | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 243-244 | Couleur label | `text-[#0D0F14] dark:text-[#E6EDF3]` | `text-gray-700 dark:text-gray-300` |
| 255 | Style textarea | `rounded-[10px]` | `rounded-lg` |
| 258 | Couleur texte | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |

### organization/currency/page.tsx

| Ligne | Probleme | Attendu | Trouve |
|-------|----------|---------|--------|
| 130-131 | Couleur label | `text-[#0D0F14] dark:text-[#E6EDF3]` | `text-gray-700 dark:text-gray-300` |
| 147 | Style select | `rounded-[10px]` | `rounded-lg` |
| 155-156 | Couleur texte | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 213 | Couleur header | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 216-217 | Couleur header | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 246 | Couleur texte | `text-[#4E525A] dark:text-[#8B949E]` | `text-gray-500 dark:text-gray-400` |
| 259-260 | Couleur label | `text-[#0D0F14] dark:text-[#E6EDF3]` | `text-gray-700 dark:text-gray-300` |
| 269 | Style select | `rounded-[10px]` | `rounded-lg` |

### security/2fa/page.tsx

| Ligne | Probleme | Attendu | Trouve |
|-------|----------|---------|--------|
| 222 | Couleur badge | `bg-[#F5F7F9] dark:bg-[#0D1117]` | `bg-gray-100 dark:bg-gray-800` |
| 279 | Style table border | `rounded-[10px]` | `rounded-lg` |

### security/sso/page.tsx

| Ligne | Probleme | Attendu | Trouve |
|-------|----------|---------|--------|
| 201 | Style input | `rounded-[10px]` | `rounded-lg` |
| 219 | Style input | `rounded-[10px]` | `rounded-lg` |
| 238 | Style textarea | `rounded-[10px]` | `rounded-lg` |
| 270 | Style input | `rounded-[10px]` | `rounded-lg` |
| 275 | Style button | `rounded-[10px]` | `rounded-lg` |

### security/login/page.tsx

| Ligne | Probleme | Attendu | Trouve |
|-------|----------|---------|--------|
| 207 | Style select | `rounded-[10px]` | `rounded-lg` |
| 255 | Style select | `rounded-[10px]` | `rounded-lg` |

### security/ip-restrictions/page.tsx

| Ligne | Probleme | Attendu | Trouve |
|-------|----------|---------|--------|
| 234 | Style input | `rounded-[10px]` | `rounded-lg` |
| 243 | Style input | `rounded-[10px]` | `rounded-lg` |
| 249 | Style button | `rounded-[10px]` | `rounded-lg` |

### security/privacy/page.tsx

| Ligne | Probleme | Attendu | Trouve |
|-------|----------|---------|--------|
| 143 | Style textarea | `rounded-[10px]` | `rounded-lg` |
| 171 | Style input | `rounded-[10px]` | `rounded-lg` |
| 260 | Style select | `rounded-[10px]` | `rounded-lg` |
| 302 | Style input | `rounded-[10px]` | `rounded-lg` |

### integrations/email/page.tsx

| Ligne | Probleme | Attendu | Trouve |
|-------|----------|---------|--------|
| 235 | Background input | `bg-[#F5F7F9] dark:bg-[#0D1117]` | `bg-gray-100 dark:bg-gray-800` |
| 329 | Background input | `bg-[#F5F7F9] dark:bg-[#0D1117]` | `bg-gray-100 dark:bg-gray-800` |
| 371 | Background input | `bg-[#F5F7F9] dark:bg-[#0D1117]` | `bg-gray-100 dark:bg-gray-800` |
| 424 | Background code | `bg-[#F5F7F9] dark:bg-[#0D1117]` | `bg-gray-100 dark:bg-gray-800` |
| 451 | Style button | `rounded-[10px]` | `rounded-xl` |
| 486 | Style button | `rounded-[10px]` | `rounded-xl` |

### integrations/api-keys/page.tsx

| Ligne | Probleme | Attendu | Trouve |
|-------|----------|---------|--------|
| 336 | Background code | `bg-[#F5F7F9] dark:bg-[#0D1117]` | `bg-gray-100 dark:bg-gray-800` |
| 570-571 | Background div | `bg-[#F5F7F9] dark:bg-[#0D1117]` | `bg-gray-100 dark:bg-gray-800` |

---

## RESUME

| Categorie | Conformes | Avec incoherences |
|-----------|-----------|-------------------|
| Account | 5 | 0 |
| Users | 4 | 0 |
| Organization | 2 | 3 |
| Security | 0 | 5 |
| Integrations | 2 | 3 |
| **TOTAL** | **13** | **11** |

### Corrections necessaires par type:

1. **rounded-lg -> rounded-[10px]** : ~25 occurrences
2. **text-gray-* -> text-[#xxx]** : ~40 occurrences  
3. **bg-gray-100/bg-gray-800 -> bg-[#F5F7F9]/bg-[#0D1117]** : ~8 occurrences
4. **rounded-xl sur boutons -> rounded-[10px]** : ~5 occurrences

### Priorite de correction:

1. **HAUTE** - Pages Organization (3 fichiers, utilisees frequemment)
2. **HAUTE** - Pages Security (5 fichiers, critiques pour UX)
3. **MOYENNE** - Pages Integrations (3 fichiers, moins frequentees)

---

**Rapport genere le:** 2026-11-29
**Agent:** UI/UX Consistency Auditor
