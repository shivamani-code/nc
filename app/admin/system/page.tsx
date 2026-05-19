"use client"

import { motion } from "framer-motion"
import {
  Server,
  Database,
  Cpu,
  HardDrive,
  Activity,
  CheckCircle,
  AlertCircle,
  Clock,
  RefreshCw,
  Zap,
  Globe,
  Shield,
} from "lucide-react"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const performanceData = [
  { time: "00:00", cpu: 45, memory: 62, latency: 23 },
  { time: "04:00", cpu: 38, memory: 58, latency: 21 },
  { time: "08:00", cpu: 72, memory: 75, latency: 35 },
  { time: "12:00", cpu: 85, memory: 82, latency: 42 },
  { time: "16:00", cpu: 78, memory: 79, latency: 38 },
  { time: "20:00", cpu: 52, memory: 65, latency: 25 },
]

const servers = [
  { name: "API Server 1", region: "US East", status: "healthy", cpu: 45, memory: 62, uptime: "99.99%", latency: "23ms" },
  { name: "API Server 2", region: "US West", status: "healthy", cpu: 38, memory: 55, uptime: "99.98%", latency: "28ms" },
  { name: "API Server 3", region: "EU West", status: "healthy", cpu: 52, memory: 68, uptime: "99.97%", latency: "45ms" },
  { name: "API Server 4", region: "Asia Pacific", status: "warning", cpu: 78, memory: 82, uptime: "99.95%", latency: "67ms" },
  { name: "WebSocket Server 1", region: "US East", status: "healthy", cpu: 32, memory: 48, uptime: "99.99%", latency: "12ms" },
  { name: "WebSocket Server 2", region: "EU West", status: "healthy", cpu: 41, memory: 52, uptime: "99.98%", latency: "35ms" },
]

const databases = [
  { name: "Primary DB", type: "PostgreSQL", status: "healthy", connections: "1,234 / 2,000", storage: "456 GB / 1 TB", replication: "0ms lag" },
  { name: "Read Replica 1", type: "PostgreSQL", status: "healthy", connections: "892 / 2,000", storage: "456 GB / 1 TB", replication: "2ms lag" },
  { name: "Read Replica 2", type: "PostgreSQL", status: "healthy", connections: "756 / 2,000", storage: "456 GB / 1 TB", replication: "3ms lag" },
  { name: "Redis Cache", type: "Redis", status: "healthy", connections: "5,678 / 10,000", storage: "12 GB / 32 GB", replication: "N/A" },
  { name: "Time Series DB", type: "TimescaleDB", status: "warning", connections: "234 / 500", storage: "892 GB / 1 TB", replication: "5ms lag" },
]

const statusColors: Record<string, string> = {
  healthy: "bg-emerald-500",
  warning: "bg-amber-500",
  critical: "bg-red-500",
}

export default function SystemHealthPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">System Health</h1>
          <p className="text-muted-foreground">Monitor infrastructure and performance metrics</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-emerald-500">All Systems Operational</span>
          </div>
          <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground hover:bg-muted transition-colors">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Avg Latency", value: "23ms", icon: Zap, status: "good" },
          { label: "CPU Usage", value: "52%", icon: Cpu, status: "good" },
          { label: "Memory Usage", value: "65%", icon: HardDrive, status: "good" },
          { label: "Active Connections", value: "12,456", icon: Globe, status: "good" },
        ].map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-xl bg-card border border-border"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <metric.icon className="w-5 h-5 text-emerald-500" />
              </div>
              <CheckCircle className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-2xl font-bold text-foreground">{metric.value}</p>
            <p className="text-sm text-muted-foreground">{metric.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Performance Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="p-5 rounded-xl bg-card border border-border"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">Performance Metrics (24h)</h3>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-primary" />
              <span className="text-xs text-muted-foreground">CPU</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-emerald-500" />
              <span className="text-xs text-muted-foreground">Memory</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-amber-500" />
              <span className="text-xs text-muted-foreground">Latency</span>
            </div>
          </div>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="memoryGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
              />
              <Area type="monotone" dataKey="cpu" stroke="#6366f1" strokeWidth={2} fill="url(#cpuGradient)" />
              <Area type="monotone" dataKey="memory" stroke="#10b981" strokeWidth={2} fill="url(#memoryGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Servers and Databases */}
      <div className="grid grid-cols-2 gap-6">
        {/* Servers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl bg-card border border-border overflow-hidden"
        >
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">Servers</h3>
            </div>
            <span className="text-xs text-emerald-500">6/6 healthy</span>
          </div>
          <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
            {servers.map((server) => (
              <div key={server.name} className="p-4 hover:bg-muted/30 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${statusColors[server.status]}`} />
                    <span className="text-sm font-medium text-foreground">{server.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{server.region}</span>
                </div>
                <div className="grid grid-cols-4 gap-2 mt-2">
                  <div>
                    <p className="text-xs text-muted-foreground">CPU</p>
                    <p className="text-sm font-medium text-foreground">{server.cpu}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Memory</p>
                    <p className="text-sm font-medium text-foreground">{server.memory}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Uptime</p>
                    <p className="text-sm font-medium text-foreground">{server.uptime}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Latency</p>
                    <p className="text-sm font-medium text-foreground">{server.latency}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Databases */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-xl bg-card border border-border overflow-hidden"
        >
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">Databases</h3>
            </div>
            <span className="text-xs text-amber-500">4/5 healthy</span>
          </div>
          <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
            {databases.map((db) => (
              <div key={db.name} className="p-4 hover:bg-muted/30 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${statusColors[db.status]}`} />
                    <span className="text-sm font-medium text-foreground">{db.name}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-muted text-xs text-muted-foreground">{db.type}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Connections</p>
                    <p className="text-sm font-medium text-foreground">{db.connections}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Storage</p>
                    <p className="text-sm font-medium text-foreground">{db.storage}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Replication</p>
                    <p className="text-sm font-medium text-foreground">{db.replication}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
