/**
 * services/trades.service.ts
 *
 * Trade order operations — place, fetch, cancel trades.
 */
import { createClient } from "@/lib/supabase/client"
import type { InsertTables } from "@/types/database.types"

function getClient() {
  return createClient()
}

// ─────────────────────────────────────────
// Place a new trade order
// ─────────────────────────────────────────
export async function placeTrade(tradeData: InsertTables<"trades">) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("trades")
    .insert({
      ...tradeData,
      status: "executed",
      executed_at: new Date().toISOString(),
    })
    .select()
    .single()

  if (error) return { trade: null, error: error.message }
  return { trade: data, error: null }
}

// ─────────────────────────────────────────
// Get trades for a portfolio
// ─────────────────────────────────────────
export async function getTrades(portfolioId: string, limit = 50) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("trades")
    .select("*")
    .eq("portfolio_id", portfolioId)
    .order("created_at", { ascending: false })
    .limit(limit)

  if (error) return { trades: null, error: error.message }
  return { trades: data, error: null }
}

// ─────────────────────────────────────────
// Get trades for a specific symbol
// ─────────────────────────────────────────
export async function getTradesBySymbol(portfolioId: string, symbol: string) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("trades")
    .select("*")
    .eq("portfolio_id", portfolioId)
    .eq("symbol", symbol.toUpperCase())
    .order("created_at", { ascending: false })

  if (error) return { trades: null, error: error.message }
  return { trades: data, error: null }
}

// ─────────────────────────────────────────
// Cancel a pending trade
// ─────────────────────────────────────────
export async function cancelTrade(tradeId: string, userId: string) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("trades")
    .update({ status: "cancelled" })
    .eq("id", tradeId)
    .eq("user_id", userId) // safety check — only owner can cancel
    .eq("status", "pending")
    .select()
    .single()

  if (error) return { trade: null, error: error.message }
  return { trade: data, error: null }
}
