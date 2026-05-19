"use client"

import { motion } from "framer-motion"
import {
  Shield,
  Lock,
  Key,
  Eye,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Globe,
  Smartphone,
  Monitor,
  Settings,
  RefreshCw,
  Ban,
} from "lucide-react"

const securityEvents = [
  { id: 1, type: "login_success", user: "alex.t@example.com", ip: "192.168.1.1", location: "New York, US", device: "Chrome / Windows", time: "2 min ago" },
  { id: 2, type: "login_failed", user: "unknown@example.com", ip: "45.67.89.12", location: "Unknown", device: "Unknown", time: "5 min ago" },
  { id: 3, type: "2fa_enabled", user: "sarah.c@example.com", ip: "10.0.0.45", location: "Singapore", device: "Safari / macOS", time: "12 min ago" },
  { id: 4, type: "password_changed", user: "mike.j@example.com", ip: "172.16.0.89", location: "London, UK", device: "Firefox / Linux", time: "25 min ago" },
  { id: 5, type: "suspicious_activity", user: "emma.w@example.com", ip: "89.123.45.67", location: "Unknown VPN", device: "Multiple", time: "45 min ago" },
  { id: 6, type: "api_key_created", user: "david.l@example.com", ip: "192.168.2.100", location: "Toronto, CA", device: "Chrome / macOS", time: "1 hour ago" },
  { id: 7, type: "login_success", user: "lisa.a@example.com", ip: "10.20.30.40", location: "Sydney, AU", device: "Safari / iOS", time: "2 hours ago" },
]

const blockedIPs = [
  { ip: "45.67.89.12", reason: "Brute force attack", blocked: "2 hours ago", attempts: 156 },
  { ip: "89.123.45.67", reason: "Suspicious activity", blocked: "5 hours ago", attempts: 45 },
  { ip: "123.45.67.89", reason: "Known malicious IP", blocked: "1 day ago", attempts: 892 },
  { ip: "78.90.12.34", reason: "Rate limit exceeded", blocked: "2 days ago", attempts: 2341 },
]

const eventTypeConfig: Record<string, { icon: typeof Shield; color: string; bg: string }> = {
  login_success: { icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  login_failed: { icon: XCircle, color: "text-red-500", bg: "bg-red-500/10" },
  "2fa_enabled": { icon: Smartphone, color: "text-primary", bg: "bg-primary/10" },
  password_changed: { icon: Key, color: "text-amber-500", bg: "bg-amber-500/10" },
  suspicious_activity: { icon: AlertTriangle, color: "text-red-500", bg: "bg-red-500/10" },
  api_key_created: { icon: Lock, color: "text-blue-500", bg: "bg-blue-500/10" },
}

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Security</h1>
          <p className="text-muted-foreground">Monitor security events and manage access controls</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground hover:bg-muted transition-colors">
            <Settings className="w-4 h-4" />
            Settings
          </button>
          <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors">
            <Shield className="w-4 h-4" />
            Security Audit
          </button>
        </div>
      </div>

      {/* Security Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Failed Logins (24h)", value: "234", icon: XCircle, color: "text-red-500", bg: "bg-red-500/10" },
          { label: "2FA Enabled", value: "89.5%", icon: Smartphone, color: "text-emerald-500", bg: "bg-emerald-500/10" },
          { label: "Blocked IPs", value: "156", icon: Ban, color: "text-amber-500", bg: "bg-amber-500/10" },
          { label: "Active Sessions", value: "12,456", icon: Monitor, color: "text-primary", bg: "bg-primary/10" },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-5 rounded-xl bg-card border border-border"
          >
            <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-3 gap-6">
        {/* Security Events */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="col-span-2 rounded-xl bg-card border border-border overflow-hidden"
        >
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">Security Events</h3>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
              <RefreshCw className="w-3 h-3" />
              Live
            </button>
          </div>
          <div className="divide-y divide-border max-h-[500px] overflow-y-auto">
            {securityEvents.map((event) => {
              const config = eventTypeConfig[event.type]
              const Icon = config?.icon || Shield
              return (
                <div key={event.id} className="p-4 hover:bg-muted/30 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg ${config?.bg || "bg-muted"} flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${config?.color || "text-muted-foreground"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-medium text-foreground">
                          {event.type.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                        </p>
                        <span className="text-xs text-muted-foreground">{event.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{event.user}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Globe className="w-3 h-3" />
                          {event.ip}
                        </span>
                        <span>{event.location}</span>
                        <span className="flex items-center gap-1">
                          <Monitor className="w-3 h-3" />
                          {event.device}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Blocked IPs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <Ban className="w-4 h-4 text-muted-foreground" />
              <h3 className="text-sm font-semibold text-foreground">Blocked IPs</h3>
            </div>
            <span className="text-xs text-muted-foreground">156 total</span>
          </div>
          <div className="divide-y divide-border">
            {blockedIPs.map((ip) => (
              <div key={ip.ip} className="p-4 hover:bg-muted/30 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <code className="text-sm font-mono text-foreground">{ip.ip}</code>
                  <button className="text-xs text-primary hover:underline">Unblock</button>
                </div>
                <p className="text-xs text-muted-foreground mb-2">{ip.reason}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{ip.attempts} attempts</span>
                  <span>{ip.blocked}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-border">
            <button className="w-full h-9 rounded-lg bg-muted text-sm text-foreground font-medium hover:bg-muted/80 transition-colors">
              View All Blocked
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
