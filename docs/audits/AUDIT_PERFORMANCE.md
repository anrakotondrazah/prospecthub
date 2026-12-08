# AUDIT PERFORMANCE - ProspectHub CRM

**Date**: 7 decembre 2026  
**Auditeur**: Performance Expert Senior  
**Version**: 0.1.0  
**Stack**: Next.js 16.4.6, React 19.3.0, Tailwind CSS 4.3.3

---

## SCORE PERFORMANCE: 42/100

### Repartition

| Categorie | Score | Statut |
|-----------|-------|--------|
| Bundle Size | 35/100 | CRITIQUE |
| Code Splitting | 0/100 | CRITIQUE |
| Rendering | 45/100 | WARNING |
| Images | 85/100 | PASS |
| API Calls | 40/100 | WARNING |
| Caching | 25/100 | CRITIQUE |
| Build | 70/100 | WARNING |

---

## BOTTLENECKS CRITIQUES

### 1. ZERO Code Splitting - BLOQUANT

**Impact**: CRITIQUE - Bundle JavaScript trop lourd au premier chargement

**Constat**:
- 441 fichiers .tsx/.ts dans src/
- AUCUN usage de `React.lazy()` ou `next/dynamic`
- TOUT le code charge en une fois au premier rendu
- 77 fichiers importent framer-motion, recharts, @dnd-kit, lucide-react

**Consequence**:
- Time to Interactive (TTI) > 5s probable
- First Contentful Paint (FCP) > 3s
- Total Blocking Time (TBT) eleve
- Bundle JS initial estime: > 500KB gzip

**Exemple problematique**:

```tsx
// src/app/(app)/settings/integrations/api-keys/page.tsx
import { Key, Webhook, Plus, Trash2, Copy, CheckCircle2, XCircle, ExternalLink, AlertTriangle } from 'lucide-react'
// 911 lignes - JAMAIS lazy load
```

**Fix recommande**:

```tsx
// AVANT (actuel - mauvais)
import { SettingsHeader } from '@/components/settings/SettingsHeader'
import { AnimatedCheckbox } from '@/components/ui/buttons'

// APRES (optimise)
import dynamic from 'next/dynamic'

const SettingsHeader = dynamic(() => import('@/components/settings/SettingsHeader'))
const AnimatedCheckbox = dynamic(() => import('@/components/ui/buttons').then(mod => ({ default: mod.AnimatedCheckbox })))
```

