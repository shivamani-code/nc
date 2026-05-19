"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Clock,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"

// Cinematic easing
const EASE = [0.22, 1, 0.36, 1]

// Mock analytics data
const overviewStats = {
  totalTrades: 1247,
  winningTrades: 854,
  losingTrades: 393,
  winRate: 68.5,
  avgTrade: 142.50,
  profitFactor: 1.72,
  sharpeRatio: 2.14,
  maxDrawdown: -8.5,
}

const monthlyPerformance = [
  { month: "Jan", pnl: 4250, trades: 98 },
  { month: "Feb", pnl: 6180, trades: 112 },
  { month: "Mar", pnl: -1240, trades: 87 },
  { month: "Apr", pnl: 3890, trades: 105 },
  { month: "May", pnl: 5420, trades: 118 },
  { month: "Jun", pnl: 6032, trades: 127 },
]

const tradingInsights = [
  { label: "Best Trading Day", value: "Tuesday", detail: "+$4,230 avg" },
  { label: "Best Trading Hour", value: "10:00 AM", detail: "UTC" },
  { label: "Most Traded Asset", value: "BTC/USDT", detail: "342 trades" },
  { label: "Longest Win Streak", value: "12 trades", detail: "+$3,420" },
]

const recentPerformance = [
  { date: "Today", trades: 8, pnl: 847.32, winRate: 75 },
  { date: "Yesterday", trades: 12, pnl: 1203.45, winRate: 66.7 },
  { date: "This Week", trades: 45, pnl: 4532.67, winRate: 71.1 },
  { date: "This Month", trades: 156, pnl: 12847.89, winRate: 68.5 },
]

const tradeHistory = [
  { id: 1, pair: "BTC/USDT", type: "Long", entry: 66500, exit: 67200, pnl: 350, pnlPercent: 1.05, date: "2024-01-15 14:32" },
  { id: 2, pair: "ETH/USDT", type: "Short", entry: 3550, exit: 3480, pnl: 175, pnlPercent: 1.97, date: "2024-01-15 11:20" },
  { id: 3, pair: "SOL/USDT", type: "Long", entry: 140, exit: 138, pnl: -100, pnlPercent: -1.43, date: "2024-01-15 09:45" },
  { id: 4, pair: "BTC/USDT", type: "Long", entry: 65800, exit: 66200, pnl: 200, pnlPercent: 0.61, date: "2024-01-14 16:18" },
  { id: 5, pair: "AVAX/USDT", type: "Long", entry: 34.50, exit: 35.80, pnl: 130, pnlPercent: 3.77, date: "2024-01-14 13:05" },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

// Overview Stats Cards
function OverviewStats() {
  const stats = [
    { label: "Total Trades", value: overviewStats.totalTrades.toLocaleString(), icon: Activity, color: "text-primary" },
    { label: "Win Rate", value: `${overviewStats.winRate}%`, icon: Target, color: "text-success" },
    { label: "Profit Factor", value: overviewStats.profitFactor.toFixed(2), icon: TrendingUp, color: "text-accent" },
    { label: "Sharpe Ratio", value: overviewStats.sharpeRatio.toFixed(2), icon: Zap, color: "text-warning" },
  ]

  return (
    <>
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={itemVariants}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-secondary ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
          <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
          <p className="text-2xl font-bold font-trading">{stat.value}</p>
        </motion.div>
      ))}
    </>
  )
}

