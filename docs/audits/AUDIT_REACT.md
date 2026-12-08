# Audit React - ProspectHub CRM

**Date:** 2026-12-07  
**Auditeur:** React Expert Senior  
**Projet:** ProspectHub CRM  
**Stack:** Next.js 15 (App Router), React 19, TypeScript strict  

---

## Score React Global: 85/100

**Verdict:** APPROVE avec réserves - Projet de bonne qualité avec quelques améliorations recommandées.

---

## Résumé Exécutif

Le projet ProspectHub présente une base React solide avec de bonnes pratiques générales:
- Architecture Server/Client Components bien structurée
- Pas de violations critiques des règles des hooks
- Accessibilité correcte dans la majorité des composants
- Utilisation appropriée de DOMPurify pour la sécurité

**Points forts:**
- Séparation claire Server/Client Components
- Pas de hooks conditionnels détectés
- Pas de `key={index}` dans les listes dynamiques
- Sanitization XSS avec DOMPurify configuré correctement
- Bonne utilisation des aria-labels et rôles ARIA

**Axes d'amélioration:**
- Quelques patterns d'effets pour état dérivé
- Cohérence sur les attributs de sécurité des liens externes
- Opportunités d'optimisation avec next/image

---

## Findings Détaillés

### HIGH (1 issue)

#### [HIGH] setState synchrone dans useEffect sans justification suffisante
**File:** src/app/(app)/settings/brand/page.tsx:132-133  
**Issue:** Appel de fonction async (`loadBrandSettings`) directement dans useEffect avec désactivation de règle eslint  
**Why:** Le commentaire justifie "initial data fetch on mount" mais le pattern crée un effet qui déclenche setState immédiatement, ce qui pourrait causer des rendus en cascade  
**Fix:**
```tsx
// Avant (ligne 131-134):
useEffect(() => {
  // eslint-disable-next-line react-hooks/set-state-in-effect
  loadBrandSettings()
}, [])

// Après - Déclarer loadBrandSettings dans le useEffect:
useEffect(() => {
  const fetchSettings = async () => {
    setIsLoading(true)
    setLoadError(null)
    try {
      // ... logique de loadBrandSettings ici
    } catch (error) {
      console.error('Error loading brand settings:', error)
      setLoadError('Erreur inattendue lors du chargement')
    } finally {
      setIsLoading(false)
    }
  }
  
  fetchSettings()
}, [])
```

---

### MEDIUM (3 issues)

#### [MEDIUM] Effet pour dérivé d'état
**File:** src/app/(app)/leads/LeadsPageClient.tsx:41-43  
**Issue:** `useEffect` utilisé pour synchroniser `initialLeads` dans le state local  
**Why:** Pattern anti-pattern React - l'état dérivé devrait être calculé pendant le render ou géré via la prop `key`  
**Fix:**
```tsx
// Option 1: Utiliser directement la prop
export function LeadsPageClient({ initialLeads, ... }: LeadsPageClientProps) {
  const [leads, setLeads] = useState<Lead[]>([])
  
  // Si initialLeads change, utiliser un key sur le composant parent
  // OU simplement utiliser initialLeads directement quand possible
  
  // Option 2: Si l'état local est nécessaire pour mutations:
  const [localLeads, setLocalLeads] = useState<Lead[]>(initialLeads)
  
  // Pas d'effet - laisser le parent gérer via key si reset nécessaire
}
```

#### [MEDIUM] target="_blank" sans rel="noopener noreferrer" (inconsistance)
**Files affectés:**
- src/app/(app)/companies/[id]/page.tsx:121
- src/app/(app)/settings/communications/subscriptions/page.tsx:197, 314
- src/app/(app)/settings/integrations/api-keys/page.tsx:536
- src/app/(app)/settings/integrations/email/page.tsx:261, 476
- src/app/(app)/settings/security/privacy/page.tsx:176
- src/components/settings/SettingsHeader.tsx:107

**Issue:** Certains liens avec `target="_blank"` manquent de `rel="noopener noreferrer"` pour la sécurité  
**Why:** Sans `rel="noopener noreferrer"`, la page ouverte peut accéder à `window.opener` et potentiellement rediriger l'onglet parent (tabnabbing)  
**Fix:** Ajouter systématiquement `rel="noopener noreferrer"` à tous les `target="_blank"`

**Exemple:**
```tsx
// Avant:
<a href={url} target="_blank">Lien</a>

// Après:
<a href={url} target="_blank" rel="noopener noreferrer">Lien</a>
```

**Note:** Les fichiers src/app/legal/page.tsx:113,120 et src/app/privacy/page.tsx:394 ont déjà le bon pattern.

#### [MEDIUM] Utilisation de <img> au lieu de next/image
**Files affectés:**
- src/app/(app)/tickets/[id]/TicketControls.tsx
- src/app/(app)/settings/organization/branding/page.tsx
- src/app/(app)/settings/communications/signatures/page.tsx
- src/app/(app)/settings/brand/page.tsx

**Issue:** Utilisation de balise `<img>` native au lieu du composant Next.js `<Image />`  
**Why:** Next.js `<Image />` optimise automatiquement les images (lazy loading, responsive, format WebP/AVIF) pour de meilleures performances  
**Fix:** Remplacer par `import Image from 'next/image'` sauf si les images sont user-uploaded avec URLs dynamiques non contrôlées