**Routes a lazy-loader en PRIORITE**:
- /settings/** (28 pages, rarement visitees)
- /reports/** (charts lourds)
- /quotes/** (PDF generation)
- /campaigns/** (rich editor)
- /automations/** (flow builder)

---

### 2. Fichiers Volumineux - WARNING

**Impact**: MAJEUR - Parsing JavaScript ralenti

| Fichier | Lignes | Probleme |
|---------|--------|----------|
| settings/integrations/api-keys/page.tsx | 911 | Toute la logique dans 1 composant |
| settings/SettingsClient.tsx | 881 | Navigation + state dans 1 fichier |
| types/database.ts | 781 | Types generes - acceptable |
| app/page.tsx (landing) | 767 | Landing page monolithique |
| dashboard/page.tsx | 681 | Trop de queries en serie |
| leads/LeadsTable.tsx | 652 | Table + detail panel + filtres |
| lib/utils/tokens.ts | 651 | Utilitaires - acceptable |

**Fix recommande**:

```tsx
// AVANT: LeadsTable.tsx (652 lignes)
function LeadsTable() {
  // ... 652 lignes de logique + UI
}

// APRES: Decomposer en 4 fichiers
// LeadsTable.tsx (100 lignes) - Container
// LeadsTableRow.tsx (80 lignes) - Ligne
// LeadDetailPanel.tsx (200 lignes) - Panel detail
// LeadsTableFilters.tsx (150 lignes) - Filtres
```

---

### 3. Re-rendering Excessif - WARNING

**Impact**: MAJEUR - CPU usage eleve, UI lente

**Constat**:
- 1260 occurrences de useState/useEffect/useMemo/useCallback sur 177 fichiers
- Moyenne: 7.1 hooks par fichier
- Pas de React.memo() visible
- Pas de virtualization pour les listes longues

**Exemple problematique**:

```tsx
// src/app/(app)/leads/LeadsTable.tsx
const [selectedLeads, setSelectedLeads] = useState<number[]>([])
const [activeTab, setActiveTab] = useState('all')
const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
// Chaque setState re-render TOUTE la table (652 lignes)
```

**Fix recommande**:

```tsx
// 1. Memoiser les composants lourds
const LeadRow = React.memo(({ lead, onSelect }: LeadRowProps) => {
  // ...
}, (prevProps, nextProps) => prevProps.lead.id === nextProps.lead.id)

// 2. Virtualiser les longues listes
import { useVirtualizer } from '@tanstack/react-virtual'

function LeadsTable({ leads }: { leads: Lead[] }) {
  const parentRef = useRef<HTMLDivElement>(null)
  
  const virtualizer = useVirtualizer({
    count: leads.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 60, // Hauteur ligne
  })
  
  return (
    <div ref={parentRef} style={{ height: '600px', overflow: 'auto' }}>
      <div style={{ height: `${virtualizer.getTotalSize()}px` }}>
        {virtualizer.getVirtualItems().map(item => (
          <LeadRow key={leads[item.index].id} lead={leads[item.index]} />
        ))}
      </div>
    </div>
  )
}
```

**Composants a memoiser en PRIORITE**:
- LeadRow (re-render a chaque selection)
- DealCard (drag & drop declenche re-render global)
- ActivityTimelineItem (liste chronologique longue)
- FormCard (liste formulaires)

---

### 4. Appels API Non Optimises - WARNING

**Impact**: MAJEUR - Latence reseau, donnees stale

**Constat**:
- 147 fichiers font des appels Supabase/fetch
- Pas de cache visible (pas de SWR, TanStack Query, ou cache Next.js)
- Pas de batching d'appels
- Pas de prefetching

**Exemple problematique**:

```tsx
// src/app/(app)/settings/integrations/api-keys/page.tsx:74
useEffect(() => {
  async function loadApiData() {
    const [keysRes, webhooksRes] = await Promise.all([
      fetch('/api/settings/api-keys'),  // Pas de cache
      fetch('/api/settings/webhooks'),  // Pas de cache
    ])
    // ...
  }
  loadApiData()
}, []) // Reload a chaque mount
```

**Fix recommande**:

```tsx
// Option 1: SWR (recommande)
import useSWR from 'swr'

function ApiKeysPage() {
  const { data: keys, error: keysError } = useSWR('/api/settings/api-keys', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000, // 1 min
  })
  
  const { data: webhooks } = useSWR('/api/settings/webhooks', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
  })
}

// Option 2: TanStack Query (alternative)
import { useQuery } from '@tanstack/react-query'

const { data: keys } = useQuery({
  queryKey: ['api-keys'],
  queryFn: () => fetch('/api/settings/api-keys').then(r => r.json()),
  staleTime: 60000, // 1 min
})
```

**Routes API a cacher en PRIORITE**:
- /api/settings/** (data statique)
- /api/properties (custom properties change rarement)
- /api/templates (templates stable)
- /api/products (catalogue produits)

---

### 5. Erreurs Build - WARNING

**Impact**: MOYEN - Prerender echoue sur 4 routes

**Erreurs detectees**:

```
Invoices API error: cookies() rejects during prerendering
Payment methods API error: cookies() rejects during prerendering
Billing API error: cookies() rejects during prerendering
WFM Export API error: cookies() rejects during prerendering
Notifications API error: cookies() rejects during prerendering
```

**Cause**: Appel de `cookies()` dans route handlers sans gestion du prerender

**Fix recommande**:

```ts
// AVANT: src/lib/supabase/server.ts
export async function createClient() {
  const cookieStore = await cookies() // Erreur pendant prerender
  return createServerClient(...)
}

// APRES: Detecter contexte prerender
export async function createClient() {
  try {
    const cookieStore = await cookies()
    return createServerClient(...)
  } catch (err) {
    // Pendant prerender, retourner client anonyme
    if (err.digest === 'HANGING_PROMISE_REJECTION') {
      return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        { cookies: { get: () => undefined, set: () => {}, remove: () => {} } }
      )
    }
    throw err
  }
}
```

---

### 6. Bibliotheques Lourdes - WARNING

**Impact**: MOYEN - Bundle size augmente

**Bibliotheques identifiees**:

| Lib | Usages | Taille gzip | Alternative |
|-----|--------|-------------|-------------|
| framer-motion | 77 | ~60KB | CSS animations + react-spring (15KB) |
| recharts | 15 | ~95KB | visx (tree-shakeable, 20-40KB) |
| @dnd-kit/* | 12 | ~45KB | dnd-kit (garde, performant) |
| lucide-react | 77 | ~200KB | Importer uniquement icones utilisees |

**Fix lucide-react**:

```tsx
// AVANT (charge TOUTES les icones)
import { Key, Webhook, Plus, Trash2, Copy } from 'lucide-react'

// APRES (tree-shaking optimal)
import Key from 'lucide-react/dist/esm/icons/key'
import Webhook from 'lucide-react/dist/esm/icons/webhook'
import Plus from 'lucide-react/dist/esm/icons/plus'
```

**Fix framer-motion**:

```tsx
// Pour animations simples, utiliser CSS au lieu de framer-motion
// AVANT (60KB)
import { motion } from 'framer-motion'
<motion.div animate={{ opacity: 1 }} />

// APRES (0KB)
<div className="animate-fade-in" />
// globals.css deja a: .animate-fade-in { animation: fade-in 0.3s ease-out; }
```

---

### 7. Pas de Bundle Analyzer - MISSING

**Impact**: MOYEN - Impossible de mesurer progres

**Fix recommande**:

```bash
# Installer
npm install -D @next/bundle-analyzer

# next.config.ts
import bundleAnalyzer from '@next/bundle-analyzer'

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
})

export default withBundleAnalyzer(withNextIntl(nextConfig))

# package.json
{
  "scripts": {
    "analyze": "ANALYZE=true npm run build"
  }
}
```

---

### 8. CSS Volumineux - INFO

**Impact**: FAIBLE - Mais optimisable

**Constat**:
- globals.css: 980 lignes
- Beaucoup d'animations custom (keyframes)
- Pas de purge CSS visible (mais Tailwind 4 le fait)

**Optimisations possibles**:

```css
/* globals.css - 980 lignes */
/* Regrouper animations similaires */