// Performance Chart
function PerformanceChart() {
  const maxPnl = Math.max(...monthlyPerformance.map(m => Math.abs(m.pnl)))

  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6 lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Monthly Performance</h3>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-success" />
            <span className="text-muted-foreground">Profit</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive" />
            <span className="text-muted-foreground">Loss</span>
          </div>
        </div>
      </div>

      <div className="h-64 flex items-end justify-between gap-4 px-4">
        {monthlyPerformance.map((month, index) => (
          <motion.div
            key={month.month}
            initial={{ height: 0 }}
            animate={{ height: `${(Math.abs(month.pnl) / maxPnl) * 100}%` }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex-1 flex flex-col items-center"
          >
            <div
              className={`w-full rounded-t-lg ${month.pnl >= 0 ? "bg-success" : "bg-destructive"}`}
              style={{ height: "100%" }}
            />
            <p className="mt-2 text-sm text-muted-foreground">{month.month}</p>
            <p className={`text-xs font-trading ${month.pnl >= 0 ? "text-success" : "text-destructive"}`}>
              {month.pnl >= 0 ? "+" : ""}${month.pnl.toLocaleString()}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// Win/Loss Breakdown
function WinLossBreakdown() {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Win/Loss Breakdown</h3>
        <PieChart className="w-5 h-5 text-muted-foreground" />
      </div>

      {/* Donut Chart */}
      <div className="relative w-40 h-40 mx-auto mb-6">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="oklch(0.6 0.22 25)"
            strokeWidth="20"
            strokeDasharray={`${100 - overviewStats.winRate} 100`}
            strokeDashoffset="0"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="oklch(0.7 0.2 145)"
            strokeWidth="20"
            strokeDasharray={`${overviewStats.winRate} 100`}
            strokeDashoffset={`-${100 - overviewStats.winRate}`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-3xl font-bold">{overviewStats.winRate}%</p>
            <p className="text-xs text-muted-foreground">Win Rate</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 rounded-xl bg-success/10">
          <p className="text-sm text-muted-foreground mb-1">Winning</p>
          <p className="text-xl font-bold text-success">{overviewStats.winningTrades}</p>
        </div>
        <div className="p-3 rounded-xl bg-destructive/10">
          <p className="text-sm text-muted-foreground mb-1">Losing</p>
          <p className="text-xl font-bold text-destructive">{overviewStats.losingTrades}</p>
        </div>
      </div>
    </motion.div>
  )
}

// Trading Insights
function TradingInsights() {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-6">Trading Insights</h3>
      <div className="space-y-4">
        {tradingInsights.map((insight, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
            <div>
              <p className="text-sm text-muted-foreground">{insight.label}</p>
              <p className="font-medium">{insight.value}</p>
            </div>
            <span className="text-sm text-muted-foreground">{insight.detail}</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// Recent Performance Summary
function RecentPerformanceSummary() {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Recent Performance</h3>
        <Clock className="w-5 h-5 text-muted-foreground" />
      </div>
      <div className="space-y-3">
        {recentPerformance.map((period, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
            <div>
              <p className="font-medium">{period.date}</p>
              <p className="text-sm text-muted-foreground">{period.trades} trades</p>
            </div>
            <div className="text-right">
              <p className={`font-trading font-medium ${period.pnl >= 0 ? "text-success" : "text-destructive"}`}>
                {period.pnl >= 0 ? "+" : ""}${period.pnl.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">{period.winRate}% win</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// Trade History Table
function TradeHistoryTable() {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6 lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Trade History</h3>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left text-sm text-muted-foreground font-medium pb-3">Pair</th>
              <th className="text-left text-sm text-muted-foreground font-medium pb-3">Type</th>
              <th className="text-right text-sm text-muted-foreground font-medium pb-3">Entry</th>
              <th className="text-right text-sm text-muted-foreground font-medium pb-3">Exit</th>
              <th className="text-right text-sm text-muted-foreground font-medium pb-3">P&L</th>
              <th className="text-right text-sm text-muted-foreground font-medium pb-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {tradeHistory.map((trade, index) => (
              <motion.tr
                key={trade.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
              >
                <td className="py-4 font-medium">{trade.pair}</td>
                <td className="py-4">
                  <span className={`flex items-center gap-1 ${trade.type === "Long" ? "text-success" : "text-destructive"}`}>
                    {trade.type === "Long" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {trade.type}
                  </span>
                </td>
                <td className="py-4 text-right font-trading">${trade.entry.toLocaleString()}</td>
                <td className="py-4 text-right font-trading">${trade.exit.toLocaleString()}</td>
                <td className="py-4 text-right">
                  <span className={`flex items-center justify-end gap-1 ${trade.pnl >= 0 ? "text-success" : "text-destructive"}`}>
                    {trade.pnl >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    ${Math.abs(trade.pnl)} ({trade.pnlPercent >= 0 ? "+" : ""}{trade.pnlPercent}%)
                  </span>
                </td>
                <td className="py-4 text-right text-muted-foreground text-sm">{trade.date}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

// Risk Metrics
function RiskMetrics() {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-6">Risk Metrics</h3>
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground text-sm">Max Drawdown</span>
            <span className="font-bold text-destructive">{overviewStats.maxDrawdown}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-destructive rounded-full"
              style={{ width: `${Math.abs(overviewStats.maxDrawdown)}%` }}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="p-3 rounded-xl bg-secondary/50">
            <p className="text-sm text-muted-foreground mb-1">Avg Trade</p>
            <p className="text-lg font-bold font-trading">${overviewStats.avgTrade}</p>
          </div>
          <div className="p-3 rounded-xl bg-secondary/50">
            <p className="text-sm text-muted-foreground mb-1">Risk/Reward</p>
            <p className="text-lg font-bold">1:1.72</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Main Analytics Page
export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d")

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-muted-foreground">Deep dive into your trading performance</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-secondary rounded-lg">
            {["7d", "30d", "90d", "1y", "All"].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 rounded text-sm transition-colors ${
                  timeRange === range ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <Button variant="outline" className="border-border">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <OverviewStats />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <PerformanceChart />
        <WinLossBreakdown />
      </div>

      {/* Insights Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <TradingInsights />
        <RecentPerformanceSummary />
        <RiskMetrics />
      </div>

      {/* Trade History */}
      <div className="grid grid-cols-1 gap-6">
        <TradeHistoryTable />
      </div>
    </motion.div>
  )
}
