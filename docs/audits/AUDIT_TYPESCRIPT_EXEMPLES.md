# Exemples de Corrections TypeScript - ProspectHub

Ce document accompagne `AUDIT_TYPESCRIPT.md` avec des exemples concrets de corrections pour chaque problème identifié.

---

## 1. Remplacer `catch (err: any)` par `catch (err: unknown)`

### Fichier: `src/app/(app)/lists/[id]/ListDetailClient.tsx`

#### Ligne 133 (AVANT)
```typescript
} catch (err: any) {
  console.error('Error adding members:', err)
  setError(err.message || 'Erreur lors de l\'ajout')
}
```

#### Ligne 133 (APRÈS)
```typescript
} catch (err: unknown) {
  const message = err instanceof Error ? err.message : 'Erreur lors de l\'ajout'
  console.error('Error adding members:', err)
  setError(message)
}
```

---

### Fichier: `src/components/properties/CreatePropertyModal.tsx`

#### Ligne 124 (AVANT)
```typescript
} catch (err: any) {
  console.error('Error creating property:', err)
  setError(err.message || 'Erreur lors de la création')
}
```

#### Ligne 124 (APRÈS)
```typescript
} catch (err: unknown) {
  const message = err instanceof Error ? err.message : 'Erreur lors de la création'
  console.error('Error creating property:', err)
  setError(message)
}
```

---

### Pattern réutilisable

Créer un helper pour extraire le message:

```typescript
// src/lib/utils/error.ts
export function getErrorMessage(error: unknown, fallback = 'Une erreur est survenue'): string {
  if (error instanceof Error) return error.message
  if (typeof error === 'string') return error
  return fallback
}

// Utilisation
} catch (err: unknown) {
  console.error('Error:', err)
  setError(getErrorMessage(err, 'Erreur lors de la création'))
}
```

---

## 2. Valider process.env au démarrage

### Fichier: `src/lib/supabase/client.ts`

#### AVANT
```typescript
import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
```

#### APRÈS
```typescript
import { createBrowserClient } from '@supabase/ssr'

// Validation au chargement du module
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!SUPABASE_URL) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable')
}

if (!SUPABASE_ANON_KEY) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable')
}

export function createClient() {
  return createBrowserClient(SUPABASE_URL, SUPABASE_ANON_KEY)
}
```

**Appliquer le même pattern dans:**
- `src/lib/supabase/server.ts`
- `src/lib/supabase/middleware.ts`

---

## 3. Remplacer props `any` par types précis

### Fichier: `src/components/modals/CreateDealModal.tsx`

#### AVANT
```typescript
type CreateDealModalProps = {
  isOpen: boolean
  onClose: () => void
  onDealCreated: (deal: any) => void
}
```

#### APRÈS
```typescript
import type { Database } from '@/types/database'

type Deal = Database['public']['Tables']['deals']['Row']

type CreateDealModalProps = {
  isOpen: boolean
  onClose: () => void
  onDealCreated: (deal: Deal) => void
}
```

---

### Fichier: `src/components/properties/CreatePropertyModal.tsx`

#### AVANT
```typescript
type CreatePropertyModalProps = {
  isOpen: boolean
  onClose: () => void
  onPropertyCreated: (property: any) => void
}
```

#### APRÈS
```typescript
import type { Database } from '@/types/database'

type Property = Database['public']['Tables']['properties']['Row']

type CreatePropertyModalProps = {
  isOpen: boolean
  onClose: () => void
  onPropertyCreated: (property: Property) => void
}
```

---

## 4. Remplacer `.catch(() => ({}))` par gestion explicite

### Fichier: `src/app/(app)/forms/FormsPageClient.tsx`

#### AVANT (lignes 102-104)
```typescript
const errorData = await res.json().catch(() => ({}))
throw new Error(errorData.message || 'Erreur lors de la création')
```

#### APRÈS
```typescript
let errorData: { message?: string } = {}
try {
  errorData = await res.json()
} catch (parseError) {
  console.error('Failed to parse error response:', parseError)
}
throw new Error(errorData.message || 'Erreur lors de la création')
```

---

### Fichier: `src/app/(app)/campaigns/CampaignsPageClient.tsx`

#### AVANT (ligne 92)
```typescript
const errorData = await res.json().catch(() => ({}))
```

#### APRÈS
```typescript
let errorData: { message?: string } = {}
try {
  errorData = await res.json()
} catch (parseError) {
  console.error('Failed to parse error response:', parseError)
  // Keep empty object as fallback
}
```

---

## 5. Ajouter logging dans empty catch blocks

### Fichier: `src/app/(app)/meetings/[id]/MeetingSlotsEditor.tsx`

#### AVANT (lignes 60-62)
```typescript
} catch {
  // Silent fail on refresh - we have initial data
}
```

#### APRÈS
```typescript
} catch (error) {
  console.error('[MeetingSlotsEditor] Failed to fetch slots:', error)
  // Silent fail acceptable here - we have initial data
}
```