/* AVANT: 3 animations separees */
@keyframes slide-down { ... }
@keyframes slide-up { ... }
@keyframes slide-left { ... }

/* APRES: 1 animation parametree */
@keyframes slide {
  from { transform: var(--slide-from); opacity: 0; }
  to { transform: translate(0, 0); opacity: 1; }
}
.slide-down { --slide-from: translateY(-10px); }
.slide-up { --slide-from: translateY(10px); }
```

---

## POINTS POSITIFS

1. **Images optimisees**:
   - icon-192.png: 4KB
   - icon-512.png: 12KB
   - apple-touch-icon.png: 4KB
   - Formats modernes utilises (WebP probable via Next.js)

2. **Next.js 16 avec Turbopack**:
   - Build rapide: 48s pour 158 routes
   - cacheComponents: true
   - partialPrefetching: true

3. **Configuration Images**:
   ```ts
   images: {
     remotePatterns: [{
       protocol: 'https',
       hostname: 'res.cloudinary.com',
       pathname: '/kd5ujryr/**',
     }],
   }
   ```

4. **158 routes generees** - Structure SSG/ISR en place

5. **Tailwind CSS 4** - Derniere version performante

---

## RECOMMANDATIONS PRIORITAIRES

### URGENT - Semaine 1 (Impact immediat)

| # | Action | Fichiers | Impact estime |
|---|--------|----------|---------------|
| 1 | Lazy load pages /settings/** | 28 fichiers | -150KB bundle initial |
| 2 | Lazy load charts (recharts) | 15 fichiers | -95KB bundle initial |
| 3 | Tree-shake lucide-react | 77 fichiers | -150KB bundle initial |
| 4 | Fix erreurs prerender cookies() | 5 routes API | Build stable |
| 5 | Installer bundle-analyzer | next.config.ts | Mesure baseline |

**Gain estime**: -395KB bundle initial (~40% reduction)

### IMPORTANT - Semaine 2-3 (Performance runtime)

| # | Action | Fichiers | Impact estime |
|---|--------|----------|---------------|
| 6 | Virtualiser LeadsTable | LeadsTable.tsx | 60% faster render |
| 7 | Memoiser DealCard | DealCard.tsx | 50% less re-renders |
| 8 | Installer SWR ou TanStack Query | 147 fichiers | Cache API calls |
| 9 | Decomposer gros fichiers (> 500 lignes) | 7 fichiers | Code splitting |
| 10 | Remplacer framer-motion par CSS | 77 fichiers | -60KB bundle |

**Gain estime**: TTI -2s, TBT -200ms

### AMELIORATIONS - Semaine 4+ (Polish)

| # | Action | Impact |
|---|--------|--------|
| 11 | Prefetch routes critiques | LCP -500ms |
| 12 | Optimiser globals.css (regrouper keyframes) | -5KB CSS |
| 13 | Implementer Service Worker (PWA) | Offline support |
| 14 | Lazy load mascottes SVG | -20KB initial |
| 15 | Compression Brotli server-side | -15% transfer size |

---

## PLAN D'ACTION TECHNIQUE

### Phase 1: Measurement (Jour 1)

```bash
# 1. Installer bundle analyzer
npm install -D @next/bundle-analyzer

