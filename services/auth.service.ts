/**
 * services/auth.service.ts
 *
 * Authentication service — all Supabase auth operations in one place.
 * Uses the browser client (called from Client Components only).
 */
import { createClient } from "@/lib/supabase/client"

const supabase = createClient()

// ─────────────────────────────────────────
// Sign In with Email + Password
// ─────────────────────────────────────────
export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { user: null, session: null, error: error.message }
  }

  return { user: data.user, session: data.session, error: null }
}

// ─────────────────────────────────────────
// Sign Up with Email + Password
// ─────────────────────────────────────────
export async function signUpWithEmail(
  email: string,
  password: string,
  fullName: string
) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
      // The user will receive a confirmation email.
      // After confirming, the handle_new_user trigger creates their profile + portfolio.
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
    },
  })

  if (error) {
    return { user: null, session: null, error: error.message }
  }

  return { user: data.user, session: data.session, error: null }
}

// ─────────────────────────────────────────
// Sign Out
// ─────────────────────────────────────────
export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) {
    return { error: error.message }
  }
  return { error: null }
}

// ─────────────────────────────────────────
// Reset Password (sends email)
// ─────────────────────────────────────────
export async function resetPassword(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback?type=recovery`,
  })

  if (error) {
    return { error: error.message }
  }

  return { error: null }
}

// ─────────────────────────────────────────
// Get current session (client-side)
// ─────────────────────────────────────────
export async function getSession() {
  const { data, error } = await supabase.auth.getSession()
  if (error) return { session: null, error: error.message }
  return { session: data.session, error: null }
}

// ─────────────────────────────────────────
// Get current user (client-side)
// ─────────────────────────────────────────
export async function getUser() {
  const { data, error } = await supabase.auth.getUser()
  if (error) return { user: null, error: error.message }
  return { user: data.user, error: null }
}

// ─────────────────────────────────────────
// Sign in with OAuth (Google / GitHub)
// ─────────────────────────────────────────
export async function signInWithOAuth(provider: "google" | "github") {
  const { error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`,
    },
  })

  if (error) {
    return { error: error.message }
  }

  return { error: null }
}
