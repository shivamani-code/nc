"use client"

import { motion } from "framer-motion"
import {
  Users,
  DollarSign,
  Activity,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle,
  Clock,
  Shield,
  Server,
  Database,
  Zap,
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const volumeData = [
  { time: "00:00", volume: 45000000 },
  { time: "04:00", volume: 52000000 },
  { time: "08:00", volume: 78000000 },
  { time: "12:00", volume: 95000000 },
  { time: "16:00", volume: 82000000 },
  { time: "20:00", volume: 67000000 },
  { time: "24:00", volume: 71000000 },
]

const userActivityData = [
  { day: "Mon", active: 12500, new: 850 },
  { day: "Tue", active: 14200, new: 920 },
  { day: "Wed", active: 13800, new: 780 },
  { day: "Thu", active: 15600, new: 1100 },
  { day: "Fri", active: 18200, new: 1350 },
  { day: "Sat", active: 16400, new: 980 },
  { day: "Sun", active: 14800, new: 720 },
]

const assetDistribution = [
  { name: "BTC", value: 45, color: "#F7931A" },
  { name: "ETH", value: 28, color: "#627EEA" },
  { name: "USDT", value: 15, color: "#26A17B" },
  { name: "Others", value: 12, color: "#64748b" },
]

const recentAlerts = [
  { id: 1, type: "warning", message: "High volume detected on BTC/USDT pair", time: "2 min ago" },
  { id: 2, type: "info", message: "New user verification pending review (23)", time: "5 min ago" },
  { id: 3, type: "error", message: "Failed withdrawal attempt flagged", time: "12 min ago" },
  { id: 4, type: "success", message: "System backup completed successfully", time: "1 hour ago" },
]

const recentUsers = [
  { id: 1, name: "Alex Thompson", email: "alex@example.com", status: "verified", volume: "$125,450", joined: "2 hours ago" },
  { id: 2, name: "Sarah Chen", email: "sarah@example.com", status: "pending", volume: "$0", joined: "4 hours ago" },
  { id: 3, name: "Mike Johnson", email: "mike@example.com", status: "verified", volume: "$45,200", joined: "6 hours ago" },
  { id: 4, name: "Emma Wilson", email: "emma@example.com", status: "flagged", volume: "$892,100", joined: "8 hours ago" },
  { id: 5, name: "David Lee", email: "david@example.com", status: "verified", volume: "$12,340", joined: "12 hours ago" },
]

const systemMetrics = [
  { label: "API Latency", value: "23ms", status: "good", icon: Zap },
  { label: "Database", value: "99.9%", status: "good", icon: Database },
  { label: "Servers", value: "12/12", status: "good", icon: Server },
  { label: "Security", value: "Active", status: "good", icon: Shield },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Overview</h1>
          <p className="text-muted-foreground">Monitor platform performance and user activity</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground">
            <option>Last 24 Hours</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
          </select>
          <button className="h-10 px-4 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors">
            Generate Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: "124,521", change: "+12.5%", trend: "up", icon: Users },
          { label: "24h Volume", value: "$892.4M", change: "+8.2%", trend: "up", icon: DollarSign },
          { label: "Active Trades", value: "45,231", change: "-2.1%", trend: "down", icon: Activity },
          { label: "Pending Alerts", value: "23", change: "+5", trend: "up", icon: AlertTriangle, alert: true },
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

      {/* System Health Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-4 rounded-xl bg-card border border-border"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">System Health</h3>
          <span className="text-xs text-emerald-500 font-medium">All Systems Operational</span>
        </div>
        <div className="grid grid-cols-4 gap-4 mt-4">
          {systemMetrics.map((metric) => (
            <div key={metric.label} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <metric.icon className="w-4 h-4 text-emerald-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{metric.label}</p>
                <p className="text-sm font-semibold text-foreground">{metric.value}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-3 gap-6">
        {/* Volume Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="col-span-2 p-5 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Trading Volume (24h)</h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Total:</span>
              <span className="text-sm font-semibold text-foreground">$892.4M</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeData}>
                <defs>
                  <linearGradient id="adminVolumeGradient" x1="0" y1="0" x2="0" y2="1">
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
                  fill="url(#adminVolumeGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Asset Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="p-5 rounded-xl bg-card border border-border"
        >
          <h3 className="text-sm font-semibold text-foreground mb-4">Asset Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={assetDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {assetDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {assetDistribution.map((asset) => (
              <div key={asset.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: asset.color }} />
                <span className="text-xs text-muted-foreground">{asset.name}</span>
                <span className="text-xs font-medium text-foreground ml-auto">{asset.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* User Activity Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="p-5 rounded-xl bg-card border border-border"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">User Activity (7 Days)</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-primary" />
              <span className="text-xs text-muted-foreground">Active Users</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-emerald-500" />
              <span className="text-xs text-muted-foreground">New Users</span>
            </div>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={userActivityData} barGap={8}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="active" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="new" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Bottom Row */}
      <div className="grid grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="p-5 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Recent Alerts</h3>
            <button className="text-xs text-primary hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    alert.type === "error"
                      ? "bg-red-500/10"
                      : alert.type === "warning"
                      ? "bg-amber-500/10"
                      : alert.type === "success"
                      ? "bg-emerald-500/10"
                      : "bg-blue-500/10"
                  }`}
                >
                  <AlertTriangle
                    className={`w-4 h-4 ${
                      alert.type === "error"
                        ? "text-red-500"
                        : alert.type === "warning"
                        ? "text-amber-500"
                        : alert.type === "success"
                        ? "text-emerald-500"
                        : "text-blue-500"
                    }`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{alert.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Users */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="p-5 rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Recent Users</h3>
            <button className="text-xs text-primary hover:underline">View All</button>
          </div>
          <div className="space-y-2">
            {recentUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        user.status === "verified"
                          ? "bg-emerald-500/10 text-emerald-500"
                          : user.status === "pending"
                          ? "bg-amber-500/10 text-amber-500"
                          : "bg-red-500/10 text-red-500"
                      }`}
                    >
                      {user.status}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-foreground">{user.volume}</p>
                  <p className="text-xs text-muted-foreground">{user.joined}</p>
                </div>
                <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                  <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