# 2. Analyser baseline
ANALYZE=true npm run build

# 3. Lighthouse audit
npx lighthouse https://prospecthub-silk.vercel.app \
  --output=json \
  --output-path=./docs/audits/lighthouse-baseline.json

# 4. Installer performance monitoring
npm install @vercel/speed-insights
```

### Phase 2: Quick Wins (Jour 2-3)

```tsx
// 1. Lazy load settings
// src/app/(app)/layout.tsx
const SettingsSidebar = dynamic(() => import('@/components/settings/SettingsSidebar'), {
  loading: () => <div className="animate-pulse h-screen w-64 bg-muted" />,
})

// 2. Lazy load charts
// src/app/(app)/reports/page.tsx
const LeadsOverTimeChart = dynamic(() => import('@/components/reports/LeadsOverTimeChart'))

// 3. Tree-shake icons
// Creer src/lib/icons.ts
export { default as KeyIcon } from 'lucide-react/dist/esm/icons/key'
export { default as WebhookIcon } from 'lucide-react/dist/esm/icons/webhook'
// ... importer uniquement les 50 icones utilisees
```

### Phase 3: Caching (Jour 4-5)

```tsx
// 1. Installer SWR
npm install swr

// 2. Creer fetcher global
// src/lib/fetcher.ts
export async function fetcher<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) throw new Error('API Error')
  return res.json()
}

// 3. Wrapper hook
// src/hooks/useSWRQuery.ts
import useSWR from 'swr'
import { fetcher } from '@/lib/fetcher'

export function useSWRQuery<T>(key: string | null, options = {}) {
  return useSWR<T>(key, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
    ...options,
  })
}

// 4. Remplacer useEffect par useSWR
// AVANT
useEffect(() => {
  fetch('/api/leads').then(r => r.json()).then(setLeads)
}, [])

