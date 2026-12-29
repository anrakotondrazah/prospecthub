/**
 * Tests pour le middleware Smart 404 / Fuzzy Matching
 *
 * Pour executer ces tests:
 * 1. npm install -D vitest
 * 2. npx vitest tests/middleware.test.ts
 */

import { describe, it, expect } from 'vitest'
import {
  getSimilarity,
  findBestMatch,
  levenshteinDistance,
} from '../src/lib/routing/fuzzy-match'
import {
  isDynamicRoute,
  isValidRoute,
  normalizePathname,
  isProtectedRoute,
  isAuthRoute,
} from '../src/lib/routing/routes'

describe('Levenshtein Distance', () => {
  it('should return 0 for identical strings', () => {
    expect(levenshteinDistance('hello', 'hello')).toBe(0)
  })

  it('should return string length for empty comparison', () => {
    expect(levenshteinDistance('hello', '')).toBe(5)
    expect(levenshteinDistance('', 'hello')).toBe(5)
  })

  it('should count single character changes', () => {
    expect(levenshteinDistance('cat', 'bat')).toBe(1)
    expect(levenshteinDistance('cat', 'car')).toBe(1)
  })

  it('should count insertions', () => {
    expect(levenshteinDistance('setting', 'settings')).toBe(1)
    expect(levenshteinDistance('compagnie', 'compagnies')).toBe(1)
  })
})

describe('getSimilarity', () => {
  it('should return 1 for identical strings', () => {
    expect(getSimilarity('dashboard', 'dashboard')).toBe(1)
  })

  it('should return high score for similar typos', () => {
    // compagnie vs compagnies = 1 char diff, 10 chars max = 90%
    expect(getSimilarity('compagnie', 'compagnies')).toBeGreaterThanOrEqual(0.65)

    // setting vs settings = 1 char diff, 8 chars max = 87.5%
    expect(getSimilarity('setting', 'settings')).toBeGreaterThanOrEqual(0.65)

    // dashbord vs dashboard = 1 char diff
    expect(getSimilarity('dashbord', 'dashboard')).toBeGreaterThanOrEqual(0.65)
  })

  it('should return low score for unrelated strings', () => {
    // xyz123 vs dashboard = very different
    expect(getSimilarity('xyz123', 'dashboard')).toBeLessThan(0.65)

    // random vs settings
    expect(getSimilarity('qwerty', 'settings')).toBeLessThan(0.65)
  })

  it('should be case insensitive', () => {
    expect(getSimilarity('Dashboard', 'dashboard')).toBe(1)
    expect(getSimilarity('SETTINGS', 'settings')).toBe(1)
  })
})

describe('findBestMatch', () => {
  it('should find /companies for /compagnie', () => {
    const result = findBestMatch('/compagnie')
    expect(result).not.toBeNull()
    expect(result?.route).toBe('/companies')
  })

  it('should find /dashboard for /dashbord', () => {
    const result = findBestMatch('/dashbord')
    expect(result).not.toBeNull()
    expect(result?.route).toBe('/dashboard')
  })

  it('should find /settings for /seting', () => {
    const result = findBestMatch('/seting')
    expect(result).not.toBeNull()
    expect(result?.route).toBe('/settings')
  })

  it('should return null for completely random strings', () => {
    const result = findBestMatch('/xyz123abc')
    expect(result).toBeNull()
  })

  it('should not match a route to itself', () => {
    const result = findBestMatch('/dashboard')
    expect(result).toBeNull()
  })

  it('should respect the threshold', () => {
    // With high threshold, less matches
    const strictResult = findBestMatch('/comp', 0.9)
    expect(strictResult).toBeNull()

    // With lower threshold, more matches
    const looseResult = findBestMatch('/comp', 0.4)
    expect(looseResult).not.toBeNull()
  })
})

describe('isDynamicRoute', () => {
  it('should identify dynamic routes with IDs', () => {
    expect(isDynamicRoute('/leads/123')).toBe(true)
    expect(isDynamicRoute('/leads/abc-def-123')).toBe(true)
    expect(isDynamicRoute('/companies/456')).toBe(true)
    expect(isDynamicRoute('/deals/789')).toBe(true)
  })

  it('should identify form and booking routes', () => {
    expect(isDynamicRoute('/f/abc')).toBe(true)
    expect(isDynamicRoute('/f/my-form-slug')).toBe(true)
    expect(isDynamicRoute('/book/john-doe')).toBe(true)
  })

  it('should identify settings sub-routes', () => {
    expect(isDynamicRoute('/settings/account/profile')).toBe(true)
    expect(isDynamicRoute('/settings/billing/invoices')).toBe(true)
  })

  it('should identify demo sub-routes', () => {
    expect(isDynamicRoute('/demo/dashboard')).toBe(true)
    expect(isDynamicRoute('/demo/leads')).toBe(true)
  })

  it('should NOT identify base routes as dynamic', () => {
    expect(isDynamicRoute('/leads')).toBe(false)
    expect(isDynamicRoute('/companies')).toBe(false)
    expect(isDynamicRoute('/dashboard')).toBe(false)
    expect(isDynamicRoute('/settings')).toBe(false)
    expect(isDynamicRoute('/demo')).toBe(false)
  })
})

