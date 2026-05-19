"use client"

import { motion } from "framer-motion"
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  TrendingUp, 
  PieChart,
  BarChart3,
  Calendar,
  Download,
  Filter
} from "lucide-react"
import { Button } from "@/components/ui/button"

// Cinematic easing
const EASE = [0.22, 1, 0.36, 1] as const

// Mock portfolio data
const portfolioSummary = {
  totalValue: 124532.67,
  totalCost: 100000,
  totalPnL: 24532.67,
  totalPnLPercent: 24.53,
  dailyPnL: 2847.32,
  dailyPnLPercent: 2.34,
}

const assets = [
  { symbol: "BTC", name: "Bitcoin", holdings: 0.85, avgCost: 58000, currentPrice: 67432.50, value: 57317.63, pnl: 8017.63, pnlPercent: 16.27, allocation: 46 },
  { symbol: "ETH", name: "Ethereum", holdings: 12.5, avgCost: 3200, currentPrice: 3521.80, value: 44022.50, pnl: 4022.50, pnlPercent: 10.06, allocation: 35 },
  { symbol: "SOL", name: "Solana", holdings: 85, avgCost: 120, currentPrice: 142.65, value: 12125.25, pnl: 1925.25, pnlPercent: 18.88, allocation: 10 },
  { symbol: "AVAX", name: "Avalanche", holdings: 150, avgCost: 32, currentPrice: 35.42, value: 5313.00, pnl: 513.00, pnlPercent: 10.69, allocation: 4 },
  { symbol: "MATIC", name: "Polygon", holdings: 5000, avgCost: 0.95, currentPrice: 0.89, value: 4450.00, pnl: -300.00, pnlPercent: -6.32, allocation: 4 },
  { symbol: "USDT", name: "Tether", holdings: 1304.29, avgCost: 1, currentPrice: 1, value: 1304.29, pnl: 0, pnlPercent: 0, allocation: 1 },
]

const performanceData = {
  weekly: [
    { day: "Mon", value: 118500 },
    { day: "Tue", value: 119200 },
    { day: "Wed", value: 121800 },
    { day: "Thu", value: 120500 },
    { day: "Fri", value: 122300 },
    { day: "Sat", value: 123100 },
    { day: "Sun", value: 124532 },
  ],
  trades: 156,
  winRate: 68.5,
  avgWin: 245.50,
  avgLoss: -142.30,
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: { 
    opacity: 1, 
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: EASE }
  }
}

