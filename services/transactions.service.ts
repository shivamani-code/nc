/**
 * services/transactions.service.ts
 *
 * Transaction ledger — record and fetch all portfolio cash flows.
 */
import { createClient } from "@/lib/supabase/client"
import type { InsertTables } from "@/types/database.types"

function getClient() {
  return createClient()
}

// ─────────────────────────────────────────
// Get transaction history for a portfolio
// ─────────────────────────────────────────
export async function getTransactions(portfolioId: string, limit = 100) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("portfolio_id", portfolioId)
    .order("created_at", { ascending: false })
    .limit(limit)

  if (error) return { transactions: null, error: error.message }
  return { transactions: data, error: null }
}

// ─────────────────────────────────────────
// Get transactions by type
// ─────────────────────────────────────────
export async function getTransactionsByType(
  portfolioId: string,
  type: "deposit" | "withdrawal" | "buy" | "sell" | "fee"
) {
  const supabase = getClient()

  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("portfolio_id", portfolioId)
    .eq("type", type)
    .order("created_at", { ascending: false })

  if (error) return { transactions: null, error: error.message }
  return { transactions: data, error: null }
}

// ─────────────────────────────────────────
// Record a new transaction
// ─────────────────────────────────────────
export async function createTransaction(data: InsertTables<"transactions">) {
  const supabase = getClient()

  const { data: transaction, error } = await supabase
    .from("transactions")
    .insert(data)
    .select()
    .single()

  if (error) return { transaction: null, error: error.message }
  return { transaction, error: null }
}
