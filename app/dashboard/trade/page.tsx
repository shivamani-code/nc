"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  TrendingDown,
  ChevronDown,
  Star,
  Settings,
  Maximize2,
  BarChart2,
  CandlestickChart,
  Loader2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useDashboardData } from "@/hooks/use-dashboard-data"
import { executeTrade } from "@/services/execute-trade.service"
import { TradingViewChart } from "@/components/trading/trading-view-chart"

// Cinematic easing
const EASE = [0.22, 1, 0.36, 1]

// Static fallback pairs (for the dropdown)
const AVAILABLE_PAIRS = [
  { symbol: "BTC", name: "Bitcoin" },
  { symbol: "ETH", name: "Ethereum" },
  { symbol: "SOL", name: "Solana" },
  { symbol: "AVAX", name: "Avalanche" },
  { symbol: "MATIC", name: "Polygon" },
  { symbol: "XRP", name: "Ripple" },
  { symbol: "BNB", name: "Binance Coin" },
]

// Orderbook mock (we keep this visual-only as L2 data requires real websocket)
const orderbookBids = [
  { price: -12, amount: 1.245, total: 83920.90 },
  { price: -17, amount: 0.856, total: 57711.24 },
  { price: -22, amount: 2.134, total: 143856.54 },
  { price: -27, amount: 0.567, total: 38220.64 },
  { price: -32, amount: 3.421, total: 230495.40 },
  { price: -37, amount: 1.876, total: 126435.02 },
  { price: -42, amount: 0.932, total: 62807.48 },
  { price: -47, amount: 2.567, total: 172977.20 },
]

const orderbookAsks = [
  { price: 2, amount: 0.987, total: 66558.35 },
  { price: 7, amount: 1.543, total: 104057.92 },
  { price: 12, amount: 0.654, total: 44108.83 },
  { price: 17, amount: 2.876, total: 194062.20 },
  { price: 22, amount: 1.234, total: 83239.47 },
  { price: 27, amount: 0.876, total: 59094.96 },
  { price: 32, amount: 3.123, total: 210735.20 },
  { price: 37, amount: 1.567, total: 105743.49 },
]