// Portfolio Value Card
function PortfolioValueCard() {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6 lg:col-span-2">
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-muted-foreground text-sm mb-1">Portfolio Value</p>
          <h2 className="text-4xl font-bold font-trading">${portfolioSummary.totalValue.toLocaleString()}</h2>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Total P&L</p>
          <p className={`text-xl font-bold ${portfolioSummary.totalPnL >= 0 ? "text-success" : "text-destructive"}`}>
            {portfolioSummary.totalPnL >= 0 ? "+" : ""}${portfolioSummary.totalPnL.toLocaleString()}
          </p>
          <p className={`text-sm ${portfolioSummary.totalPnLPercent >= 0 ? "text-success" : "text-destructive"}`}>
            {portfolioSummary.totalPnLPercent >= 0 ? "+" : ""}{portfolioSummary.totalPnLPercent}%
          </p>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="h-48 relative">
        <svg className="w-full h-full" viewBox="0 0 400 150" preserveAspectRatio="none">
          <defs>
            <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.65 0.25 290 / 0.4)" />
              <stop offset="100%" stopColor="oklch(0.65 0.25 290 / 0)" />
            </linearGradient>
          </defs>
          {/* Grid lines */}
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1="0" y1={i * 50} x2="400" y2={i * 50} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          ))}
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            d="M0,120 L60,110 L120,80 L180,95 L240,70 L300,55 L360,40 L400,20"
            fill="none"
            stroke="oklch(0.65 0.25 290)"
            strokeWidth="3"
          />
          <path
            d="M0,120 L60,110 L120,80 L180,95 L240,70 L300,55 L360,40 L400,20 L400,150 L0,150 Z"
            fill="url(#portfolioGradient)"
          />
        </svg>
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-muted-foreground px-2">
          {performanceData.weekly.map((d) => (
            <span key={d.day}>{d.day}</span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// Quick Stats
function QuickStatsCards() {
  const stats = [
    { label: "Today's P&L", value: `$${portfolioSummary.dailyPnL.toLocaleString()}`, change: `${portfolioSummary.dailyPnLPercent}%`, positive: true },
    { label: "Initial Investment", value: `$${portfolioSummary.totalCost.toLocaleString()}`, change: null, positive: true },
  ]

  return (
    <>
      {stats.map((stat) => (
        <motion.div key={stat.label} variants={itemVariants} className="glass-card rounded-2xl p-6">
          <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
          <p className="text-2xl font-bold font-trading">{stat.value}</p>
          {stat.change && (
            <p className={`text-sm mt-1 flex items-center gap-1 ${stat.positive ? "text-success" : "text-destructive"}`}>
              {stat.positive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              {stat.change}
            </p>
          )}
        </motion.div>
      ))}
    </>
  )
}

// Allocation Chart
function AllocationChart() {
  const colors = [
    "oklch(0.65 0.25 290)", // Primary purple
    "oklch(0.7 0.2 230)",   // Accent blue
    "oklch(0.7 0.2 145)",   // Success green
    "oklch(0.75 0.18 65)",  // Warning orange
    "oklch(0.6 0.22 25)",   // Destructive red
    "oklch(0.5 0 0)",       // Gray
  ]

  let cumulativePercent = 0

  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Asset Allocation</h3>
        <PieChart className="w-5 h-5 text-muted-foreground" />
      </div>

      {/* Donut Chart */}
      <div className="relative w-48 h-48 mx-auto mb-6">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          {assets.filter(a => a.allocation > 0).map((asset, index) => {
            const strokeDasharray = `${asset.allocation} ${100 - asset.allocation}`
            const strokeDashoffset = -cumulativePercent
            cumulativePercent += asset.allocation
            
            return (
              <circle
                key={asset.symbol}
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke={colors[index % colors.length]}
                strokeWidth="20"
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-500"
              />
            )
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-bold">6</p>
            <p className="text-xs text-muted-foreground">Assets</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-2">
        {assets.filter(a => a.allocation > 0).slice(0, 5).map((asset, index) => (
          <div key={asset.symbol} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} />
              <span>{asset.symbol}</span>
            </div>
            <span className="text-muted-foreground">{asset.allocation}%</span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// Holdings Table
function HoldingsTable() {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6 lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Holdings</h3>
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
              <th className="text-left text-sm text-muted-foreground font-medium pb-3">Asset</th>
              <th className="text-right text-sm text-muted-foreground font-medium pb-3">Holdings</th>
              <th className="text-right text-sm text-muted-foreground font-medium pb-3">Avg Cost</th>
              <th className="text-right text-sm text-muted-foreground font-medium pb-3">Current Price</th>
              <th className="text-right text-sm text-muted-foreground font-medium pb-3">Value</th>
              <th className="text-right text-sm text-muted-foreground font-medium pb-3">P&L</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset, index) => (
              <motion.tr
                key={asset.symbol}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
              >
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{asset.symbol.slice(0, 2)}</span>
                    </div>
                    <div>
                      <p className="font-medium">{asset.symbol}</p>
                      <p className="text-sm text-muted-foreground">{asset.name}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 text-right font-trading">{asset.holdings}</td>
                <td className="py-4 text-right font-trading">${asset.avgCost.toLocaleString()}</td>
                <td className="py-4 text-right font-trading">${asset.currentPrice.toLocaleString()}</td>
                <td className="py-4 text-right font-bold font-trading">${asset.value.toLocaleString()}</td>
                <td className="py-4 text-right">
                  <div className={asset.pnl >= 0 ? "text-success" : "text-destructive"}>
                    <p className="font-trading font-medium">
                      {asset.pnl >= 0 ? "+" : ""}${asset.pnl.toLocaleString()}
                    </p>
                    <p className="text-sm">
                      {asset.pnlPercent >= 0 ? "+" : ""}{asset.pnlPercent}%
                    </p>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

// Performance Stats
function PerformanceStats() {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Trading Performance</h3>
        <BarChart3 className="w-5 h-5 text-muted-foreground" />
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground text-sm">Win Rate</span>
            <span className="font-bold text-success">{performanceData.winRate}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${performanceData.winRate}%` }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-success rounded-full"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-secondary/50">
            <p className="text-muted-foreground text-sm mb-1">Total Trades</p>
            <p className="text-2xl font-bold">{performanceData.trades}</p>
          </div>
          <div className="p-4 rounded-xl bg-secondary/50">
            <p className="text-muted-foreground text-sm mb-1">Avg Win</p>
            <p className="text-2xl font-bold text-success">${performanceData.avgWin}</p>
          </div>
          <div className="p-4 rounded-xl bg-secondary/50">
            <p className="text-muted-foreground text-sm mb-1">Avg Loss</p>
            <p className="text-2xl font-bold text-destructive">${Math.abs(performanceData.avgLoss)}</p>
          </div>
          <div className="p-4 rounded-xl bg-secondary/50">
            <p className="text-muted-foreground text-sm mb-1">Profit Factor</p>
            <p className="text-2xl font-bold">1.72</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Main Portfolio Page
export default function PortfolioPage() {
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
          <h1 className="text-2xl font-bold">Portfolio</h1>
          <p className="text-muted-foreground">Track your assets and performance</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="border-border">
            <Calendar className="w-4 h-4 mr-2" />
            Last 7 Days
          </Button>
          <Button variant="outline" className="border-border">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <PortfolioValueCard />
        <QuickStatsCards />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <HoldingsTable />
        <div className="space-y-6">
          <AllocationChart />
          <PerformanceStats />
        </div>
      </div>
    </motion.div>
  )
}