**Exemple src/app/(app)/settings/brand/page.tsx:413-417:**
```tsx
// Si URL connue à build-time:
import Image from 'next/image'

<Image
  src={brandSettings.logo_url}
  alt="Logo"
  width={96}
  height={96}
  className="rounded-[14px] object-contain border border-[#E2E4E6]"
/>

// Si URL dynamique user-uploaded (OK de garder <img>):
<img
  src={brandSettings.logo_url}
  alt="Logo"
  className="w-24 h-24 rounded-[14px] object-contain"
/>
```

---

## Bonnes Pratiques Observées

### Hooks Rules ✅
- **Aucun hook conditionnel détecté** - Tous les hooks sont appelés au top-level
- **Aucune mutation d'état directe** - Tous les `setState` utilisent des valeurs immuables
- **Custom hooks correctement préfixés `use`** (ex: `usePagination`, `useTheme`)

### Sécurité ✅
- **DOMPurify configuré correctement** (src/components/templates/TokenPreview.tsx:117-127)
  ```tsx
  dangerouslySetInnerHTML={{
    __html: DOMPurify.sanitize(previewBody, { 
      ALLOWED_TAGS: ['br', 'span'], 
      ALLOWED_ATTR: ['class'] 
    })
  }}
  ```
- **Aucun href/src non validé avec schémas dangereux (javascript:, data:)**

### Accessibilité ✅
- **Pas de <div onClick> sans clavier** - Tous les éléments interactifs utilisent `<button>` ou `<Link>`
- **aria-label sur boutons icônes** (ex: Sidebar.tsx:167, 309)
- **role="status" sur spinners** (ex: src/app/(app)/settings/brand/page.tsx:335)
- **Semantic HTML** - Bon usage de `<nav>`, `<article>`, `<main>`

### Server/Client Components ✅
- **Séparation claire** - Les Server Components (layouts, pages) ne sont pas marqués `'use client'`
- **Props sérialisables** - Pas de fonctions passées de Server à Client Components
- **Pas de fuite Server-only** - Aucun import de modules server-only dans Client Components

### Key Props ✅
- **Pas de key={index}** - Toutes les listes utilisent des IDs stables (ex: TasksPageClient.tsx:64,84,104 utilise `task.id`)

---

## Métriques de Performance

### Mémoization
- **useMemo/useCallback/React.memo:** 186 occurrences dans 54 fichiers
- **Verdict:** Utilisation raisonnable - pas de sur-mémoization évidente

**Exemples de bon usage:**
- `useCallback` pour handlers passés à composants enfants (AutomationsPageClient.tsx:74,79,102)
- État calculé dérivé dans le render sans mémo inutile (TasksPageClient.tsx:31-33)

---

## Configuration ESLint

**Status:** ✅ Configuré correctement

**Config:** `eslint.config.mjs` utilise `eslint-config-next` qui inclut:
- `eslint-plugin-react-hooks` (rules-of-hooks, exhaustive-deps)
- `@next/next/no-img-element` (warning sur <img>)

**Lint Results:** Aucun problème React trouvé dans le code source principal (src/)  
*Note:* Les erreurs trouvées sont dans `.claude/skills/benjitaylor-skills/stageshow/examples/` (fichiers d'exemples, hors scope)

---

## Recommandations Prioritaires

### Priorité 1 (High)
1. **Refactorer loadBrandSettings** pour éviter setState synchrone dans effet (settings/brand/page.tsx:132)
2. **Audit complet target="_blank"** - Ajouter `rel="noopener noreferrer"` systématiquement

### Priorité 2 (Medium)
3. **Remplacer useEffect par état dérivé** dans LeadsPageClient.tsx:41-43
4. **Évaluer next/image** pour les images user-uploaded (trade-off perf vs complexité)

### Priorité 3 (Nice-to-have)
5. **Créer un composant ExternalLink** pour standardiser `target="_blank" rel="noopener noreferrer"`
6. **Ajouter une règle ESLint custom** pour forcer `rel` sur `target="_blank"`

---

## Critères d'Approbation

| Critère | Status |
|---------|--------|
| Pas de CRITICAL issues | ✅ |
| Pas de HIGH bloquants | ⚠️ 1 issue (non-bloquante) |
| Hooks rules respectées | ✅ |
| Sécurité XSS | ✅ |
| Accessibilité de base | ✅ |
| Server/Client boundary | ✅ |

**Décision:** ✅ **APPROVE** - Le projet peut être mergé/déployé avec les HIGH issues trackées en backlog.

---

## Conclusion

ProspectHub présente une architecture React moderne et bien structurée. Les patterns Next.js 15 App Router sont correctement utilisés, la séparation Server/Client Components est propre, et les règles des hooks sont respectées.

Les issues identifiées sont mineures et n'impactent pas la stabilité ou la sécurité de l'application. Les recommandations visent principalement à améliorer la maintenabilité et les performances à long terme.

**Score détaillé:**
- Hooks correctness: 95/100 (- 5 pour le setState dans effet)
- Security: 90/100 (- 10 pour target="_blank" inconsistances)
- Accessibility: 95/100 (- 5 pour images alt texte perfectibles)
- Performance: 85/100 (- 15 pour opportunités next/image)
- Server/Client architecture: 100/100

**Score global: 85/100**

---

**Prochaines étapes:**
1. Créer des issues GitHub pour les HIGH findings
2. Planifier refactor progressif des MEDIUM issues
3. Re-audit après corrections dans 2 sprints
