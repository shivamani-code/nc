/**
 * services/positions.service.ts
 *
 * Open positions management — get, create, update, close positions.
 */
import { createClient } from "@/lib/supabase/client"
import type { InsertTables, UpdateTables } from "@/types/database.types"

function getClient() {
  return createClient()
}

// ─────────────────────────────────────────
// Get all open positions for a portfolio
// ─────────────────────────────────────────
export async function getOpenPositions(portfolioId: string) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("positions")
    .select("*")
    .eq("portfolio_id", portfolioId)
    .eq("is_open", true)
    .order("opened_at", { ascending: false })

  if (error) return { positions: null, error: error.message }
  return { positions: data, error: null }
}

// ─────────────────────────────────────────
// Get a specific open position by symbol
// ─────────────────────────────────────────
export async function getPositionBySymbol(
  portfolioId: string,
  symbol: string
) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("positions")
    .select("*")
    .eq("portfolio_id", portfolioId)
    .eq("symbol", symbol.toUpperCase())
    .eq("is_open", true)
    .maybeSingle()

  if (error) return { position: null, error: error.message }
  return { position: data, error: null }
}

// ─────────────────────────────────────────
// Create a new position (after a buy trade)
// ─────────────────────────────────────────
export async function createPosition(data: InsertTables<"positions">) {
  const supabase = getClient()

  const { data: position, error } = await supabase
    .from("positions")
    .insert(data)
    .select()
    .single()

  if (error) return { position: null, error: error.message }
  return { position, error: null }
}

// ─────────────────────────────────────────
// Update position (price refresh, add to position)
// ─────────────────────────────────────────
export async function updatePosition(
  positionId: string,
  updates: UpdateTables<"positions">
) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("positions")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", positionId)
    .select()
    .single()

  if (error) return { position: null, error: error.message }
  return { position: data, error: null }
}

// ─────────────────────────────────────────
// Close a position (after a full sell)
// ─────────────────────────────────────────
export async function closePosition(positionId: string) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("positions")
    .update({
      is_open: false,
      closed_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", positionId)
    .select()
    .single()

  if (error) return { position: null, error: error.message }
  return { position: data, error: null }
}
