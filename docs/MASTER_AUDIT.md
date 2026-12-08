# ProspectHub - Master Audit Report

**Date:** 8 décembre 2026  
**URL:** https://prospecthub-silk.vercel.app  
**Objectif:** 100/100 sur tous les audits  
**Status:** EN COURS - 60/100 moyenne globale

---

## Score Global

| Métrique | Valeur |
|----------|--------|
| **Score Moyen Global** | **64/100** (17 audits) |
| **Score Sprint 16** | **61/100** (8 audits) |
| Audits total | 25 (17 globaux + 8 Sprint 16) |
| Audits PASS (≥70) | 10/25 (40%) |
| Audits FAIL (<50) | 5/25 (20%) |
| Priorité P0 (bloquants) | 35 issues (23 global + 12 Sprint 16) |

---

## Scores par Domaine (17 Audits Globaux)

| Domaine | Score | Grade | Priorité | État |
|---------|-------|-------|----------|------|
| **SEO (seomator)** | 91/100 | A | LOW | 398 rules, social media faible |
| **SEO (claude-seo)** | 90/100 | A | LOW | 29 sub-skills, OG tags manquants |
| **React** | 85/100 | B | LOW | Architecture solide, quelques optimisations |
| **Brand Identity** | 80/100 | B | LOW | Logo excellent, cohérence partielle |
| **UI/UX Pro Max** | 78/100 | B | MEDIUM | Bon design, style hybride à unifier |
| **TypeScript** | 72/100 | C | MEDIUM | Config stricte OK, `any` répandu |
| **Hallmark** | 68/100 | C | MEDIUM | Made not Generated partiel |
| **Motion** | 68/100 | C | MEDIUM | Fondations OK, durées excessives |
| **Accessibility** | 62/100 | D | HIGH | Violations WCAG critiques |
| **Dimensional** | 62/100 | D | HIGH | Pas de système z-index rigoureux |
| **Oil-UI** | 58/100 | D | HIGH | Props incohérents, composants manquants |
| **Performance** | 42/100 | F | CRITIQUE | ZERO code splitting |
| **Taste** | 42/100 | F | CRITIQUE | Pas de photos réelles, zéro entrance |
| **Stageshow** | 42/100 | F | CRITIQUE | Pas de motion storytelling |
| **Unslop** | 42/100 | F | CRITIQUE | Gradient violet IA partout |
| **Impeccable** | 42/100 | F | CRITIQUE | Section numbers, same-size cards |

**Moyenne Globale:** (91+90+85+80+78+72+68+68+62+62+58+42+42+42+42+42) / 16 = **64/100**

---

## Plan d'Action vers 100%

### P0 - CRITIQUE (bloque le 100%) - 23 issues

#### Performance (Score: 42/100)

