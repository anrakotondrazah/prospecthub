/**
 * Route definitions for Smart 404 / Fuzzy Matching
 * Used by middleware to redirect typos to correct routes
 */

// Routes protegees (necessitent authentification)
export const PROTECTED_ROUTES = [
  '/dashboard',
  '/leads',
  '/companies',
  '/deals',
  '/tasks',
  '/settings',
  '/inbox',
  '/quotes',
  '/products',
  '/lists',
  '/templates',
  '/reports',
  '/base-entreprises',
  '/automations',
  '/campaigns',
  '/forms',
  '/sequences',
  '/tickets',
  '/knowledge-base',
  '/meetings',
  '/documents',
  '/workflows',
] as const

// Routes publiques (accessibles sans auth)
export const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/blog',
  '/faq',
  '/pricing',
  '/features',
  '/features/e-signature',
  '/integrations',
  '/status',
  '/story',
  '/support',
  '/newsletter',
  '/partners',
  '/press',
  '/guides',
  '/help',
  '/careers',
  '/webinars',
  '/use-cases',
  '/changelog',
  '/ai',
  '/docs',
  '/terms',
  '/accessibility',
  '/vulnerabilities',
  '/contact',
  '/cookies',
  '/legal',
  '/privacy',
  '/securite',
  '/onboarding',
  '/auth/login',
  '/auth/register',
  '/auth/verify-email',
  '/auth/callback',
  '/demo',
] as const

// Routes auth (redirection si deja connecte)
export const AUTH_ROUTES = ['/auth/login', '/auth/register'] as const

// Toutes les routes valides pour le fuzzy matching
export const ALL_VALID_ROUTES: readonly string[] = [
  ...PUBLIC_ROUTES,
  ...PROTECTED_ROUTES,
]

// Patterns routes dynamiques (a EXCLURE du fuzzy matching)
export const DYNAMIC_PATTERNS: RegExp[] = [
  /^\/f\/[^/]+$/,                    // /f/[slug] - formulaires publics
  /^\/book\/[^/]+$/,                 // /book/[slug] - booking
  /^\/leads\/[^/]+$/,                // /leads/[id]
  /^\/companies\/[^/]+$/,            // /companies/[id]
  /^\/deals\/[^/]+$/,                // /deals/[id]
  /^\/tasks\/[^/]+$/,                // /tasks/[id]
  /^\/lists\/[^/]+$/,                // /lists/[id]
  /^\/campaigns\/[^/]+$/,            // /campaigns/[id]
  /^\/forms\/[^/]+$/,                // /forms/[id]
  /^\/tickets\/[^/]+$/,              // /tickets/[id]
  /^\/meetings\/[^/]+$/,             // /meetings/[id]
  /^\/meetings\/detail\/[^/]+$/,     // /meetings/detail/[uuid]
  /^\/automations\/[^/]+$/,          // /automations/[uuid]
  /^\/quotes\/[^/]+$/,               // /quotes/[uuid]
  /^\/sequences\/[^/]+$/,            // /sequences/[uuid]
  /^\/documents\/[^/]+$/,            // /documents/[uuid]
  /^\/settings\/.+$/,                // /settings/[...path] - sous-routes settings
  /^\/demo\/.+$/,                    // /demo/[...path] - sous-routes demo
]

/**
 * Normalise un pathname pour comparaison
 * - lowercase
 * - supprime trailing slash (sauf pour /)
 * - trim espaces
 */
export function normalizePathname(pathname: string): string {
  const trimmed = pathname.trim().toLowerCase()
  if (trimmed === '/' || trimmed === '') return '/'
  return trimmed.replace(/\/+$/, '')
}

/**
 * Verifie si une route est dynamique (contient un parametre [id], [slug], etc.)
 */
export function isDynamicRoute(pathname: string): boolean {
  const normalized = normalizePathname(pathname)
  return DYNAMIC_PATTERNS.some((pattern) => pattern.test(normalized))
}

/**
 * Verifie si une route est valide (existe dans la liste ou est une sous-route protegee)
 * Les sous-routes sont seulement valides pour les routes PROTEGEES (ex: /settings/account)
 * Les routes publiques doivent correspondre exactement (ex: /features/e-signature)
 */
export function isValidRoute(pathname: string): boolean {
  const normalized = normalizePathname(pathname)

  // Route exacte
  if (ALL_VALID_ROUTES.includes(normalized)) {
    return true
  }

  // Sous-route d'une route PROTEGEE seulement (ex: /settings/account/profile)
  // Les routes publiques doivent correspondre exactement
  for (const route of PROTECTED_ROUTES) {
    if (normalized.startsWith(route + '/')) {
      return true
    }
  }

  return false
}

/**
 * Verifie si une route est protegee (necessite authentification)
 */
export function isProtectedRoute(pathname: string): boolean {
  const normalized = normalizePathname(pathname)
  return PROTECTED_ROUTES.some(
    (route) => normalized === route || normalized.startsWith(route + '/')
  )
}

/**
 * Verifie si une route est une route d'auth (login/register)
 */
export function isAuthRoute(pathname: string): boolean {
  const normalized = normalizePathname(pathname)
  return AUTH_ROUTES.some((route) => normalized.startsWith(route))
}
