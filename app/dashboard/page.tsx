"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useState } from "react"
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  TrendingDown,
  Wallet,
  Activity,
  Eye,
  Plus,
  Sparkles,
  ChevronRight,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { useDashboardData } from "@/hooks/use-dashboard-data"

// Cinematic easing
const EASE = [0.22, 1, 0.36, 1] as const

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.12 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: EASE }
  }
}

// Portfolio Summary Card
function PortfolioSummary({ portfolio }: { portfolio: any }) {
  const [timeRange, setTimeRange] = useState<'1D' | '1W' | '1M' | '1Y'>('1W')

  const totalValue = portfolio?.total_value || 0
  const dailyChange = portfolio?._daily_change || 0
  const dailyChangePercent = portfolio?._daily_change_percent || 0
  const isPositive = dailyChange >= 0

  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={itemVariants} 
      className="lg:col-span-2 glass-card p-6 sm:p-8 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-radial from-primary/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="relative">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-muted-foreground text-sm mb-2">Total Portfolio Value</p>
            <h2 className="text-4xl sm:text-5xl font-bold font-trading">
              ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
            <div className="flex items-center gap-4 mt-3">
              <span className={`flex items-center gap-1.5 text-sm font-medium ${isPositive ? 'text-success' : 'text-destructive'}`}>
                {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {isPositive ? '+' : ''}${Math.abs(dailyChange).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({Math.abs(dailyChangePercent).toFixed(2)}%)
              </span>
              <span className="text-muted-foreground text-sm">Simulated 1D</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/dashboard/trade">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20">
                  <Plus className="w-4 h-4 mr-2" />
                  New Trade
                </Button>
              </motion.div>
            </Link>
          </div>
        </div>

        {/* Time range selector */}
        <div className="flex items-center gap-1 mb-6 p-1 bg-secondary/50 rounded-xl w-fit">
          {(['1D', '1W', '1M', '1Y'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                timeRange === range 
                  ? 'bg-card text-foreground shadow-sm' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {range}
            </button>
          ))}
        </div>

        {/* Animated Chart (Preserved Cinematic SVG) */}
        <div className="h-40 sm:h-48 relative">
          <svg className="w-full h-full" viewBox="0 0 400 120" preserveAspectRatio="none">
            <defs>
              <linearGradient id="dashboardGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.68 0.28 285 / 0.4)" />
                <stop offset="50%" stopColor="oklch(0.68 0.28 285 / 0.1)" />
                <stop offset="100%" stopColor="oklch(0.68 0.28 285 / 0)" />
              </linearGradient>
              <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="oklch(0.68 0.28 285)" />
                <stop offset="50%" stopColor="oklch(0.75 0.18 210)" />
                <stop offset="100%" stopColor="oklch(0.68 0.28 285)" />
              </linearGradient>
            </defs>
            
            {/* Area fill */}
            <motion.path
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              d="M0,100 C40,95 60,70 100,65 C140,60 160,40 200,35 C240,30 280,50 320,40 C360,30 380,20 400,15 L400,120 L0,120 Z"
              fill="url(#dashboardGradient)"
            />
            
            {/* Main line */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.3, duration: 1.5, ease: "easeInOut" }}
              d="M0,100 C40,95 60,70 100,65 C140,60 160,40 200,35 C240,30 280,50 320,40 C360,30 380,20 400,15"
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Glow effect */}
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.5 }}
              transition={{ delay: 0.3, duration: 1.5, ease: "easeInOut" }}
              d="M0,100 C40,95 60,70 100,65 C140,60 160,40 200,35 C240,30 280,50 320,40 C360,30 380,20 400,15"
              fill="none"
              stroke="oklch(0.68 0.28 285)"
              strokeWidth="10"
              strokeLinecap="round"
              filter="blur(8px)"
            />
          </svg>
          
          {/* Time labels */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-muted-foreground px-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Quick Stats Cards
function QuickStats({ portfolio, positions }: { portfolio: any, positions: any[] }) {
  const totalProfit = portfolio?.total_pnl || 0
  const isProfitPositive = totalProfit >= 0

  const openPositionsCount = positions?.length || 0
  const profitablePositions = positions?.filter(p => p.unrealized_pnl > 0).length || 0
  const winRate = openPositionsCount > 0 ? (profitablePositions / openPositionsCount) * 100 : 0

  const stats = [
    { 
      label: "Total Unrealized PnL", 
      value: `${isProfitPositive ? '+' : '-'}$${Math.abs(totalProfit).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, 
      change: `Live`, 
      positive: isProfitPositive, 
      icon: TrendingUp, 
      gradient: "from-success/20 to-success/5" 
    },
    { 
      label: "Open Positions", 
      value: openPositionsCount.toString(), 
      change: `${profitablePositions} profitable`, 
      positive: profitablePositions > 0, 
      icon: Activity, 
      gradient: "from-primary/20 to-primary/5" 
    },
    { 
      label: "Win Rate", 
      value: `${winRate.toFixed(1)}%`, 
      change: "Active positions", 
      positive: winRate > 50, 
      icon: Zap, 
      gradient: "from-accent/20 to-accent/5" 
    },
  ]

  return (
    <>
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          variants={itemVariants}
          whileHover={{ y: -6, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="glass-card p-6 relative overflow-hidden cursor-pointer shadow-glow-subtle hover-lift"
        >
          {/* Background gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-50`} />
          
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.positive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
            <p className="text-2xl sm:text-3xl font-bold font-trading">{stat.value}</p>
            <p className={`text-sm mt-2 ${stat.positive ? "text-success" : "text-destructive"}`}>
              {stat.change}
            </p>
          </div>
        </motion.div>
      ))}
    </>
  )
}

