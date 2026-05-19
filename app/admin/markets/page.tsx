"use client"

import { motion } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Settings,
  Power,
  AlertCircle,
  Check,
} from "lucide-react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const marketPairs = [
  { pair: "BTC/USDT", price: "$67,234.50", change24h: "+2.34%", volume: "$425.8M", high: "$68,100", low: "$65,800", status: "active", spread: "0.01%" },
  { pair: "ETH/USDT", price: "$3,456.78", change24h: "+1.89%", volume: "$198.4M", high: "$3,520", low: "$3,380", status: "active", spread: "0.02%" },
  { pair: "SOL/USDT", price: "$145.23", change24h: "-0.45%", volume: "$87.2M", high: "$148.50", low: "$142.10", status: "active", spread: "0.03%" },
  { pair: "XRP/USDT", price: "$0.5234", change24h: "+3.21%", volume: "$45.6M", high: "$0.5450", low: "$0.5100", status: "active", spread: "0.02%" },
  { pair: "DOGE/USDT", price: "$0.0823", change24h: "+5.67%", volume: "$32.1M", high: "$0.0865", low: "$0.0780", status: "active", spread: "0.05%" },
  { pair: "ADA/USDT", price: "$0.4567", change24h: "-1.23%", volume: "$28.9M", high: "$0.4720", low: "$0.4480", status: "active", spread: "0.03%" },
  { pair: "AVAX/USDT", price: "$34.56", change24h: "+0.78%", volume: "$21.3M", high: "$35.20", low: "$33.80", status: "maintenance", spread: "0.04%" },
  { pair: "DOT/USDT", price: "$7.89", change24h: "-0.34%", volume: "$18.7M", high: "$8.10", low: "$7.70", status: "active", spread: "0.03%" },
]

const priceData = [
  { time: "00:00", btc: 65800, eth: 3380 },
  { time: "04:00", btc: 66200, eth: 3420 },
  { time: "08:00", btc: 67100, eth: 3480 },
  { time: "12:00", btc: 66800, eth: 3450 },
  { time: "16:00", btc: 67500, eth: 3490 },
  { time: "20:00", btc: 67234, eth: 3456 },
]

export default function MarketsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Market Data</h1>
          <p className="text-muted-foreground">Manage trading pairs and market configurations</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground hover:bg-muted transition-colors">
            <Settings className="w-4 h-4" />
            Configure
          </button>
          <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors">
            <Activity className="w-4 h-4" />
            Add Pair
          </button>
        </div>
      </div>

      {/* Price Overview Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-xl bg-card border border-border"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">Price Overview (24h)</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-[#F7931A]" />
              <span className="text-xs text-muted-foreground">BTC</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-[#627EEA]" />
              <span className="text-xs text-muted-foreground">ETH</span>
            </div>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={priceData}>
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
              <YAxis yAxisId="btc" orientation="left" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
              <YAxis yAxisId="eth" orientation="right" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} tickFormatter={(v) => `$${v}`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
              />
              <Line yAxisId="btc" type="monotone" dataKey="btc" stroke="#F7931A" strokeWidth={2} dot={false} />
              <Line yAxisId="eth" type="monotone" dataKey="eth" stroke="#627EEA" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Market Pairs Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-xl bg-card border border-border overflow-hidden"
      >
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground">Trading Pairs</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase">Pair</th>
              <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase">Price</th>
              <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase">24h Change</th>
              <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase">Volume</th>
              <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase">High / Low</th>
              <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase">Spread</th>
              <th className="text-center p-4 text-xs font-semibold text-muted-foreground uppercase">Status</th>
              <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {marketPairs.map((market) => (
              <tr key={market.pair} className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="p-4">
                  <span className="text-sm font-medium text-foreground">{market.pair}</span>
                </td>
                <td className="p-4 text-right">
                  <span className="text-sm font-semibold text-foreground">{market.price}</span>
                </td>
                <td className="p-4 text-right">
                  <span className={`text-sm font-medium flex items-center justify-end gap-1 ${
                    market.change24h.startsWith("+") ? "text-emerald-500" : "text-red-500"
                  }`}>
                    {market.change24h.startsWith("+") ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                    {market.change24h}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <span className="text-sm text-foreground">{market.volume}</span>
                </td>
                <td className="p-4 text-right">
                  <span className="text-xs text-muted-foreground">{market.high} / {market.low}</span>
                </td>
                <td className="p-4 text-right">
                  <span className="text-sm text-foreground">{market.spread}</span>
                </td>
                <td className="p-4 text-center">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                    market.status === "active" 
                      ? "bg-emerald-500/10 text-emerald-500" 
                      : "bg-amber-500/10 text-amber-500"
                  }`}>
                    {market.status === "active" ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                    {market.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                      <Settings className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                      <Power className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
