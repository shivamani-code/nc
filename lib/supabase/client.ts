/**
 * lib/supabase/client.ts
 *
 * Browser-side Supabase client.
 * Use this in Client Components ("use client").
 * Singleton pattern — one instance per browser tab.
 */
import { createBrowserClient } from "@supabase/ssr"
import type { Database } from "@/types/database.types"

export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
