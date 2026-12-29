/**
 * Routing utilities for Smart 404 / Fuzzy Matching
 */

export {
  PROTECTED_ROUTES,
  PUBLIC_ROUTES,
  AUTH_ROUTES,
  ALL_VALID_ROUTES,
  DYNAMIC_PATTERNS,
  normalizePathname,
  isDynamicRoute,
  isValidRoute,
  isProtectedRoute,
  isAuthRoute,
} from './routes'

export {
  levenshteinDistance,
  getSimilarity,
  findBestMatch,
  getRedirectUrl,
  type MatchResult,
} from './fuzzy-match'
