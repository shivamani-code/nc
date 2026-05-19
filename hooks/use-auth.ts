/**
 * hooks/use-auth.ts
 *
 * React hook for authentication state management.
 * Provides real-time user/session data and auth actions.
 *
 * Usage in any Client Component:
 *   const { user, loading, signIn, signOut } = useAuth()
 */
"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import type { User, Session } from "@supabase/supabase-js"
import { createClient } from "@/lib/supabase/client"
import {
  signInWithEmail,
  signUpWithEmail,
  signOut as authSignOut,
  resetPassword as authResetPassword,
  signInWithOAuth,
} from "@/services/auth.service"

interface AuthState {
  user: User | null
  session: Session | null
  loading: boolean
}

export function useAuth() {
  const router = useRouter()
  const supabase = createClient()

  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    session: null,
    loading: true,
  })

  // ─────────────────────────────────────────
  // Subscribe to auth state changes
  // ─────────────────────────────────────────
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setAuthState({
        user: session?.user ?? null,
        session,
        loading: false,
      })
    })

    // Listen for auth changes (sign in, sign out, token refresh)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthState({
        user: session?.user ?? null,
        session,
        loading: false,
      })
    })

    return () => subscription.unsubscribe()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // ─────────────────────────────────────────
  // Sign In
  // ─────────────────────────────────────────
  const signIn = useCallback(
    async (email: string, password: string) => {
      const result = await signInWithEmail(email, password)
      if (!result.error) {
        router.refresh()
        router.push("/dashboard")
      }
      return result
    },
    [router]
  )

  // ─────────────────────────────────────────
  // Sign Up
  // ─────────────────────────────────────────
  const signUp = useCallback(
    async (email: string, password: string, fullName: string) => {
      const result = await signUpWithEmail(email, password, fullName)
      if (!result.error && result.session) {
        // Email confirmation not required — direct login
        router.refresh()
        router.push("/onboarding")
      }
      return result
    },
    [router]
  )

  // ─────────────────────────────────────────
  // Sign Out
  // ─────────────────────────────────────────
  const signOut = useCallback(async () => {
    const result = await authSignOut()
    if (!result.error) {
      router.push("/login")
      router.refresh()
    }
    return result
  }, [router])

  // ─────────────────────────────────────────
  // Reset Password
  // ─────────────────────────────────────────
  const resetPassword = useCallback(async (email: string) => {
    return await authResetPassword(email)
  }, [])

  // ─────────────────────────────────────────
  // OAuth Sign In
  // ─────────────────────────────────────────
  const loginWithOAuth = useCallback(
    async (provider: "google" | "github") => {
      return await signInWithOAuth(provider)
    },
    []
  )

  return {
    // State
    user: authState.user,
    session: authState.session,
    loading: authState.loading,
    isAuthenticated: !!authState.user,

    // Derived user data
    userEmail: authState.user?.email ?? null,
    userFullName:
      (authState.user?.user_metadata?.full_name as string) ?? null,
    userAvatarUrl:
      (authState.user?.user_metadata?.avatar_url as string) ?? null,

    // Actions
    signIn,
    signUp,
    signOut,
    resetPassword,
    loginWithOAuth,
  }
}
