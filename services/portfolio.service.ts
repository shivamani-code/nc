/**
 * services/portfolio.service.ts
 *
 * Portfolio CRUD operations.
 * Fetches/updates the user's virtual trading portfolio.
 */
import { createClient } from "@/lib/supabase/client"
import type { InsertTables, UpdateTables } from "@/types/database.types"

function getClient() {
  return createClient()
}

// ─────────────────────────────────────────
// Get the default portfolio for a user
// ─────────────────────────────────────────
export async function getDefaultPortfolio(userId: string) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("portfolios")
    .select("*")
    .eq("user_id", userId)
    .eq("is_default", true)
    .single()

  if (error) return { portfolio: null, error: error.message }
  return { portfolio: data, error: null }
}

// ─────────────────────────────────────────
// Get all portfolios for a user
// ─────────────────────────────────────────
export async function getPortfolios(userId: string) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("portfolios")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: true })

  if (error) return { portfolios: null, error: error.message }
  return { portfolios: data, error: null }
}

// ─────────────────────────────────────────
// Create a new portfolio
// ─────────────────────────────────────────
export async function createPortfolio(data: InsertTables<"portfolios">) {
  const supabase = getClient()

  const { data: portfolio, error } = await supabase
    .from("portfolios")
    .insert(data)
    .select()
    .single()

  if (error) return { portfolio: null, error: error.message }
  return { portfolio, error: null }
}

// ─────────────────────────────────────────
// Update portfolio values (balance, PnL, etc.)
// ─────────────────────────────────────────
export async function updatePortfolio(
  portfolioId: string,
  updates: UpdateTables<"portfolios">
) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("portfolios")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", portfolioId)
    .select()
    .single()

  if (error) return { portfolio: null, error: error.message }
  return { portfolio: data, error: null }
}
