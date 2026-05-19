/**
 * app/auth/callback/route.ts
 *
 * OAuth / Magic Link callback handler.
 *
 * When a user clicks "Sign in with Google" or a magic link email,
 * Supabase redirects them to this URL with an auth code.
 * This route exchanges the code for a real session, then redirects
 * the user to their destination (dashboard or onboarding).
 */
import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)

  const code = searchParams.get("code")
  const type = searchParams.get("type") // "recovery" for password reset
  const next = searchParams.get("next") ?? "/dashboard"

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      // For password recovery, redirect to reset password page
      if (type === "recovery") {
        return NextResponse.redirect(`${origin}/reset-password`)
      }

      // Normal sign-in — redirect to intended destination
      const forwardedHost = request.headers.get("x-forwarded-host")
      const isLocalEnv = process.env.NODE_ENV === "development"

      if (isLocalEnv) {
        return NextResponse.redirect(`${origin}${next}`)
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`)
      } else {
        return NextResponse.redirect(`${origin}${next}`)
      }
    }
  }

  // Auth failed — redirect to error page or login with message
  return NextResponse.redirect(
    `${origin}/login?error=Could not authenticate. Please try again.`
  )
}
