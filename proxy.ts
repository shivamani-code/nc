/**
 * middleware.ts (project root)
 *
 * Next.js Edge Middleware — runs before every request.
 *
 * Responsibilities:
 * 1. Refresh Supabase auth session tokens (keeps users logged in)
 * 2. Protect routes: unauthenticated users → /login
 * 3. Redirect authenticated users away from auth pages → /dashboard
 */
import { type NextRequest, NextResponse } from "next/server"
import { updateSession } from "@/lib/supabase/middleware"

// Routes that require authentication
const PROTECTED_ROUTES = ["/dashboard", "/onboarding", "/admin"]

// Routes that authenticated users should not access
const AUTH_ROUTES = ["/login", "/signup", "/forgot-password"]

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Refresh session and get current user
  const { supabaseResponse, user } = await updateSession(request)

  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  )
  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route))

  // Unauthenticated user trying to access protected route → redirect to login
  if (isProtectedRoute && !user) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set("redirectTo", pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Authenticated user trying to access auth pages → redirect to dashboard
  if (isAuthRoute && user) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - public folder files
     * - api routes (handled separately)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