**1. ZERO Code Splitting - BLOQUANT**
- 441 fichiers .tsx/.ts chargés en une fois
- Aucun `React.lazy()` ou `next/dynamic`
- Bundle JS initial estimé: >500KB gzip
- Impact: TTI >5s, FCP >3s
- **Fix:** Lazy-load /settings/**, /reports/**, /quotes/**, /campaigns/**

**2. Fichiers volumineux (>600 lignes)**
- `settings/integrations/api-keys/page.tsx`: 911 lignes
- `settings/SettingsClient.tsx`: 881 lignes
- `app/page.tsx`: 767 lignes
- **Fix:** Décomposer en composants atomiques

#### Impeccable (Score: 42/100)

**3. Section Numbers - BAN ABSOLU**
- 6 cercles numérotés décoratifs dans `src/app/page.tsx`
- Lignes: 312-314, 329-331, 346-348, 379-381, 394-396, 408-410
- **Fix:** SUPPRIMER tous les numéros

**4. Kicker/Eyebrow au-dessus H1 - BAN ABSOLU**
- Badge Beta décoratif dans 3 fichiers
- `src/app/page.tsx` ligne 150-153
- `src/app/about/page.tsx` ligne 140-143
- `src/app/ai/page.tsx` ligne 140-143
- **Fix:** SUPPRIMER les badges, laisser H1 seul

**5. Same-Size Cards (Tell IA)**
- 20+ cartes identiques icon+titre+description
- Features grid: 6 cartes (lignes 437-457)
- Early access: 3 cartes (539-559)
- Problèmes: 3 cartes (269-294)
- **Fix:** Varier les layouts, traitement visuel dominant

**6. Mascot décoratif (remplissage)**
- Mascots IA utilisés comme sparkline dans about/ai pages
- **Fix:** Remplacer par photos réelles produit

#### Unslop (Score: 42/100)

**7. Gradient Violet Global - MEGA TELL**
- `body::before` radial-gradient violet dans globals.css (lignes 101-117)
- Pattern AI-generated ultra-reconnaissable
- **Fix:** SUPPRIMER complètement OU gradient brand spécifique

**8. Gradients Violets Partout**
- `bg-gradient-to-br from-[#7C3AED] to-[#6D28D9]` dans 15+ fichiers
- Logo containers, hero sections, avatars, icons
- **Fix:** Utiliser couleurs brand sans gradient générique

**9. Purple Excessive**
- Classes `bg-purple-100 text-purple-600` dans 13+ fichiers
- Aucune variation sémantique
- **Fix:** Mapper purple → couleurs sémantiques (security=rouge, automation=bleu, data=vert)

**10. Shadows avec Glow Violet**
- `shadow-lg shadow-[#7C3AED]/20` dans page.tsx, about/page.tsx, globals.css
- Signature IA visuellement générique
- **Fix:** Utiliser shadows neutres sans couleur

#### Stageshow (Score: 42/100)

**11. ZERO Motion dans Hero**
- Tout visible immédiatement, pas de fade-in
- Pas de stagger sur benefits
- Pas de dramatic reveal
- **Fix:** Chorégraphier entrée hero (1.8s total)

**12. Pas de Product Shot**
- Hero composé uniquement de texte marketing
- Aucun satellite (window, phone, dashboard)
- **Fix:** Ajouter window satellite avec dashboard urcrm en action

**13. Pas de Cursor Story**
- Aucune demo interactive
- **Fix:** Cursor clique lead → enrichissement → ajout pipeline (10-12s loop)

#### Taste (Score: 42/100)

**14. NO Hero Entrance - CRITIQUE**
- Hero sans `data-enter` animation
- Apparition brutale sans entrance gracieuse
- **Fix:** Ajouter `data-enter` + animations

**15. NO Real Imagery - CRITIQUE**
- 34 mascottes générées par IA (Gemini) hébergées sur Cloudinary
- Aucune photo réelle produit/équipe/clients
- **Fix:** Remplacer par captures dashboard réel, photos équipe

**16. No Product Mocks**
- Aucun screenshot ou vidéo du produit en action
- **Fix:** Ajouter 3-4 UI mocks du dashboard réel

---

### P1 - URGENT (impact majeur) - 15 issues

#### Accessibility (Score: 62/100)

**17. SVG décoratifs sans aria-hidden**
- 5 icônes dans `EmptyState.tsx` (lignes 16-19, 28-31, 40-43, 52-55, 64-68)
- **Fix:** Ajouter `aria-hidden="true"` sur tous SVG décoratifs

**18. Boutons icon-only sans labels**
- LogoutButton, DownloadButton, UploadButton sans aria-label
- **Fix:** `<button aria-label="Se déconnecter">`

**19. Contrastes insuffisants**
- Tagline 9px illisible: `text-[9px]` sur "Our CRM is Your CRM"
- Plusieurs badges sous WCAG AA 4.5:1
- **Fix:** Min 12px, contraste 4.5:1 minimum

#### Dimensional (Score: 62/100)

**20. Pas de système E# (Envelope)**
- Shadows ad-hoc sans variables codifiées
- z-index arbitraires sans échelle dimensionnelle
- **Fix:** Définir variables E1-E4 pour profondeurs

**21. Couleurs hardcodées**
- `#7C3AED`, `#6D28D9`, `#147A3A` au lieu des tokens CSS
- **Fix:** Utiliser variables CSS définies

#### Oil-UI (Score: 58/100)

**22. Props incohérents entre composants**
- Button/FillButton, AnimatedCheckbox/FillCheckbox
- **Fix:** Unifier naming conventions

**23. Composants standards manquants**
- Dropdown, Select, Modal, Drawer, Toast
- **Fix:** Implémenter composants de base

#### Motion (Score: 68/100)

**24. Durées excessives**
- 600ms moyenne vs 150-250ms standard
- MegaMenu, Sidebar trop lents pour actions répétées
- **Fix:** Réduire à 200ms pour interactions fréquentes

**25. Absence de gestion d'interruption**
- Animations non-interruptibles
- **Fix:** Implémenter interruption sur animations fréquentes

---

### P2 - IMPORTANT (amélioration) - 8 issues

#### Hallmark (Score: 68/100)

**26. Glow shadows (violation craft.md)**
- `shadow-lg shadow-[#7C3AED]/20` sur logo, CTAs
- **Fix:** Utiliser shadows neutres

**27. Tagline 9px trop petit**
- `text-[9px]` en dessous du minimum lisible
- **Fix:** Min 12px

#### TypeScript (Score: 72/100)

**28. Usage répandu de `any` dans catch blocks**
- **Fix:** Typer les erreurs avec `Error` ou custom types

**29. Type assertions (`as`) excessives**
- Contournent la vérification TypeScript
- **Fix:** Utiliser type guards et narrowing

**30. Gestion d'erreurs silencieuse**
- `.catch(() => ({}))` sans logs
- **Fix:** Logger les erreurs en production

**31. 430 console.log/error/warn**
- Logs de debug en production
- **Fix:** Remplacer par logger structuré (Winston, Pino)

#### UI/UX Pro Max (Score: 78/100)

**32. Style hybride Glassmorphism/Flat**
- Mix non recommandé pour SaaS B2B
- **Fix:** Unifier vers Flat Design pur

**33. Typography non définie**
- Pas de `font-family` définie globalement
- **Fix:** Définir Plus Jakarta Sans ou alternative

---

### P3 - POLISH (perfectionnement) - 3 issues

#### React (Score: 85/100)

**34. setState synchrone dans useEffect**
- `src/app/(app)/settings/brand/page.tsx:132-133`
- **Fix:** Utiliser état dérivé ou server component

#### Brand Identity (Score: 80/100)

**35. Cohérence partielle des tokens**
- Tokens définis mais pas utilisés partout
- **Fix:** Audit complet + remplacement hardcoded values

**36. Logos PNG manquants**
- Seulement SVG disponibles
- **Fix:** Générer PNG 1x, 2x, 3x pour email/réseaux

---

## Métriques de Progression

### Par Catégorie

| Catégorie | Issues P0 | Issues P1 | Issues P2 | Issues P3 | Total |
|-----------|-----------|-----------|-----------|-----------|-------|
| **Performance** | 2 | 0 | 0 | 0 | 2 |
| **Impeccable** | 4 | 0 | 0 | 0 | 4 |
| **Unslop** | 4 | 0 | 0 | 0 | 4 |
| **Stageshow** | 3 | 0 | 0 | 0 | 3 |
| **Taste** | 3 | 0 | 0 | 0 | 3 |
| **Accessibility** | 0 | 3 | 0 | 0 | 3 |
| **Dimensional** | 0 | 2 | 0 | 0 | 2 |
| **Oil-UI** | 0 | 2 | 0 | 0 | 2 |
| **Motion** | 0 | 2 | 0 | 0 | 2 |
| **Hallmark** | 0 | 0 | 2 | 0 | 2 |
| **TypeScript** | 0 | 0 | 4 | 0 | 4 |
| **UI/UX** | 0 | 0 | 2 | 0 | 2 |
| **React** | 0 | 0 | 0 | 1 | 1 |
| **Brand** | 0 | 0 | 0 | 2 | 2 |
| **TOTAL** | **16** | **9** | **8** | **3** | **36** |

### Roadmap vers 100%

#### Sprint 1 - Performance & Tells IA (1 semaine)
- [ ] Implémenter code splitting sur /settings/** (issue #1)
- [ ] Supprimer gradient violet global (issue #7)
- [ ] Supprimer section numbers (issue #3)
- [ ] Supprimer kicker/eyebrow (issue #4)
- **Impact:** Performance 42→75, Unslop 42→65, Impeccable 42→55

#### Sprint 2 - Motion & Storytelling (1 semaine)
- [ ] Chorégraphier hero entrance (issue #11)
- [ ] Ajouter window satellite produit (issue #12)
- [ ] Implémenter cursor story (issue #13)
- [ ] Réduire durées animations (issue #24)
- **Impact:** Stageshow 42→75, Taste 42→60, Motion 68→80

#### Sprint 3 - Accessibility & Design System (1 semaine)
- [ ] Ajouter aria-hidden sur SVG (issue #17)
- [ ] Ajouter aria-labels boutons (issue #18)
- [ ] Fixer contrastes (issue #19)
- [ ] Implémenter système E# (issue #20)
- [ ] Unifier props composants (issue #22)
- **Impact:** Accessibility 62→85, Dimensional 62→80, Oil-UI 58→75

#### Sprint 4 - Real Imagery & Polish (1 semaine)
- [ ] Remplacer mascottes par photos réelles (issue #15)
- [ ] Ajouter UI mocks produit (issue #16)
- [ ] Fixer hardcoded colors (issue #21, #8)
- [ ] Typer erreurs correctement (issue #28, #29)
- **Impact:** Taste 60→85, Unslop 65→85, TypeScript 72→88

#### Sprint 5 - Final Polish (3 jours)
- [ ] Nettoyer console.log (issue #31)
- [ ] Générer PNG logos (issue #36)
- [ ] Fixer setState useEffect (issue #34)
- [ ] Unifier vers Flat Design (issue #32)
- **Impact:** TypeScript 88→95, UI/UX 78→90, React 85→95, Brand 80→95

**Score projeté après Sprint 5:** 85-90/100 moyenne globale

---

## Ressources

### Rapports Détaillés (17 Audits Globaux)
- [AUDIT_SEO_SEOMATOR.md](./audits/AUDIT_SEO_SEOMATOR.md) - 91/100
- [AUDIT_SEO_CLAUDE.md](./audits/AUDIT_SEO_CLAUDE.md) - 90/100
- [AUDIT_PERFORMANCE.md](./audits/AUDIT_PERFORMANCE.md) - 42/100 CRITIQUE
- [AUDIT_IMPECCABLE.md](./audits/AUDIT_IMPECCABLE.md) - 42/100 CRITIQUE
- [AUDIT_UNSLOP.md](./audits/AUDIT_UNSLOP.md) - 42/100 CRITIQUE
- [AUDIT_STAGESHOW.md](./audits/AUDIT_STAGESHOW.md) - 42/100 CRITIQUE
- [AUDIT_TASTE.md](./audits/AUDIT_TASTE.md) - 42/100 CRITIQUE
- [AUDIT_ACCESSIBILITY.md](./audits/AUDIT_ACCESSIBILITY.md) - 62/100 HIGH
- [AUDIT_DIMENSIONAL.md](./audits/AUDIT_DIMENSIONAL.md) - 62/100 HIGH
- [AUDIT_OIL_UI.md](./audits/AUDIT_OIL_UI.md) - 58/100 HIGH
- [AUDIT_MOTION.md](./audits/AUDIT_MOTION.md) - 68/100 MEDIUM
- [AUDIT_HALLMARK.md](./audits/AUDIT_HALLMARK.md) - 68/100 MEDIUM
- [AUDIT_TYPESCRIPT.md](./audits/AUDIT_TYPESCRIPT.md) - 72/100 MEDIUM
- [AUDIT_UI_UX_PRO_MAX.md](./audits/AUDIT_UI_UX_PRO_MAX.md) - 78/100 MEDIUM
- [AUDIT_REACT.md](./audits/AUDIT_REACT.md) - 85/100 LOW
- [AUDIT_BRAND_IDENTITY.md](./audits/AUDIT_BRAND_IDENTITY.md) - 80/100 LOW

### Skills de Référence
- `.claude/skills/impeccable/` - Craft floor, tells IA
- `.claude/skills/hallmark/` - Made not Generated
- `.claude/skills/stageshow/` - Motion storytelling
- `.claude/skills/taste-skill/` - Taste criteria v2.5.1
- `.claude/skills/oil-ui/` - UI Components patterns
- `.claude/skills/dimensional-drawing/` - Spatial design

### Outils
- CodeRabbit: Review automatique PR
- Vercel Analytics: Core Web Vitals
- Lighthouse: Performance audits
- axe DevTools: Accessibility testing

---

**Dernière mise à jour:** 8 décembre 2026  
**Prochaine révision:** Après Sprint 1 (15 décembre 2026)

---

# ADDENDUM: Sprint 16 - Signature Electronique

**Date:** 2026-12-08  
**Fichiers audites:** 8 fichiers (OpenSign integration)  
**Audits executes:** 8 (Security, Database, Performance, A11y, React, TypeScript, Code Quality, UI/UX)

---

## Score Sprint 16: 61/100

| Audit | Score | P0 | P1 | Status |
|-------|-------|----|----|--------|
| Security | 30/100 | 3 | 4 | CRITIQUE |
| Database | 45/100 | 3 | 2 | CRITIQUE |
| Performance | 50/100 | 3 | 2 | HIGH |
| A11y | 62/100 | 2 | 6 | HIGH |
| React | 72/100 | 0 | 3 | MEDIUM |
| TypeScript | 72/100 | 2 | 2 | MEDIUM |
| Code Quality | 76/100 | 1 | 3 | MEDIUM |
| UI/UX | 77/100 | 2 | 2 | MEDIUM |

**Moyenne Sprint 16:** (30+45+50+62+72+72+76+77) / 8 = **60.5/100**

---

## Verdict Sprint 16: NON DEPLOYABLE

**Raison:** 3 vulnerabilites securite P0 bloquantes + RLS policies cassees = risque de fuite de donnees cross-tenant.

**Blockers absolus:**
1. API key stockee en localStorage (XSS = vol credentials)
2. RLS bypass via `auth.uid()::INT` invalide (UUID != INT)
3. Webhook sans verification organization_id (attacker peut modifier autres orgs)

---

## P0 BLOQUANTS Sprint 16 (12 issues dedupliquees)

| # | Fichier:Ligne | Issue | Audits | Fix | Effort |
|---|---------------|-------|--------|-----|--------|
| 1 | opensign/page.tsx:44,58 | API key/secret en localStorage | Security | Server-side storage, API route | 2h |
| 2 | 029_signature_requests.sql:236-250 | `auth.uid()::INT` invalide (UUID) | Security, Database | Remplacer par subquery profiles.user_id | 1h |
| 3 | webhooks/opensign/route.ts:83-134 | Webhook sans check organization_id | Security | Verifier org avant upsert | 1h |
| 4 | 029_signature_requests.sql:155-222 | Functions sans SECURITY DEFINER | Database | Ajouter SECURITY DEFINER + search_path | 30m |
| 5 | 029_signature_requests.sql:266-270 | signature_usage RLS SELECT only | Database | Ajouter policy INSERT/UPDATE service_role | 30m |
| 6 | opensign/index.ts:76 | `Buffer.isBuffer()` incompatible browser | TypeScript | Utiliser `instanceof Uint8Array` | 15m |
| 7 | opensign/index.ts:86 | Duplication header Authorization | Code Quality | Supprimer headers ligne 86-87 | 10m |
| 8 | opensign/index.ts:197-198 | process.env sans validation | TypeScript | Validation zod au startup | 30m |
| 9 | ActionConfigModal.tsx:143-656 | Modal sans focus trap + Escape | A11y | react-focus-lock + useEffect keydown | 1h |
| 10 | marketplace/page.tsx:313-376 | Cards sans keyboard nav | A11y | Remplacer div par button | 30m |
| 11 | ActionConfigModal.tsx:649 | Bouton submit hors DS (rounded-[15px]) | UI/UX | Changer en rounded-[10px] + styles DS | 15m |
| 12 | marketplace/page.tsx:352 | Cards rounded-[10px] au lieu de [14px] | UI/UX | Changer en rounded-[14px] | 5m |

**Effort total P0 Sprint 16:** ~8h

---

## P1 IMPORTANTS Sprint 16 (18 issues)

| # | Fichier:Ligne | Issue | Audits | Effort |
|---|---------------|-------|--------|--------|
| 1 | opensign/index.ts:24,32 | SSRF - baseUrl non valide | Security | 30m |
| 2 | opensign/index.ts:71 | Open Redirect - redirectUrl | Security | 15m |
| 3 | route.ts:35 | DoS - request.text() sans limite | Security | 15m |
| 4 | 029_signature_requests.sql | FK non indexes (contact_id, quote_id, created_by) | Database | 15m |
| 5 | opensign/page.tsx:54-77 | handleSave/handleTestConnection sans useCallback | Performance | 15m |
| 6 | opensign/page.tsx:79-82 | webhookUrl sans useMemo | Performance | 5m |
| 7 | opensign/page.tsx:27-41 | 7 useState separes - migrer useReducer | Performance | 30m |
| 8 | ActionConfigModal.tsx | getFieldUpdates appele 5x sans memo | Performance | 15m |
| 9 | opensign/page.tsx:157-288 | 5 boutons icon-only sans aria-label | A11y, React | 20m |
| 10 | opensign/page.tsx:210-330 | Status messages sans aria-live | A11y | 10m |
| 11 | ActionConfigModal.tsx:137-140 | Backdrop click propagation | React | 5m |
| 12 | marketplace/page.tsx:278-284 | Input recherche sans aria-label | React | 5m |
| 13 | opensign/index.ts:42-46 | response.text()/json() peuvent throw | TypeScript, Code Quality | 20m |
| 14 | automations/types.ts:84 | value: unknown trop permissif | TypeScript | 10m |
| 15 | opensign/index.ts:35 | Content-Type conflict avec FormData | Code Quality | 15m |
| 16 | opensign/types.ts:44 | Type File incompatible Node.js | Code Quality, TypeScript | 10m |
| 17 | opensign/page.tsx | Pas de feedback copie webhook URL | UI/UX | 15m |
| 18 | opensign/page.tsx | Pas de validation client API key/URL | UI/UX | 20m |

**Effort total P1 Sprint 16:** ~4h30

---

## Plan d'Action Sprint 16 par Fichier

### 1. supabase/migrations/029_signature_requests.sql (PRIORITE 1)

**4 P0 + 1 P1 = 2h30**

```sql
-- FIX P0-2: Remplacer auth.uid()::INT par subquery correcte
-- ATTENTION: La table profiles utilise "id" (pas "user_id") comme FK vers auth.users
CREATE OR REPLACE POLICY "Users can view own org signature requests"
  ON signature_requests FOR SELECT
  USING (organization_id IN (
    SELECT organization_id FROM profiles WHERE id = auth.uid()
  ));

-- FIX P0-4: Ajouter SECURITY DEFINER aux functions
CREATE OR REPLACE FUNCTION check_signature_quota(org_id INT)
RETURNS BOOLEAN 
SECURITY DEFINER
SET search_path = public
AS $$ ... $$;

-- FIX P0-5: Ajouter policies manquantes sur signature_usage
CREATE POLICY "Service role can manage signature usage"
  ON signature_usage FOR ALL
  TO service_role
  USING (true);

-- FIX P1-4: Indexer FK manquants
CREATE INDEX idx_signature_requests_contact ON signature_requests(contact_id);
CREATE INDEX idx_signature_requests_quote ON signature_requests(quote_id);
CREATE INDEX idx_signature_requests_created_by ON signature_requests(created_by);
```

- [ ] Creer migration `029.1_signature_requests_fixes.sql`
- [ ] Tester RLS avec `SELECT auth.uid()` pour confirmer UUID
- [ ] Verifier functions avec `\df+ check_signature_quota`

---

### 2. src/lib/opensign/index.ts (PRIORITE 2)

**3 P0 + 4 P1 = 2h**

```typescript
// FIX P0-6 (ligne 76): Buffer incompatible browser - GESTION UNIVERSELLE
// Le code doit fonctionner en Node.js (API routes) ET Browser (client)
if (params.file instanceof File) {
  formData.append('file', params.file)
} else if (typeof Buffer !== 'undefined' && Buffer.isBuffer(params.file)) {
  // Node.js environment uniquement
  formData.append('file', new Blob([params.file]), 'document.pdf')
} else if (params.file instanceof Uint8Array || ArrayBuffer.isView(params.file)) {
  // Browser environment
  formData.append('file', new Blob([params.file]), 'document.pdf')
} else if (typeof params.file === 'string') {
  formData.append('fileUrl', params.file)
} else {
  throw new Error('Format fichier non supporte')
}
// REMPLACER la ligne 76 existante par ce bloc complet

// FIX P0-7 (ligne 86-87): Supprimer headers dupliques
return this.request<Document>('/api/v1/documents', {
  method: 'POST',
  body: formData,
  // headers SUPPRIMES - request() gere deja Authorization
})

// FIX P0-8 (ligne 197-198): Validation startup avec schema Zod COMPLET
import { z } from 'zod'

const OpenSignConfigSchema = z.object({
  apiKey: z.string().min(32, 'API key invalide (min 32 caracteres)'),
  baseUrl: z.string().url().refine(
    url => ['app.opensignlabs.com', 'localhost'].some(d => url.includes(d)),
    'Domain non autorise (SSRF protection)'
  ),
  webhookSecret: z.string().min(16, 'Secret trop court').optional()
})

export function createOpenSignClient(config?: Partial<OpenSignConfig>): OpenSignClient {
  const rawConfig = {
    apiKey: config?.apiKey || 
      (typeof process !== 'undefined' ? process.env.OPENSIGN_API_KEY : undefined),
    baseUrl: config?.baseUrl || 
      (typeof process !== 'undefined' ? process.env.OPENSIGN_BASE_URL : undefined) || 
      'https://app.opensignlabs.com',
    webhookSecret: config?.webhookSecret || 
      (typeof process !== 'undefined' ? process.env.OPENSIGN_WEBHOOK_SECRET : undefined)
  }
  
  // Validation Zod avec messages d'erreur clairs
  const validated = OpenSignConfigSchema.parse(rawConfig)
  
  return new OpenSignClient(validated)
}

// FIX P1-1: Validation SSRF baseUrl
constructor(config: OpenSignConfig) {
  const url = new URL(config.baseUrl)
  const ALLOWED = ['app.opensignlabs.com', 'localhost']
  if (!ALLOWED.some(d => url.hostname.endsWith(d))) {
    throw new Error('Domain non autorise')
  }
}

// FIX P1-15: Content-Type conditionnel
const headers: HeadersInit = {
  'Authorization': `Bearer ${this.apiKey}`,
  ...options.headers,
}
if (!(options.body instanceof FormData)) {
  headers['Content-Type'] = 'application/json'
}
```

- [ ] Appliquer tous les fixes
- [ ] Tester `createDocument()` avec FormData
- [ ] Tester `testConnection()` cote serveur

---

### 3. src/app/(app)/settings/integrations/opensign/page.tsx (PRIORITE 3)

**1 P0 + 5 P1 = 2h30**

```typescript
// FIX P0-1: Remplacer localStorage par API route server-side avec ENCRYPTION
// CREER: src/app/api/integrations/opensign/config/route.ts

// IMPORTANT: Les API keys doivent etre ENCRYPTEES en BDD, pas en clair!
// 1. Creer /lib/crypto.ts avec encrypt/decrypt (AES-256-GCM)
// 2. Encrypter apiKey et webhookSecret AVANT stockage
// 3. Decrypter seulement au moment de l'utilisation cote serveur
// 4. Table integration_configs avec RLS par organization_id
// 5. Audit log des acces aux credentials

// FIX P1-5,6: useCallback + useMemo
const webhookUrl = useMemo(() => 
  typeof window !== 'undefined'
    ? `${window.location.origin}/api/webhooks/opensign`
    : '/api/webhooks/opensign',
  []
)

const handleSave = useCallback(async () => {
  // ... logic
}, [config])

// FIX P1-9: aria-label sur boutons toggle
<button
  aria-label={showApiKey ? "Masquer la cle API" : "Afficher la cle API"}
>

// FIX P1-10: aria-live sur status messages
{testResult && (
  <div role="status" aria-live="polite">
    {/* ... */}
  </div>
)}

