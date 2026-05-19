"use client"

import { motion } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Filter,
  Download,
  RefreshCw,
  AlertCircle,
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const tradingData = [
  { time: "00:00", volume: 45000000, trades: 12500 },
  { time: "02:00", volume: 38000000, trades: 9800 },
  { time: "04:00", volume: 52000000, trades: 14200 },
  { time: "06:00", volume: 67000000, trades: 18500 },
  { time: "08:00", volume: 95000000, trades: 26000 },
  { time: "10:00", volume: 112000000, trades: 31500 },
  { time: "12:00", volume: 98000000, trades: 27800 },
  { time: "14:00", volume: 105000000, trades: 29200 },
  { time: "16:00", volume: 89000000, trades: 24500 },
  { time: "18:00", volume: 76000000, trades: 21000 },
  { time: "20:00", volume: 82000000, trades: 22800 },
  { time: "22:00", volume: 71000000, trades: 19500 },
]

const topPairs = [
  { pair: "BTC/USDT", volume: "$425.8M", trades: "45,231", change: "+5.2%", trend: "up" },
  { pair: "ETH/USDT", volume: "$198.4M", trades: "32,456", change: "+3.8%", trend: "up" },
  { pair: "SOL/USDT", volume: "$87.2M", trades: "18,923", change: "-2.1%", trend: "down" },
  { pair: "XRP/USDT", volume: "$45.6M", trades: "12,456", change: "+1.5%", trend: "up" },
  { pair: "DOGE/USDT", volume: "$32.1M", trades: "28,345", change: "+8.9%", trend: "up" },
  { pair: "ADA/USDT", volume: "$28.9M", trades: "9,234", change: "-0.8%", trend: "down" },
]

const recentTrades = [
  { id: "TXN-001", pair: "BTC/USDT", type: "BUY", amount: "$125,450", user: "alex.t@example.com", time: "2 sec ago", status: "completed" },
  { id: "TXN-002", pair: "ETH/USDT", type: "SELL", amount: "$45,230", user: "sarah.c@example.com", time: "5 sec ago", status: "completed" },
  { id: "TXN-003", pair: "SOL/USDT", type: "BUY", amount: "$12,340", user: "mike.j@example.com", time: "8 sec ago", status: "processing" },
  { id: "TXN-004", pair: "BTC/USDT", type: "SELL", amount: "$892,100", user: "emma.w@example.com", time: "12 sec ago", status: "flagged" },
  { id: "TXN-005", pair: "XRP/USDT", type: "BUY", amount: "$5,670", user: "david.l@example.com", time: "15 sec ago", status: "completed" },
  { id: "TXN-006", pair: "DOGE/USDT", type: "BUY", amount: "$2,340", user: "lisa.a@example.com", time: "18 sec ago", status: "completed" },
  { id: "TXN-007", pair: "ETH/USDT", type: "SELL", amount: "$67,890", user: "james.m@example.com", time: "22 sec ago", status: "completed" },
  { id: "TXN-008", pair: "ADA/USDT", type: "BUY", amount: "$8,920", user: "anna.m@example.com", time: "25 sec ago", status: "completed" },
]

const statusColors: Record<string, string> = {
  completed: "bg-emerald-500/10 text-emerald-500",
  processing: "bg-amber-500/10 text-amber-500",
  flagged: "bg-red-500/10 text-red-500",
}

export default function TradingActivityPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Trading Activity</h1>
          <p className="text-muted-foreground">Real-time trading monitoring and analytics</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground hover:bg-muted transition-colors">
            <RefreshCw className="w-4 h-4" />
            Auto-refresh: On
          </button>
          <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors">
            <Download className="w-4 h-4" />
            Export Data
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "24h Volume", value: "$892.4M", change: "+12.5%", trend: "up", icon: Activity },
          { label: "Total Trades", value: "245,231", change: "+8.2%", trend: "up", icon: TrendingUp },
          { label: "Avg Trade Size", value: "$3,640", change: "-2.1%", trend: "down", icon: Clock },
          { label: "Flagged Trades", value: "23", change: "+5", trend: "up", icon: AlertCircle, alert: true },
        ].map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-5 rounded-xl bg-card border ${metric.alert ? "border-red-500/50" : "border-border"}`}
          >
            <div className="flex items-start justify-between">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  metric.alert ? "bg-red-500/10" : "bg-primary/10"
                }`}
              >
                <metric.icon className={`w-5 h-5 ${metric.alert ? "text-red-500" : "text-primary"}`} />
              </div>
              <div
                className={`flex items-center gap-1 text-xs font-medium ${
                  metric.trend === "up"
                    ? metric.alert
                      ? "text-red-500"
                      : "text-emerald-500"
                    : "text-red-500"
                }`}
              >
                {metric.trend === "up" ? (
                  <ArrowUpRight className="w-3 h-3" />
                ) : (
                  <ArrowDownRight className="w-3 h-3" />
                )}
                {metric.change}
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold text-foreground">{metric.value}</p>
              <p className="text-sm text-muted-foreground">{metric.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Volume Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-5 rounded-xl bg-card border border-border"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">Trading Volume (24h)</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-red-500" />
              <span className="text-xs text-muted-foreground">Volume</span>
            </div>
            <select className="h-8 px-3 rounded-lg bg-muted border border-border text-xs text-foreground">
              <option>24 Hours</option>
              <option>7 Days</option>
              <option>30 Days</option>
            </select>
          </div>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={tradingData}>
              <defs>
                <linearGradient id="tradingVolumeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748b", fontSize: 11 }}
                tickFormatter={(value) => `$${(value / 1000000).toFixed(0)}M`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [`$${(value / 1000000).toFixed(2)}M`, "Volume"]}
              />
              <Area
                type="monotone"
                dataKey="volume"
                stroke="#ef4444"
                strokeWidth={2}
                fill="url(#tradingVolumeGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-6">
        {/* Top Trading Pairs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-5 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Top Trading Pairs</h3>
            <button className="text-xs text-primary hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {topPairs.map((pair, index) => (
              <div
                key={pair.pair}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{pair.pair}</p>
                    <p className="text-xs text-muted-foreground">{pair.trades} trades</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{pair.volume}</p>
                  <p
                    className={`text-xs font-medium flex items-center justify-end gap-1 ${
                      pair.trend === "up" ? "text-emerald-500" : "text-red-500"
                    }`}
                  >
                    {pair.trend === "up" ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {pair.change}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Live Trade Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="p-5 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-foreground">Live Trade Feed</h3>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <button className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <Filter className="w-3 h-3" />
              Filter
            </button>
          </div>
          <div className="space-y-2 max-h-[360px] overflow-y-auto">
            {recentTrades.map((trade) => (
              <div
                key={trade.id}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-6 rounded flex items-center justify-center text-xs font-bold ${
                      trade.type === "BUY"
                        ? "bg-emerald-500/10 text-emerald-500"
                        : "bg-red-500/10 text-red-500"
                    }`}
                  >
                    {trade.type}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground">{trade.pair}</p>
                      <span className={`px-1.5 py-0.5 rounded text-xs ${statusColors[trade.status]}`}>
                        {trade.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{trade.user}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{trade.amount}</p>
                  <p className="text-xs text-muted-foreground">{trade.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
