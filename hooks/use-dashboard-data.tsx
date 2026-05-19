"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode, useRef } from "react"
import { useAuth } from "./use-auth"
import type { Portfolio, Position, Transaction, Watchlist } from "@/types/database.types"
import { getDefaultPortfolio } from "@/services/portfolio.service"
import { getOpenPositions } from "@/services/positions.service"
import { getTransactions } from "@/services/transactions.service"
import { getDefaultWatchlist } from "@/services/watchlist.service"
import { getLiveMarketPrices, getGlobalMarketOverview, MarketOverview } from "@/services/market.service"

interface WatchlistItem {
  symbol: string
  price: number
  change: number
  volume24h: number
  sparkline: number[]
}

interface DashboardContextType {
  portfolio: Portfolio | null
  positions: Position[]
  transactions: Transaction[]
  watchlist: WatchlistItem[]
  isLoading: boolean
  error: string | null
  refreshData: () => Promise<void>
  marketPrices: Record<string, number>
  marketOverview: MarketOverview | null
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

const BASE_PRICES: Record<string, number> = {
  BTC: 67432.50,
  ETH: 3521.80,
  SOL: 142.65,
  AVAX: 35.42,
  MATIC: 0.89,
  PEPE: 0.000008,
  WIF: 2.45,
  BONK: 0.00002,
  DOGE: 0.16,
  XRP: 0.61,
  BNB: 590.20,
}

// Fallback sparklines when real historical data isn't available
const generateSparkline = (basePrice: number) => {
  let price = basePrice;
  return Array.from({ length: 20 }, () => {
    price = price * (1 + (Math.random() - 0.5) * 0.02);
    return price;
  });
}

export function DashboardDataProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth()
  
  const [data, setData] = useState<{
    portfolio: Portfolio | null
    positions: Position[]
    transactions: Transaction[]
    watchlist: Watchlist | null
    isLoading: boolean
    error: string | null
  }>({
    portfolio: null,
    positions: [],
    transactions: [],
    watchlist: null,
    isLoading: true,
    error: null,
  })

  // Market Live State
  const [marketPrices, setMarketPrices] = useState<Record<string, number>>({})
  const [marketTrends, setMarketTrends] = useState<Record<string, number>>({})
  const [marketVolumes, setMarketVolumes] = useState<Record<string, number>>({})
  const [marketOverview, setMarketOverview] = useState<MarketOverview | null>(null)
  const [sparklines, setSparklines] = useState<Record<string, number[]>>({})

  // Keep track of tracked symbols to avoid passing stale closures to setInterval
  const trackedSymbolsRef = useRef<Set<string>>(new Set())

  // Initial user data fetch
  const loadData = async () => {
    if (!user) return

    try {
      const [portRes, watchRes] = await Promise.all([
        getDefaultPortfolio(user.id),
        getDefaultWatchlist(user.id)
      ])

      if (portRes.error || !portRes.portfolio) {
        throw new Error(portRes.error || "Portfolio not found")
      }

      const portfolioId = portRes.portfolio.id

      const [positionsRes, transactionsRes] = await Promise.all([
        getOpenPositions(portfolioId),
        getTransactions(portfolioId, 20)
      ])

      setData(prev => ({
        ...prev,
        portfolio: portRes.portfolio,
        positions: positionsRes.positions || [],
        transactions: transactionsRes.transactions || [],
        watchlist: watchRes.watchlist,
        isLoading: false,
        error: null,
      }))

      // Register symbols to track
      const symbolsToTrack = new Set<string>()
      
      if (watchRes.watchlist?.symbols) {
        watchRes.watchlist.symbols.forEach(sym => symbolsToTrack.add(sym))
      }
      
      if (positionsRes.positions) {
        positionsRes.positions.forEach(pos => symbolsToTrack.add(pos.symbol))
      }

      trackedSymbolsRef.current = symbolsToTrack

      // Trigger immediate market fetch
      await fetchMarketData(Array.from(symbolsToTrack))
      
      // Seed fallback sparklines
      setSparklines(prev => {
        const next = { ...prev }
        symbolsToTrack.forEach(sym => {
          if (!next[sym]) {
            next[sym] = generateSparkline(marketPrices[sym] || BASE_PRICES[sym] || 100)
          }
        })
        return next
      })

    } catch (err: any) {
      setData(prev => ({ ...prev, isLoading: false, error: err.message }))
    }
  }