// FIX P1-17: Feedback copie
const [copied, setCopied] = useState(false)
const handleCopy = async () => {
  await navigator.clipboard.writeText(webhookUrl)
  setCopied(true)
  setTimeout(() => setCopied(false), 2000)
}
```

- [ ] Creer API route `/api/integrations/opensign/config`
- [ ] Migrer storage server-side
- [ ] Ajouter validation + feedback

---

### 4. src/components/automations/ActionConfigModal.tsx (PRIORITE 4)

**2 P0 + 2 P1 = 1h30**

```typescript
// FIX P0-9: Focus trap + Escape handler
import FocusLock from 'react-focus-lock'

useEffect(() => {
  if (!isOpen) return
  const handleEscape = (e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
  }
  document.addEventListener('keydown', handleEscape)
  return () => document.removeEventListener('keydown', handleEscape)
}, [isOpen, onClose])

{isOpen && (
  <FocusLock>
    <div role="dialog" aria-modal="true" aria-labelledby="modal-title">
      {/* ... */}
    </div>
  </FocusLock>
)}

// FIX P0-11 (ligne 649): Bouton submit Design System
className="px-6 py-2.5 text-sm font-medium text-white bg-[#7C3AED] rounded-[10px] hover:bg-[#6D28D9] transition-colors disabled:opacity-50"