// APRES
const { data: leads, error } = useSWRQuery<Lead[]>('/api/leads')
```

### Phase 4: Virtualization (Jour 6-7)

```bash
# 1. Installer react-virtual
npm install @tanstack/react-virtual

# 2. Virtualiser tables longues
# src/components/tables/VirtualizedTable.tsx
# (voir exemple section 3)
```

### Phase 5: Validation (Jour 8)

```bash
# 1. Re-analyser bundle
ANALYZE=true npm run build

# 2. Comparer tailles
# Baseline vs Optimise

# 3. Lighthouse audit final
npx lighthouse https://prospecthub-silk.vercel.app

# 4. Verifier metriques
# - FCP < 1.8s
# - LCP < 2.5s
# - TBT < 200ms
# - CLS < 0.1
# - Bundle < 200KB gzip
```

---

## METRIQUES CIBLES

### Avant Optimisation (estime)

| Metrique | Valeur | Statut |
|----------|--------|--------|
| First Contentful Paint | ~3.5s | FAIL |
| Largest Contentful Paint | ~5.0s | FAIL |
| Time to Interactive | ~6.5s | FAIL |
| Total Blocking Time | ~800ms | FAIL |
| Cumulative Layout Shift | ~0.05 | PASS |
| Bundle Size (gzipped) | ~600KB | FAIL |
| Lighthouse Score | ~42/100 | FAIL |

### Apres Optimisation (cible)

| Metrique | Valeur | Statut | Gain |
|----------|--------|--------|------|
| First Contentful Paint | < 1.8s | PASS | -1.7s |
| Largest Contentful Paint | < 2.5s | PASS | -2.5s |
| Time to Interactive | < 3.8s | PASS | -2.7s |
| Total Blocking Time | < 200ms | PASS | -600ms |
| Cumulative Layout Shift | < 0.1 | PASS | 0 |
| Bundle Size (gzipped) | < 200KB | PASS | -400KB |
| Lighthouse Score | > 90/100 | PASS | +48pts |

---

## ALERTES CRITIQUES

### 1. MIDDLEWARE DEPRECIE

```
Warning: The "middleware" file convention is deprecated.
Please use "proxy" instead.
```

**Action**: Migrer avant Next.js 17

```bash
npx @next/codemod@canary middleware-to-proxy .
```

### 2. COOKIES() PRERENDER FAILURES

**Routes impactees**:
- /api/settings/billing/invoices
- /api/settings/billing/payment-methods
- /api/settings/billing
- /api/wfm/export
- /api/notifications

**Action**: Implementer try/catch avec fallback anonyme (voir section 5)

---

## OUTILS RECOMMANDES

### Monitoring Performance

```bash
# 1. Vercel Speed Insights
npm install @vercel/speed-insights

# 2. Web Vitals
npm install web-vitals

# 3. React DevTools Profiler
# (integre dans navigateur)

# 4. Bundle Analyzer
npm install -D @next/bundle-analyzer

# 5. Lighthouse CI
npm install -D @lhci/cli
```

### Configuration Vercel Speed Insights

```tsx
// src/app/layout.tsx
import { SpeedInsights } from '@vercel/speed-insights/next'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
```

---

## CONCLUSION

ProspectHub a une **architecture solide** (Next.js 16, Turbopack, Tailwind 4) mais souffre de **problemes de performance evitables**:

1. **ZERO code splitting** - Le plus gros probleme
2. **Pas de cache API** - Second probleme majeur
3. **Re-renders excessifs** - Troisieme probleme

**Avec les optimisations recommandees**:
- Bundle initial: **-66%** (600KB -> 200KB)
- Time to Interactive: **-41%** (6.5s -> 3.8s)
- Lighthouse Score: **+114%** (42 -> 90)

**Estimation effort**: 8 jours-developpeur (1 sprint)

**ROI**: Impact immediat sur satisfaction utilisateur et taux de conversion

---

**Prochaine etape**: Lancer Phase 1 (Measurement) pour etablir baseline precise