// Holdings Table
function HoldingsTable({ positions }: { positions: any[] }) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card p-6 lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Your Holdings</h3>
        <Link href="/dashboard/portfolio">
          <motion.div whileHover={{ x: 4 }} className="flex items-center gap-1 text-primary text-sm font-medium">
            View All
            <ArrowUpRight className="w-4 h-4" />
          </motion.div>
        </Link>
      </div>

      <div className="overflow-x-auto -mx-6 px-6">
        {positions.length === 0 ? (
          <div className="py-12 text-center text-muted-foreground flex flex-col items-center">
            <Wallet className="w-12 h-12 mb-4 opacity-20" />
            <p>No open positions yet.</p>
            <Link href="/dashboard/trade">
              <Button variant="link" className="text-primary mt-2">Start Trading</Button>
            </Link>
          </div>
        ) : (
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left text-sm text-muted-foreground font-medium pb-4">Asset</th>
                <th className="text-right text-sm text-muted-foreground font-medium pb-4">Price</th>
                <th className="text-right text-sm text-muted-foreground font-medium pb-4">PnL %</th>
                <th className="text-right text-sm text-muted-foreground font-medium pb-4 hidden sm:table-cell">Holdings</th>
                <th className="text-right text-sm text-muted-foreground font-medium pb-4">Value</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((pos, index) => {
                const isPositive = pos.unrealized_pnl >= 0
                return (
                  <motion.tr
                    key={pos.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.05, duration: 0.4 }}
                    className="border-b border-border/30 hover:bg-secondary/30 cursor-pointer transition-colors group"
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary font-bold group-hover:scale-105 transition-transform">
                          {pos.symbol.slice(0, 1)}
                        </div>
                        <div>
                          <p className="font-semibold">{pos.symbol}</p>
                          <p className="text-sm text-muted-foreground">{pos.asset_name || pos.symbol}</p>
                        </div>
                      </div>
                    </td>
                    <td className="text-right py-4">
                      <p className="font-trading font-medium">${pos.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}</p>
                    </td>
                    <td className="text-right py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-sm font-medium transition-colors ${isPositive ? "text-success bg-success/10" : "text-destructive bg-destructive/10"}`}>
                        {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {Math.abs(pos.unrealized_pnl_percent).toFixed(2)}%
                      </span>
                    </td>
                    <td className="text-right py-4 hidden sm:table-cell">
                      <p className="font-trading">{pos.quantity}</p>
                    </td>
                    <td className="text-right py-4">
                      <p className="font-bold font-trading">${pos.market_value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </motion.div>
  )
}

// Recent Trades (Transactions Ledger)
function RecentTrades({ transactions }: { transactions: any[] }) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Recent Activity</h3>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
          <Eye className="w-5 h-5" />
        </Button>
      </div>

      <div className="space-y-3">
        {transactions.length === 0 ? (
           <p className="text-center text-muted-foreground py-8 text-sm">No recent transactions.</p>
        ) : (
          transactions.map((tx, index) => {
            const isCredit = tx.amount >= 0
            const Icon = tx.type === 'buy' ? TrendingUp : tx.type === 'sell' ? TrendingDown : tx.type === 'deposit' ? Plus : Activity
            
            return (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.05, duration: 0.4 }}
                whileHover={{ x: 4, backgroundColor: 'oklch(0.14 0.015 280 / 0.8)' }}
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isCredit ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-sm capitalize">
                      {tx.type} {tx.description ? `- ${tx.description.split(' ')[0]}` : ''}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(tx.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <p className={`font-trading text-sm font-medium ${isCredit ? 'text-success' : 'text-foreground'}`}>
                  {isCredit ? '+' : ''}${Math.abs(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </motion.div>
            )
          })
        )}
      </div>
    </motion.div>
  )
}

// Trending Assets (Watchlist bound)
function TrendingAssets({ watchlist }: { watchlist: any[] }) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Watchlist</h3>
        <Sparkles className="w-4 h-4 text-primary" />
      </div>
      <div className="space-y-3">
        {watchlist.length === 0 ? (
          <p className="text-center text-muted-foreground py-8 text-sm">Watchlist is empty.</p>
        ) : (
          watchlist.map((asset, index) => {
            const isPositive = asset.change >= 0
            return (
              <motion.div
                key={asset.symbol}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05, duration: 0.4 }}
                whileHover={{ x: 4, scale: 1.01 }}
                className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">{asset.symbol.slice(0, 2)}</span>
                  </div>
                  <div>
                    <span className="font-semibold block">{asset.symbol}</span>
                    <span className="text-xs text-muted-foreground font-trading">${asset.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}</span>
                  </div>
                </div>
                <span className={`flex items-center gap-1 text-sm font-medium px-2.5 py-1 rounded-lg transition-colors ${isPositive ? "text-success bg-success/10" : "text-destructive bg-destructive/10"}`}>
                  {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {Math.abs(asset.change).toFixed(2)}%
                </span>
              </motion.div>
            )
          })
        )}
      </div>
    </motion.div>
  )
}

