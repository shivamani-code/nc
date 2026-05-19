/**
 * services/execute-trade.service.ts
 *
 * Calls the PostgreSQL RPC function `execute_paper_trade` for atomic trades.
 */
import { createClient } from "@/lib/supabase/client"

interface TradeParams {
  portfolio_id: string
  symbol: string
  asset_name: string
  side: "buy" | "sell"
  quantity: number
  price: number
}

export async function executeTrade(params: TradeParams) {
  const supabase = createClient()

  const { data, error } = await supabase.rpc("execute_paper_trade", {
    p_portfolio_id: params.portfolio_id,
    p_symbol: params.symbol,
    p_asset_name: params.asset_name,
    p_side: params.side,
    p_quantity: params.quantity,
    p_price: params.price
  })

  if (error) {
    return { success: false, error: error.message }
  }

  return { success: true, data }
}