---

## 6. Réduire type assertions `as`

### Pattern: organization_id

#### AVANT
```typescript
// src/app/(app)/automations/page.tsx:66
const orgId = profile.organization_id as number
```

#### APRÈS - Option 1: Type guard
```typescript
function assertNumber(value: unknown, name: string): asserts value is number {
  if (typeof value !== 'number') {
    throw new Error(`${name} must be a number, got ${typeof value}`)
  }
}

const orgId = profile.organization_id
assertNumber(orgId, 'organization_id')
// orgId is now typed as number
```

#### APRÈS - Option 2: Narrowing
```typescript
if (typeof profile.organization_id !== 'number') {
  throw new Error('Invalid organization_id')
}
const orgId = profile.organization_id  // Type: number
```

---

### Pattern: Double assertion `as unknown as Type`

#### AVANT
```typescript
// src/app/(app)/campaigns/[id]/page.tsx:120
campaign = transformCampaign(data as unknown as SupabaseRawCampaign)
```

#### APRÈS - Utiliser Zod
```typescript
import { z } from 'zod'

const SupabaseRawCampaignSchema = z.object({
  id: z.number(),
  uuid: z.string(),
  name: z.string(),
  // ... autres champs
})

type SupabaseRawCampaign = z.infer<typeof SupabaseRawCampaignSchema>

// Dans le code
const rawCampaign = SupabaseRawCampaignSchema.parse(data)
campaign = transformCampaign(rawCampaign)
```

---

### Pattern: `as any` (LE PIRE!)

#### AVANT
```typescript
// src/components/modals/CreateDealModal.tsx:206
onClick={() => setPriority(option.value as any)}
```

#### APRÈS
```typescript
// 1. Définir le type
type Priority = 'low' | 'medium' | 'high' | 'urgent'

// 2. Type guard
function isPriority(value: unknown): value is Priority {
  return ['low', 'medium', 'high', 'urgent'].includes(value as string)
}

// 3. Utiliser
onClick={() => {
  if (isPriority(option.value)) {
    setPriority(option.value)
  }
}}
```

---

## 7. Remplacer console.log par logger structuré

### Créer le logger utility

```typescript
// src/lib/utils/logger.ts

type LogLevel = 'info' | 'warn' | 'error' | 'debug'

type LogContext = Record<string, unknown>

class Logger {
  private isDev = process.env.NODE_ENV === 'development'

  private log(level: LogLevel, message: string, context?: LogContext) {
    const timestamp = new Date().toISOString()
    const contextStr = context ? ` ${JSON.stringify(context)}` : ''

    if (this.isDev) {
      const logFn = level === 'error' ? console.error : 
                   level === 'warn' ? console.warn : 
                   console.log
      logFn(`[${timestamp}] [${level.toUpperCase()}] ${message}${contextStr}`)
    } else if (level === 'error' || level === 'warn') {
      // En production, envoyer vers service de logging
      // Ex: Sentry, LogRocket, Datadog, etc.
      this.sendToLoggingService(level, message, context)
    }
  }

  private sendToLoggingService(level: LogLevel, message: string, context?: LogContext) {
    // TODO: Implémenter intégration avec service de logging
    // Exemple avec Sentry:
    // if (level === 'error') {
    //   Sentry.captureException(new Error(message), { extra: context })
    // }
  }

  info(message: string, context?: LogContext) {
    this.log('info', message, context)
  }

  warn(message: string, context?: LogContext) {
    this.log('warn', message, context)
  }

  error(message: string, error?: unknown, context?: LogContext) {
    const errorContext = error instanceof Error ? {
      ...context,
      errorMessage: error.message,
      errorStack: error.stack,
    } : context

    this.log('error', message, errorContext)
  }

  debug(message: string, context?: LogContext) {
    if (this.isDev) {
      this.log('debug', message, context)
    }
  }
}

export const logger = new Logger()
```

### Utilisation

#### AVANT
```typescript
console.log('User created:', user)
console.error('Error creating user:', error)
```

#### APRÈS
```typescript
import { logger } from '@/lib/utils/logger'

logger.info('User created', { userId: user.id, email: user.email })
logger.error('Error creating user', error, { userId: user.id })
```

---

## 8. JSON.parse sécurisé

### Créer l'helper

```typescript
// src/lib/utils/json.ts

export function safeJSONParse<T>(
  value: string | null | undefined,
  fallback: T
): T {
  if (!value) return fallback

  try {
    return JSON.parse(value) as T
  } catch (error) {
    console.error('Failed to parse JSON:', error)
    return fallback
  }
}

// Version avec validation Zod
import { z } from 'zod'

export function safeJSONParseWithSchema<T>(
  value: string | null | undefined,
  schema: z.ZodSchema<T>,
  fallback: T
): T {
  if (!value) return fallback

  try {
    const parsed = JSON.parse(value)
    return schema.parse(parsed)
  } catch (error) {
    console.error('Failed to parse or validate JSON:', error)
    return fallback
  }
}
```