// Wallet Card
function WalletCard({ portfolio }: { portfolio: any }) {
  const balance = portfolio?.virtual_balance || 0

  return (
    <motion.div 
      variants={itemVariants} 
      className="glass-premium p-6 relative overflow-hidden hover-lift hover-glow"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      {/* Background effects */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-radial from-primary/20 to-transparent rounded-full blur-2xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-radial from-accent/20 to-transparent rounded-full blur-2xl" />
      
      <div className="relative">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30">
            <Wallet className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Demo Wallet</p>
            <p className="font-semibold">Virtual USD</p>
          </div>
        </div>
        <div className="mb-6">
          <p className="text-3xl sm:text-4xl font-bold font-trading">
            ${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="text-sm text-muted-foreground mt-1">Available Purchasing Power</p>
        </div>
        <div className="flex gap-3">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              Add Funds
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
            <Button variant="outline" className="w-full border-border/60 hover:bg-secondary/50">
              Reset
            </Button>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

// Market Overview (Live Global Data)
function MarketOverview({ overview }: { overview: any }) {
  const metrics = [
    { label: "BTC Dominance", value: overview?.btcDominance ? `${overview.btcDominance.toFixed(1)}%` : "...", change: "Live" },
    { label: "Total Market Cap", value: overview?.totalMarketCap ? `$${(overview.totalMarketCap / 1e12).toFixed(2)}T` : "...", change: "Live" },
    { label: "24h Volume", value: overview?.volume24h ? `$${(overview.volume24h / 1e9).toFixed(1)}B` : "...", change: "Live" },
    { label: "Fear & Greed", value: overview?.fearAndGreed || "72", change: "Greed" },
  ]

  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="lg:col-span-2 glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Market Overview</h3>
        <span className="text-xs text-muted-foreground">Global</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {metrics.map((item, index) => (
          <motion.div 
            key={item.label} 
            className="p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 + index * 0.05, duration: 0.4 }}
            whileHover={{ y: -2 }}
          >
            <p className="text-xs text-muted-foreground mb-2">{item.label}</p>
            <p className="text-xl font-bold font-trading">{item.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{item.change}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// Loading Skeleton
function DashboardSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8 animate-pulse">
      <div className="h-10 bg-secondary/20 rounded-xl w-64 mb-8" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
        <div className="lg:col-span-2 h-[350px] bg-secondary/10 rounded-2xl border border-white/5" />
        <div className="h-[350px] bg-secondary/10 rounded-2xl border border-white/5" />
        <div className="h-[350px] bg-secondary/10 rounded-2xl border border-white/5" />
        <div className="h-[350px] bg-secondary/10 rounded-2xl border border-white/5" />
      </div>
    </div>
  )
}

// Main Dashboard Page
export default function DashboardPage() {
  const { userFullName } = useAuth()
  const { portfolio, positions, transactions, watchlist, marketOverview, isLoading, error } = useDashboardData()

  if (isLoading) {
    return <DashboardSkeleton />
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-center">
        <p className="text-destructive mb-4">Failed to load dashboard data</p>
        <p className="text-muted-foreground text-sm">{error}</p>
      </div>
    )
  }

  const firstName = userFullName?.split(' ')[0] || 'Trader'

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6 sm:space-y-8"
    >
      {/* Header */}
      <motion.div 
        variants={itemVariants}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Welcome back, {firstName}</h1>
          <p className="text-muted-foreground mt-1">{"Here's what's happening with your portfolio today."}</p>
        </div>
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
        <PortfolioSummary portfolio={portfolio} />
        <QuickStats portfolio={portfolio} positions={positions || []} />
      </div>

      {/* Secondary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <HoldingsTable positions={positions || []} />
        <div className="space-y-4 sm:space-y-6">
          <WalletCard portfolio={portfolio} />
          <TrendingAssets watchlist={watchlist || []} />
        </div>
      </div>

      {/* Trades & Market */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        <RecentTrades transactions={transactions || []} />
        <MarketOverview overview={marketOverview} />
      </div>
    </motion.div>
  )
}
