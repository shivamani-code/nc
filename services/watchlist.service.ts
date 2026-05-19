/**
 * services/watchlist.service.ts
 *
 * Watchlist management — get, add/remove symbols.
 */
import { createClient } from "@/lib/supabase/client"

function getClient() {
  return createClient()
}

// ─────────────────────────────────────────
// Get default watchlist for a user
// ─────────────────────────────────────────
export async function getDefaultWatchlist(userId: string) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("watchlists")
    .select("*")
    .eq("user_id", userId)
    .eq("is_default", true)
    .single()

  if (error) return { watchlist: null, error: error.message }
  return { watchlist: data, error: null }
}

// ─────────────────────────────────────────
// Add a symbol to the default watchlist
// ─────────────────────────────────────────
export async function addSymbolToWatchlist(userId: string, symbol: string) {
  const supabase = getClient()

  const upperSymbol = symbol.toUpperCase()

  // Get current watchlist
  const { watchlist, error: fetchError } = await getDefaultWatchlist(userId)
  if (fetchError || !watchlist) return { watchlist: null, error: fetchError ?? "Watchlist not found" }

  // Avoid duplicates
  if (watchlist.symbols.includes(upperSymbol)) {
    return { watchlist, error: null }
  }

  const newSymbols = [...watchlist.symbols, upperSymbol]

  const { data, error } = await supabase
    .from("watchlists")
    .update({ symbols: newSymbols, updated_at: new Date().toISOString() })
    .eq("id", watchlist.id)
    .select()
    .single()

  if (error) return { watchlist: null, error: error.message }
  return { watchlist: data, error: null }
}

// ─────────────────────────────────────────
// Remove a symbol from the default watchlist
// ─────────────────────────────────────────
export async function removeSymbolFromWatchlist(
  userId: string,
  symbol: string
) {
  const supabase = getClient()

  const upperSymbol = symbol.toUpperCase()

  const { watchlist, error: fetchError } = await getDefaultWatchlist(userId)
  if (fetchError || !watchlist) return { watchlist: null, error: fetchError ?? "Watchlist not found" }

  const newSymbols = watchlist.symbols.filter((s) => s !== upperSymbol)

  const { data, error } = await supabase
    .from("watchlists")
    .update({ symbols: newSymbols, updated_at: new Date().toISOString() })
    .eq("id", watchlist.id)
    .select()
    .single()

  if (error) return { watchlist: null, error: error.message }
  return { watchlist: data, error: null }
}