### Utilisation

#### AVANT
```typescript
// src/app/(app)/settings/account/regional/page.tsx:78
const parsed = JSON.parse(localSettings)
```

#### APRÈS - Option 1: Helper simple
```typescript
import { safeJSONParse } from '@/lib/utils/json'

const parsed = safeJSONParse(localSettings, {
  timezone: 'Europe/Paris',
  dateFormat: 'DD/MM/YYYY',
  // ... valeurs par défaut
})
```

#### APRÈS - Option 2: Avec Zod
```typescript
import { safeJSONParseWithSchema } from '@/lib/utils/json'
import { z } from 'zod'

const SettingsSchema = z.object({
  timezone: z.string(),
  dateFormat: z.string(),
  numberFormat: z.string(),
  currency: z.string(),
})

const parsed = safeJSONParseWithSchema(
  localSettings,
  SettingsSchema,
  {
    timezone: 'Europe/Paris',
    dateFormat: 'DD/MM/YYYY',
    numberFormat: '1 234,56',
    currency: 'EUR',
  }
)
```

---

## 9. Configuration ESLint stricte

### Fichier: `eslint.config.mjs` ou `.eslintrc.json`

```json
{
  "extends": ["next/core-web-vitals"],
  "rules": {
    // TypeScript strict
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/no-non-null-assertion": "warn",
    "@typescript-eslint/no-unsafe-assignment": "warn",
    "@typescript-eslint/no-unsafe-call": "warn",
    "@typescript-eslint/no-unsafe-member-access": "warn",
    
    // Console
    "no-console": ["warn", { "allow": ["error", "warn"] }],
    
    // React Hooks
    "react-hooks/exhaustive-deps": "error",
    
    // Best practices
    "prefer-const": "error",
    "no-var": "error"
  }
}
```

---

## 10. Pre-commit hooks (Husky + lint-staged)

### Installation

```bash
npm install -D husky lint-staged
npx husky init
```

### Configuration

#### `.husky/pre-commit`
```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

npx lint-staged
```

#### `package.json`
```json
{
  "scripts": {
    "typecheck": "tsc --noEmit",
    "prepare": "husky"
  },
  "lint-staged": {
    "*.{ts,tsx}": [
      "eslint --fix",
      "npm run typecheck"
    ]
  }
}
```

---

## Checklist de Corrections

### Sprint 1 - Type Safety Critique (1 jour)

- [ ] `src/app/(app)/lists/[id]/ListDetailClient.tsx` - 3x `catch (err: any)`
- [ ] `src/app/(app)/settings/properties/page.tsx` - 1x `catch (err: any)`
- [ ] `src/components/modals/CreateDealModal.tsx` - 1x `catch (err: any)`
- [ ] `src/components/properties/CreatePropertyModal.tsx` - 1x `catch (err: any)`
- [ ] `src/components/properties/PropertyEditor.tsx` - 2x `catch (err: any)`
- [ ] `src/components/tickets/CreateTicketModal.tsx` - 1x `catch (err: any)`
- [ ] `src/components/views/CreateViewModal.tsx` - 1x `catch (err: any)`
- [ ] `src/lib/supabase/client.ts` - Valider process.env
- [ ] `src/lib/supabase/server.ts` - Valider process.env
- [ ] `src/lib/supabase/middleware.ts` - Valider process.env
- [ ] `src/app/(app)/forms/FormsPageClient.tsx` - 2x `.catch(() => ({}))`
- [ ] `src/app/(app)/campaigns/CampaignsPageClient.tsx` - 1x `.catch(() => ({}))`

### Sprint 2 - Type Assertions (2 jours)

- [ ] Créer `src/lib/utils/error.ts` (helper getErrorMessage)
- [ ] Créer `src/lib/utils/json.ts` (safeJSONParse)
- [ ] `src/components/modals/CreateDealModal.tsx` - Type prop `onDealCreated`
- [ ] `src/components/properties/CreatePropertyModal.tsx` - Type prop `onPropertyCreated`
- [ ] `src/components/views/CreateViewModal.tsx` - Type prop `onViewCreated`
- [ ] Ajouter type guards pour organization_id (10+ fichiers)
- [ ] Remplacer `as any` par types propres (priorité haute)
- [ ] Remplacer JSON.parse unsafe (16+ fichiers)

### Sprint 3 - Best Practices (1 jour)

- [ ] Créer `src/lib/utils/logger.ts`
- [ ] Remplacer console.log/error/warn (139 fichiers - automatisable)
- [ ] Configurer ESLint strict rules
- [ ] Installer Husky + lint-staged

---

**Document créé le:** 2026-12-07  
**À utiliser avec:** `docs/audits/AUDIT_TYPESCRIPT.md`