// FIX P1-8: Memoization getFieldUpdates
const fieldUpdates = useMemo(
  () => getFieldUpdates(currentAction.action_config),
  [currentAction.action_config]
)

// FIX P1-11 (ligne 137-140): Stop propagation
<div onClick={(e) => e.stopPropagation()}>
```

- [ ] Installer react-focus-lock: `npm i react-focus-lock`
- [ ] Tester navigation clavier Tab/Shift+Tab/Escape

---

### 5. src/app/(app)/settings/integrations/marketplace/page.tsx (PRIORITE 5)

**2 P0 + 1 P1 = 45m**

```typescript
// FIX P0-10: Cards avec keyboard nav
<button
  type="button"
  onClick={() => handleAppClick(app)}
  disabled={app.status === 'coming_soon'}
  className="... text-left w-full"
>

// FIX P0-12 (ligne 352): Cards rounded
className="... rounded-[14px] ..."

// FIX P1-12 (ligne 278-284): Input avec label
<label htmlFor="search-apps" className="sr-only">Rechercher une application</label>
<input id="search-apps" ... />
```

---

### 6. src/app/api/webhooks/opensign/route.ts (PRIORITE 6)

**1 P0 + 1 P1 = 1h**

```typescript
// FIX P0-3: Verifier organization_id
async function handleCreated(supabase, payload: WebhookPayload) {
  const { data: existing } = await supabase
    .from('signature_requests')
    .select('organization_id')
    .eq('opensign_id', payload.objectId)
    .single()

  if (!existing) {
    console.error('[OpenSign Webhook] Nouvelle demande sans org connue')
    return // Ne pas creer
  }
  // Update existant OK
}

