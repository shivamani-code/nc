/**
 * types/database.types.ts
 *
 * TypeScript types for the NexTrade Supabase database.
 * These match the schema in supabase/schema.sql exactly.
 *
 * Pattern: Database["public"]["Tables"]["table_name"]["Row" | "Insert" | "Update"]
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      // ─────────────────────────────────────────
      // profiles: Extended user data (mirrors auth.users)
      // ─────────────────────────────────────────
      profiles: {
        Row: {
          id: string                 // FK → auth.users.id
          full_name: string | null
          avatar_url: string | null
          username: string | null
          bio: string | null
          experience_level: "beginner" | "intermediate" | "advanced" | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          avatar_url?: string | null
          username?: string | null
          bio?: string | null
          experience_level?: "beginner" | "intermediate" | "advanced" | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          full_name?: string | null
          avatar_url?: string | null
          username?: string | null
          bio?: string | null
          experience_level?: "beginner" | "intermediate" | "advanced" | null
          updated_at?: string
        }
        Relationships: any[]
      }

      // ─────────────────────────────────────────
      // portfolios: Virtual trading portfolio per user
      // ─────────────────────────────────────────
      portfolios: {
        Row: {
          id: string
          user_id: string
          name: string
          virtual_balance: number     // Available cash (USD)
          total_value: number         // Cash + open positions value
          total_pnl: number           // Lifetime profit/loss
          total_pnl_percent: number
          currency: string            // Default: "USD"
          is_default: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name?: string
          virtual_balance?: number
          total_value?: number
          total_pnl?: number
          total_pnl_percent?: number
          currency?: string
          is_default?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          virtual_balance?: number
          total_value?: number
          total_pnl?: number
          total_pnl_percent?: number
          currency?: string
          is_default?: boolean
          updated_at?: string
        }
        Relationships: any[]
      }

      // ─────────────────────────────────────────
      // trades: Individual buy/sell orders
      // ─────────────────────────────────────────
      trades: {
        Row: {
          id: string
          user_id: string
          portfolio_id: string
          symbol: string              // e.g. "BTC", "ETH"
          asset_name: string | null   // e.g. "Bitcoin"
          side: "buy" | "sell"
          order_type: "market" | "limit" | "stop"
          quantity: number
          price: number               // Execution price (USD)
          total_value: number         // quantity * price
          fee: number                 // Trading fee
          status: "pending" | "executed" | "cancelled" | "failed"
          executed_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          portfolio_id: string
          symbol: string
          asset_name?: string | null
          side: "buy" | "sell"
          order_type?: "market" | "limit" | "stop"
          quantity: number
          price: number
          total_value: number
          fee?: number
          status?: "pending" | "executed" | "cancelled" | "failed"
          executed_at?: string | null
          created_at?: string
        }
        Update: {
          status?: "pending" | "executed" | "cancelled" | "failed"
          price?: number
          executed_at?: string | null
        }
        Relationships: any[]
      }

      // ─────────────────────────────────────────
      // positions: Currently held assets
      // ─────────────────────────────────────────
      positions: {
        Row: {
          id: string
          user_id: string
          portfolio_id: string
          symbol: string
          asset_name: string | null
          quantity: number
          avg_entry_price: number     // Average purchase price
          current_price: number       // Last known price
          market_value: number        // quantity * current_price
          unrealized_pnl: number      // Current profit/loss
          unrealized_pnl_percent: number
          is_open: boolean
          opened_at: string
          closed_at: string | null
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          portfolio_id: string
          symbol: string
          asset_name?: string | null
          quantity: number
          avg_entry_price: number
          current_price?: number
          market_value?: number
          unrealized_pnl?: number
          unrealized_pnl_percent?: number
          is_open?: boolean
          opened_at?: string
          closed_at?: string | null
          updated_at?: string
        }
        Update: {
          quantity?: number
          avg_entry_price?: number
          current_price?: number
          market_value?: number
          unrealized_pnl?: number
          unrealized_pnl_percent?: number
          is_open?: boolean
          closed_at?: string | null
          updated_at?: string
        }
        Relationships: any[]
      }

      // ─────────────────────────────────────────
      // watchlists: Saved crypto symbol lists
      // ─────────────────────────────────────────
      watchlists: {
        Row: {
          id: string
          user_id: string
          name: string
          symbols: string[]           // e.g. ["BTC", "ETH", "SOL"]
          is_default: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name?: string
          symbols?: string[]
          is_default?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          symbols?: string[]
          is_default?: boolean
          updated_at?: string
        }
        Relationships: any[]
      }

      // ─────────────────────────────────────────
      // transactions: Cash flow ledger
      // ─────────────────────────────────────────
      transactions: {
        Row: {
          id: string
          user_id: string
          portfolio_id: string
          trade_id: string | null     // FK → trades (nullable for deposits/withdrawals)
          type: "deposit" | "withdrawal" | "buy" | "sell" | "fee"
          amount: number              // Positive = credit, Negative = debit
          balance_after: number       // Portfolio balance after this tx
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          portfolio_id: string
          trade_id?: string | null
          type: "deposit" | "withdrawal" | "buy" | "sell" | "fee"
          amount: number
          balance_after: number
          description?: string | null
          created_at?: string
        }
        Update: {
          description?: string | null
        }
        Relationships: any[]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      execute_paper_trade: {
        Args: {
          p_portfolio_id: string
          p_symbol: string
          p_asset_name: string
          p_side: string
          p_quantity: number
          p_price: number
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
  }
}

// ─────────────────────────────────────────
// Convenience type aliases
// ─────────────────────────────────────────
export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"]

export type InsertTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"]

export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"]

// Named row types
export type Profile = Tables<"profiles">
export type Portfolio = Tables<"portfolios">
export type Trade = Tables<"trades">
export type Position = Tables<"positions">
export type Watchlist = Tables<"watchlists">
export type Transaction = Tables<"transactions">