  // Fetch prices from centralized service
  const fetchMarketData = async (symbols: string[]) => {
    if (symbols.length === 0) return

    try {
      const liveData = await getLiveMarketPrices(symbols)
      
      setMarketPrices(prev => {
        const next = { ...prev }
        Object.keys(liveData).forEach(sym => {
          next[sym] = liveData[sym].price
        })
        return next
      })

      setMarketTrends(prev => {
        const next = { ...prev }
        Object.keys(liveData).forEach(sym => {
          next[sym] = liveData[sym].change24h
        })
        return next
      })

      setMarketVolumes(prev => {
        const next = { ...prev }
        Object.keys(liveData).forEach(sym => {
          next[sym] = liveData[sym].volume24h
        })
        return next
      })

    } catch (error) {
      console.error("Market fetch failed", error)
    }
  }

  const fetchOverview = async () => {
    const overview = await getGlobalMarketOverview()
    if (overview) {
      setMarketOverview(overview)
    }
  }

  useEffect(() => {
    if (authLoading) return
    if (!user) {
      setData(prev => ({ ...prev, isLoading: false, error: "Not authenticated" }))
      return
    }
    loadData()
  }, [user, authLoading])

  // Polling Loops (Optimized)
  useEffect(() => {
    if (data.isLoading || !data.portfolio) return

    // Binance: Fast polling (10s)
    const priceInterval = setInterval(() => {
      fetchMarketData(Array.from(trackedSymbolsRef.current))
    }, 10000)

    // CoinGecko: Slow polling (60s)
    const overviewInterval = setInterval(() => {
      fetchOverview()
    }, 60000)

    // Initial overview fetch
    fetchOverview()

    return () => {
      clearInterval(priceInterval)
      clearInterval(overviewInterval)
    }
  }, [data.isLoading, data.portfolio?.id]) // Rebind if portfolio changes

  // Live derivation
  const getLivePortfolio = () => {
    if (!data.portfolio) return null

    let totalAssetValue = 0
    let totalUnrealizedPnL = 0

    const livePositions = data.positions.map(pos => {
      const currentPrice = marketPrices[pos.symbol] || pos.current_price || BASE_PRICES[pos.symbol] || 0
      const marketValue = pos.quantity * currentPrice
      const costBasis = pos.quantity * pos.avg_entry_price
      const unrealizedPnL = marketValue - costBasis
      const unrealizedPnLPercent = costBasis > 0 ? (unrealizedPnL / costBasis) * 100 : 0

      totalAssetValue += marketValue
      totalUnrealizedPnL += unrealizedPnL

      return {
        ...pos,
        current_price: currentPrice,
        market_value: marketValue,
        unrealized_pnl: unrealizedPnL,
        unrealized_pnl_percent: unrealizedPnLPercent,
      }
    })

    const totalValue = data.portfolio.virtual_balance + totalAssetValue
    const dailyChange = totalUnrealizedPnL // Assuming total unrealized is close enough to daily for paper trading MVP, or we can approximate
    const dailyChangePercent = data.portfolio.virtual_balance > 0 ? (dailyChange / data.portfolio.virtual_balance) * 100 : 0

    return {
      portfolio: {
        ...data.portfolio,
        total_value: totalValue,
        total_pnl: totalUnrealizedPnL,
        _daily_change: dailyChange,
        _daily_change_percent: dailyChangePercent
      },
      positions: livePositions,
      transactions: data.transactions,
      watchlist: data.watchlist?.symbols.map(sym => ({
        symbol: sym,
        price: marketPrices[sym] || BASE_PRICES[sym] || 0,
        change: marketTrends[sym] || 0,
        volume24h: marketVolumes[sym] || 0,
        sparkline: sparklines[sym] || []
      })) || []
    }
  }

  const liveData = getLivePortfolio()

  return (
    <DashboardContext.Provider value={{
      portfolio: liveData?.portfolio || null,
      positions: liveData?.positions || [],
      transactions: liveData?.transactions || [],
      watchlist: liveData?.watchlist || [],
      isLoading: data.isLoading || authLoading,
      error: data.error,
      refreshData: loadData,
      marketPrices,
      marketOverview
    }}>
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboardData() {
  const context = useContext(DashboardContext)
  if (context === undefined) {
    throw new Error("useDashboardData must be used within a DashboardDataProvider")
  }
  return context
}