// FIX P1-3: Limite taille payload
export async function POST(request: NextRequest) {
  const contentLength = request.headers.get('content-length')
  if (!contentLength || parseInt(contentLength) > 1_000_000) {
    return NextResponse.json({ error: 'Payload trop large' }, { status: 413 })
  }
}
```

---

## Timeline Sprint 16

| Phase | Duree | Fichiers | Issues |
|-------|-------|----------|--------|
| **Phase 1: Security** | 3h | SQL, route.ts, page.tsx | P0-1,2,3,4,5 |
| **Phase 2: TypeScript** | 2h | index.ts, types.ts | P0-6,7,8 + P1-13,15,16 |
| **Phase 3: A11y** | 2h | ActionConfigModal, marketplace | P0-9,10 + P1-9,10,11,12 |
| **Phase 4: UI/UX** | 1h | ActionConfigModal, marketplace, opensign | P0-11,12 + P1-17,18 |
| **Phase 5: Performance** | 1.5h | page.tsx, ActionConfigModal | P1-5,6,7,8 + logger migration |
| **Verification** | 2h | Tous | Tests RLS multi-org, build, review |

**Total estime Sprint 16:** 14h

**NOTE REVISION (Verificateur Code 08/12/2026):**
- Phase 1 augmentee de 3h -> 5h (encryption API keys obligatoire)
- Phase 2 augmentee de 2h -> 2.5h (validation Zod complete)
- Verification augmentee de 1h -> 2h (tests RLS multi-tenant critiques)

---

## Checklist Pre-Deploy Sprint 16

### Securite (OBLIGATOIRE)
- [ ] API key PAS dans localStorage
- [ ] RLS policies utilisent `auth.uid()` direct (UUID)
- [ ] Webhook verifie organization_id avant write
- [ ] Functions ont SECURITY DEFINER
- [ ] signature_usage a policies INSERT/UPDATE

### Code
- [ ] Pas de `Buffer.isBuffer()` cote client
- [ ] Pas de headers Authorization dupliques
- [ ] Content-Type conditionnel (JSON vs FormData)
- [ ] Error handling robuste sur fetch

### A11y
- [ ] Modal a focus trap
- [ ] Escape ferme le modal
- [ ] Cards navigables au clavier
- [ ] Boutons icon-only ont aria-label
- [ ] Status messages ont aria-live

### Design System
- [ ] Boutons: rounded-[10px]
- [ ] Cards: rounded-[14px]
- [ ] Primary: #7C3AED / Hover: #6D28D9

### Performance
- [ ] useCallback sur handlers
- [ ] useMemo sur calculs
- [ ] Pas de re-renders inutiles

---

## Verification Finale Sprint 16

```bash
# Build TypeScript
npm run build

# Lint
npm run lint

# Verification securite
grep -rn "localStorage" src/
grep -rn "auth.uid()::INT" supabase/
grep -rn "Buffer.isBuffer" src/
```

---

**Auteur:** Master Audit Pipeline  
**Version:** 2.0 (Sprint 16 ajouté)  
**Prochaine action:** Corriger Phase 1 Security Sprint 16 en priorite absolue
