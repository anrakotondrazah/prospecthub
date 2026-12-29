import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'
import { isDynamicRoute, isValidRoute, normalizePathname, isProtectedRoute, isAuthRoute } from '@/lib/routing/routes'
import { findBestMatch } from '@/lib/routing/fuzzy-match'

export async function updateSession(request: NextRequest) {
  const pathname = normalizePathname(request.nextUrl.pathname)

  // Smart 404: Fuzzy matching for typo correction
  // Skip for dynamic routes (they have [id], [slug], etc.)
  if (!isDynamicRoute(pathname)) {
    // Check if route exists
    if (!isValidRoute(pathname)) {
      const bestMatch = findBestMatch(pathname)
      if (bestMatch && bestMatch.route !== pathname) {
        // Redirect to corrected URL, preserving query params
        const redirectUrl = new URL(bestMatch.route, request.url)
        redirectUrl.search = request.nextUrl.search
        return NextResponse.redirect(redirectUrl)
      }
    }
  }

  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Protected routes - all app routes require authentication
  const isProtectedPath = isProtectedRoute(pathname)

  if (isProtectedPath && !user) {
    const url = request.nextUrl.clone()
    url.pathname = '/auth/login'
    // Preserve original path AND query params in redirectTo
    const originalPath = request.nextUrl.pathname
    const originalSearch = request.nextUrl.search
    url.searchParams.set('redirectTo', originalPath + originalSearch)
    return NextResponse.redirect(url)
  }

  // Redirect logged-in users away from auth pages
  const isAuthPath = isAuthRoute(pathname)

  if (isAuthPath && user) {
    const url = request.nextUrl.clone()
    url.pathname = '/dashboard'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