describe('isValidRoute', () => {
  it('should validate protected routes', () => {
    expect(isValidRoute('/dashboard')).toBe(true)
    expect(isValidRoute('/leads')).toBe(true)
    expect(isValidRoute('/companies')).toBe(true)
    expect(isValidRoute('/settings')).toBe(true)
  })

  it('should validate public routes', () => {
    expect(isValidRoute('/')).toBe(true)
    expect(isValidRoute('/about')).toBe(true)
    expect(isValidRoute('/pricing')).toBe(true)
    expect(isValidRoute('/auth/login')).toBe(true)
  })

  it('should validate sub-routes', () => {
    expect(isValidRoute('/settings/account')).toBe(true)
    expect(isValidRoute('/settings/billing/invoices')).toBe(true)
  })

  it('should reject invalid routes', () => {
    expect(isValidRoute('/fakeroute')).toBe(false)
    expect(isValidRoute('/xyz123')).toBe(false)
    expect(isValidRoute('/notapage')).toBe(false)
  })

  it('should be case insensitive', () => {
    expect(isValidRoute('/Dashboard')).toBe(true)
    expect(isValidRoute('/SETTINGS')).toBe(true)
  })
})

describe('normalizePathname', () => {
  it('should lowercase paths', () => {
    expect(normalizePathname('/Dashboard')).toBe('/dashboard')
    expect(normalizePathname('/SETTINGS')).toBe('/settings')
  })

  it('should remove trailing slashes', () => {
    expect(normalizePathname('/dashboard/')).toBe('/dashboard')
    expect(normalizePathname('/settings//')).toBe('/settings')
  })

  it('should preserve root path', () => {
    expect(normalizePathname('/')).toBe('/')
    expect(normalizePathname('')).toBe('/')
  })

  it('should trim whitespace', () => {
    expect(normalizePathname('  /dashboard  ')).toBe('/dashboard')
  })
})

describe('isProtectedRoute', () => {
  it('should identify protected routes', () => {
    expect(isProtectedRoute('/dashboard')).toBe(true)
    expect(isProtectedRoute('/leads')).toBe(true)
    expect(isProtectedRoute('/settings')).toBe(true)
    expect(isProtectedRoute('/settings/account/profile')).toBe(true)
  })

  it('should NOT identify public routes as protected', () => {
    expect(isProtectedRoute('/')).toBe(false)
    expect(isProtectedRoute('/about')).toBe(false)
    expect(isProtectedRoute('/pricing')).toBe(false)
    expect(isProtectedRoute('/auth/login')).toBe(false)
  })
})

describe('isAuthRoute', () => {
  it('should identify auth routes', () => {
    expect(isAuthRoute('/auth/login')).toBe(true)
    expect(isAuthRoute('/auth/register')).toBe(true)
  })

  it('should NOT identify other routes as auth', () => {
    expect(isAuthRoute('/dashboard')).toBe(false)
    expect(isAuthRoute('/auth/verify-email')).toBe(false)
    expect(isAuthRoute('/')).toBe(false)
  })
})

describe('Middleware Integration Scenarios', () => {
  it('should redirect typo /compagnie to /companies', () => {
    const pathname = '/compagnie'
    const isValid = isValidRoute(pathname)
    const isDynamic = isDynamicRoute(pathname)

    expect(isValid).toBe(false)
    expect(isDynamic).toBe(false)

    const match = findBestMatch(pathname)
    expect(match?.route).toBe('/companies')
  })

  it('should NOT redirect valid route /dashboard', () => {
    const pathname = '/dashboard'
    const isValid = isValidRoute(pathname)

    expect(isValid).toBe(true)
    // findBestMatch should return null for valid routes
    const match = findBestMatch(pathname)
    expect(match).toBeNull()
  })

  it('should NOT fuzzy match dynamic routes like /leads/123', () => {
    const pathname = '/leads/123'
    const isDynamic = isDynamicRoute(pathname)

    expect(isDynamic).toBe(true)

    // findBestMatch should return null for dynamic routes
    const match = findBestMatch(pathname)
    expect(match).toBeNull()
  })

  it('should classify protected routes correctly for redirect', () => {
    const pathname = '/settings/account'
    const isProtected = isProtectedRoute(pathname)

    expect(isProtected).toBe(true)

    // Note: Full middleware redirect test requires Supabase mock
    // The middleware should:
    // 1. Detect protected route without user session
    // 2. Redirect to /auth/login?redirectTo=/settings/account{search}
    // 3. Preserve query params in redirectTo (e.g. ?status=new)
  })
})