// Order Book Component
function OrderBook({ currentPrice }: { currentPrice: number }) {
  const maxTotal = Math.max(...[...orderbookBids, ...orderbookAsks].map(o => o.total))

  return (
    <div className="glass-card rounded-2xl p-4 h-full flex flex-col">
      <h3 className="font-semibold mb-4">Order Book</h3>
      
      <div className="flex-1 overflow-hidden">
        <div className="text-xs text-muted-foreground grid grid-cols-3 gap-2 mb-2">
          <span>Price (USDT)</span>
          <span className="text-right">Amount</span>
          <span className="text-right">Total</span>
        </div>
        
        <div className="space-y-1">
          {orderbookAsks.slice().reverse().map((order, i) => (
            <div key={i} className="relative">
              <div
                className="absolute inset-0 bg-destructive/10 rounded"
                style={{ width: `${(order.total / maxTotal) * 100}%`, right: 0, left: "auto" }}
              />
              <div className="relative grid grid-cols-3 gap-2 text-xs py-1">
                <span className="text-destructive font-trading">{(currentPrice + order.price).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                <span className="text-right font-trading">{order.amount.toFixed(3)}</span>
                <span className="text-right text-muted-foreground font-trading">{order.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Spread */}
        <div className="my-2 py-2 border-y border-border text-center">
          <span className="text-lg font-bold font-trading text-foreground">${currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          <span className="text-xs text-muted-foreground ml-2">Spread: $0.15 (0.01%)</span>
        </div>

        {/* Bids */}
        <div className="space-y-1">
          {orderbookBids.map((order, i) => (
            <div key={i} className="relative">
              <div
                className="absolute inset-0 bg-success/10 rounded"
                style={{ width: `${(order.total / maxTotal) * 100}%` }}
              />
              <div className="relative grid grid-cols-3 gap-2 text-xs py-1">
                <span className="text-success font-trading">{(currentPrice + order.price).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                <span className="text-right font-trading">{order.amount.toFixed(3)}</span>
                <span className="text-right text-muted-foreground font-trading">{order.total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// Recent Trades Component
function RecentTradesPanel({ transactions }: { transactions: any[] }) {
  // Filter for actual trades
  const trades = transactions.filter(t => t.type === 'buy' || t.type === 'sell')

  return (
    <div className="glass-card rounded-2xl p-4 h-full">
      <h3 className="font-semibold mb-4">Recent Executions</h3>
      <div className="text-xs text-muted-foreground grid grid-cols-3 gap-2 mb-2">
        <span>Action</span>
        <span className="text-right">Value (USDT)</span>
        <span className="text-right">Time</span>
      </div>
      <div className="space-y-1">
        {trades.length === 0 ? (
          <p className="text-xs text-muted-foreground py-4 text-center">No trades yet.</p>
        ) : trades.map((trade, i) => (
          <div key={i} className="grid grid-cols-3 gap-2 text-xs py-2 border-b border-border/30 last:border-0">
            <span className={`font-trading capitalize ${trade.type === 'buy' ? "text-success" : "text-destructive"}`}>
              {trade.type} {trade.description?.split(' ')[1] || ''}
            </span>
            <span className="text-right font-trading">${Math.abs(trade.amount).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
            <span className="text-right text-muted-foreground">{new Date(trade.created_at).toLocaleTimeString()}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Open Positions Component
function OpenPositions({ positions }: { positions: any[] }) {
  return (
    <div className="glass-card rounded-2xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Open Positions</h3>
        <span className="text-sm text-muted-foreground">{positions.length} positions</span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-xs text-muted-foreground">
              <th className="text-left pb-3">Asset</th>
              <th className="text-right pb-3">Size</th>
              <th className="text-right pb-3">Avg Entry</th>
              <th className="text-right pb-3">Current</th>
              <th className="text-right pb-3">PnL</th>
            </tr>
          </thead>
          <tbody>
            {positions.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-muted-foreground text-sm">
                  No open positions. Place a trade to get started.
                </td>
              </tr>
            ) : positions.map((pos, i) => {
              const isProfit = pos.unrealized_pnl >= 0
              return (
                <tr key={i} className="border-t border-border/50 hover:bg-secondary/20">
                  <td className="py-3 font-medium">
                    <span className="font-bold">{pos.symbol}</span>
                  </td>
                  <td className="py-3 text-right font-trading">{pos.quantity}</td>
                  <td className="py-3 text-right font-trading">${pos.avg_entry_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</td>
                  <td className="py-3 text-right font-trading">${pos.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</td>
                  <td className={`py-3 text-right font-trading ${isProfit ? "text-success" : "text-destructive"}`}>
                    {isProfit ? '+' : '-'}${Math.abs(pos.unrealized_pnl).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} 
                    <span className="text-xs ml-1 opacity-80">({Math.abs(pos.unrealized_pnl_percent).toFixed(2)}%)</span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}


export default function TradePage() {
  const { portfolio, positions, transactions, watchlist, marketPrices, refreshData, isLoading } = useDashboardData()

  const [selectedPair, setSelectedPair] = useState(AVAILABLE_PAIRS[0])
  const [showPairs, setShowPairs] = useState(false)

  // Trade Form State
  const [orderType, setOrderType] = useState<"market" | "limit">("market") // Default to market for MVP
  const [side, setSide] = useState<"buy" | "sell">("buy")
  const [amount, setAmount] = useState("")
  
  const [isExecuting, setIsExecuting] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [successMsg, setSuccessMsg] = useState("")

  const currentPrice = marketPrices[selectedPair.symbol] || 0

  const handleTrade = async () => {
    if (!portfolio || !amount || parseFloat(amount) <= 0 || currentPrice <= 0) return

    setIsExecuting(true)
    setErrorMsg("")
    setSuccessMsg("")

    const tradeParams = {
      portfolio_id: portfolio.id,
      symbol: selectedPair.symbol,
      asset_name: selectedPair.name,
      side,
      quantity: parseFloat(amount),
      price: currentPrice
    }

    const { success, error } = await executeTrade(tradeParams)
    
    if (success) {
      setSuccessMsg(`Successfully ${side === 'buy' ? 'bought' : 'sold'} ${amount} ${selectedPair.symbol}!`)
      setAmount("")
      await refreshData() // Sync immediately globally
      
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMsg(""), 3000)
    } else {
      setErrorMsg(error || "Trade failed.")
    }

    setIsExecuting(false)
  }

  const setPercentageAmount = (pct: number) => {
    if (side === 'buy') {
      const maxBuyable = (portfolio?.virtual_balance || 0) / currentPrice
      setAmount((maxBuyable * pct).toFixed(6))
    } else {
      const position = positions.find(p => p.symbol === selectedPair.symbol)
      const holdings = position?.quantity || 0
      setAmount((holdings * pct).toFixed(6))
    }
  }

  // Fallback while initial hook loads
  if (isLoading && !portfolio) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground animate-pulse">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-4 h-full">
      {/* Market Info Header */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between flex-wrap gap-4 relative z-50">
        <div className="relative">
          <button
            onClick={() => setShowPairs(!showPairs)}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary transition-colors"
          >
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-sm font-bold text-primary">{selectedPair.symbol.slice(0, 2)}</span>
              </div>
              <div>
                <p className="font-bold text-lg text-left">{selectedPair.symbol}</p>
                <p className="text-sm text-muted-foreground">{selectedPair.name}</p>
              </div>
            </div>
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          </button>

          <AnimatePresence>
            {showPairs && (
              <>
                <div className="fixed inset-0" onClick={() => setShowPairs(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full mt-2 left-0 w-64 glass-card rounded-xl p-2 z-50 shadow-2xl"
                >
                  {AVAILABLE_PAIRS.map((pair) => {
                    const price = marketPrices[pair.symbol] || 0
                    const change = watchlist.find(w => w.symbol === pair.symbol)?.change || 0
                    return (
                      <button
                        key={pair.symbol}
                        onClick={() => { setSelectedPair(pair); setShowPairs(false) }}
                        className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-secondary transition-colors"
                      >
                        <div className="text-left">
                          <span className="font-medium block">{pair.symbol}</span>
                          <span className="text-xs text-muted-foreground">${price.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                        </div>
                        <span className={change >= 0 ? "text-success" : "text-destructive"}>
                          {change >= 0 ? "+" : ""}{change.toFixed(2)}%
                        </span>
                      </button>
                    )
                  })}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-8">
          <div>
            <p className="text-3xl font-bold font-trading">${currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}</p>
            <p className={`flex items-center gap-1 text-sm ${watchlist.find(w => w.symbol === selectedPair.symbol)?.change! >= 0 ? "text-success" : "text-destructive"}`}>
               {/* Live simulated tick indicator */}
               Live Simulated Price
            </p>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm opacity-50">
             <p>24h High: ${(currentPrice * 1.05).toLocaleString(undefined, { maximumFractionDigits: 2})}</p>
             <p>24h Low: ${(currentPrice * 0.95).toLocaleString(undefined, { maximumFractionDigits: 2})}</p>
          </div>
        </div>
      </div>

      {/* Main Trading Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        {/* Chart */}
        <div className="xl:col-span-3 h-[500px]">
          <TradingViewChart symbol={selectedPair.symbol} />
        </div>

        {/* Trade Form */}
        <div className="xl:col-span-1">
          <div className="glass-card rounded-2xl p-4 flex flex-col h-full">
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => setOrderType("market")}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${orderType === "market" ? "bg-secondary text-foreground" : "text-muted-foreground"}`}
              >
                Market
              </button>
              <button
                disabled
                className="flex-1 py-2 rounded-lg text-sm font-medium transition-colors text-muted-foreground opacity-50 cursor-not-allowed"
                title="Limit orders coming soon"
              >
                Limit
              </button>
            </div>

            <div className="flex gap-2 mb-6">
              <button
                onClick={() => { setSide("buy"); setAmount(""); setErrorMsg(""); setSuccessMsg("") }}
                className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${side === "buy" ? "bg-success text-success-foreground glow-sm-green" : "bg-secondary text-muted-foreground"}`}
              >
                Buy
              </button>
              <button
                onClick={() => { setSide("sell"); setAmount(""); setErrorMsg(""); setSuccessMsg("") }}
                className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${side === "sell" ? "bg-destructive text-destructive-foreground" : "bg-secondary text-muted-foreground"}`}
              >
                Sell
              </button>
            </div>

            <div className="space-y-4 flex-1">
              <div className="space-y-2">
                <Label className="text-sm">Amount ({selectedPair.symbol})</Label>
                <div className="relative">
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    className="h-12 bg-secondary border-border font-trading pr-16"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-bold">{selectedPair.symbol}</span>
                </div>
                <div className="flex gap-2 mt-2">
                  {[0.25, 0.50, 0.75, 1.0].map((pct) => (
                    <button 
                      key={pct} 
                      onClick={() => setPercentageAmount(pct)}
                      className="flex-1 py-1 text-xs rounded bg-secondary hover:bg-secondary/80 transition-colors"
                    >
                      {pct * 100}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-secondary/50 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Order Value</span>
                  <span className="font-trading">${amount && currentPrice ? (parseFloat(amount) * currentPrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "0.00"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{side === 'buy' ? 'Available Cash' : 'Available Asset'}</span>
                  <span className="font-trading">
                    {side === 'buy' 
                      ? `$${portfolio?.virtual_balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT`
                      : `${positions.find(p => p.symbol === selectedPair.symbol)?.quantity || 0} ${selectedPair.symbol}`
                    }
                  </span>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm text-center">
                  {errorMsg}
                </div>
              )}
              {successMsg && (
                <div className="p-3 rounded-lg bg-success/10 border border-success/20 text-success text-sm text-center">
                  {successMsg}
                </div>
              )}
            </div>

            <Button
              onClick={handleTrade}
              disabled={isExecuting || !amount || parseFloat(amount) <= 0}
              className={`w-full h-12 mt-4 font-bold ${side === "buy" ? "bg-success hover:bg-success/90 text-success-foreground" : "bg-destructive hover:bg-destructive/90 text-destructive-foreground"} ${isExecuting ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {isExecuting ? <Loader2 className="w-5 h-5 animate-spin" /> : `${side === "buy" ? "Buy" : "Sell"} ${selectedPair.symbol}`}
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="h-[400px]">
          <OrderBook currentPrice={currentPrice} />
        </div>
        <div className="h-[400px] overflow-auto">
          <RecentTradesPanel transactions={transactions} />
        </div>
        <div className="lg:col-span-1">
          <OpenPositions positions={positions} />
        </div>
      </div>
    </div>
  )
}
