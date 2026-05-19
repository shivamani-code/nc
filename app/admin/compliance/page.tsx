"use client"

import { motion } from "framer-motion"
import {
  AlertTriangle,
  Shield,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  Download,
  Filter,
  Search,
  MoreHorizontal,
  AlertCircle,
  Ban,
  UserCheck,
} from "lucide-react"

const complianceAlerts = [
  {
    id: 1,
    type: "high_volume",
    severity: "high",
    title: "Unusual Trading Volume Detected",
    description: "User emma.w@example.com exceeded daily volume threshold by 450%",
    user: "Emma Wilson",
    amount: "$5,892,100",
    time: "12 min ago",
    status: "pending",
  },
  {
    id: 2,
    type: "suspicious_pattern",
    severity: "medium",
    title: "Suspicious Trading Pattern",
    description: "Potential wash trading detected on BTC/USDT pair",
    user: "Multiple Users",
    amount: "$234,560",
    time: "45 min ago",
    status: "investigating",
  },
  {
    id: 3,
    type: "withdrawal",
    severity: "high",
    title: "Large Withdrawal Request",
    description: "Withdrawal request exceeds account verification level",
    user: "David Lee",
    amount: "$125,000",
    time: "1 hour ago",
    status: "pending",
  },
  {
    id: 4,
    type: "kyc_fraud",
    severity: "critical",
    title: "Potential KYC Fraud",
    description: "Document verification failed - possible fake ID detected",
    user: "John Smith",
    amount: "N/A",
    time: "2 hours ago",
    status: "escalated",
  },
  {
    id: 5,
    type: "geo_violation",
    severity: "medium",
    title: "Geographic Restriction Bypass",
    description: "VPN usage detected from restricted jurisdiction",
    user: "Anonymous User",
    amount: "$12,340",
    time: "3 hours ago",
    status: "resolved",
  },
]

const kycQueue = [
  { id: 1, name: "Sarah Chen", email: "sarah.c@example.com", level: "Level 2", submitted: "2 hours ago", documents: 3 },
  { id: 2, name: "Mike Johnson", email: "mike.j@example.com", level: "Level 3", submitted: "4 hours ago", documents: 5 },
  { id: 3, name: "Anna Martinez", email: "anna.m@example.com", level: "Level 2", submitted: "5 hours ago", documents: 3 },
  { id: 4, name: "Chris Brown", email: "chris.b@example.com", level: "Level 1", submitted: "6 hours ago", documents: 2 },
  { id: 5, name: "Lisa Wang", email: "lisa.w@example.com", level: "Level 3", submitted: "8 hours ago", documents: 5 },
]

const severityColors: Record<string, string> = {
  critical: "bg-red-500 text-white",
  high: "bg-red-500/10 text-red-500 border border-red-500/20",
  medium: "bg-amber-500/10 text-amber-500 border border-amber-500/20",
  low: "bg-blue-500/10 text-blue-500 border border-blue-500/20",
}

const statusColors: Record<string, string> = {
  pending: "bg-amber-500/10 text-amber-500",
  investigating: "bg-blue-500/10 text-blue-500",
  escalated: "bg-red-500/10 text-red-500",
  resolved: "bg-emerald-500/10 text-emerald-500",
}

export default function CompliancePage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Risk & Compliance</h1>
          <p className="text-muted-foreground">Monitor compliance alerts and KYC verification queue</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground hover:bg-muted transition-colors">
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors">
            <AlertTriangle className="w-4 h-4" />
            Review All Alerts
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Open Alerts", value: "23", icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10" },
          { label: "Pending KYC", value: "156", icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
          { label: "Resolved Today", value: "45", icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-500/10" },
          { label: "Escalated", value: "8", icon: Shield, color: "text-primary", bg: "bg-primary/10" },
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
        {/* Compliance Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="col-span-2 rounded-xl bg-card border border-border overflow-hidden"
        >
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="text-sm font-semibold text-foreground">Compliance Alerts</h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search alerts..."
                  className="w-48 h-8 pl-9 pr-3 rounded-lg bg-muted border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
              <button className="flex items-center gap-1 h-8 px-3 rounded-lg bg-muted text-xs text-foreground hover:bg-muted/80 transition-colors">
                <Filter className="w-3 h-3" />
                Filter
              </button>
            </div>
          </div>
          <div className="divide-y divide-border">
            {complianceAlerts.map((alert) => (
              <div
                key={alert.id}
                className="p-4 hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        alert.severity === "critical" || alert.severity === "high"
                          ? "bg-red-500/10"
                          : "bg-amber-500/10"
                      }`}
                    >
                      <AlertTriangle
                        className={`w-5 h-5 ${
                          alert.severity === "critical" || alert.severity === "high"
                            ? "text-red-500"
                            : "text-amber-500"
                        }`}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-medium text-foreground">{alert.title}</h4>
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-medium ${severityColors[alert.severity]}`}
                        >
                          {alert.severity}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs ${statusColors[alert.status]}`}>
                          {alert.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{alert.description}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>User: {alert.user}</span>
                        <span>Amount: {alert.amount}</span>
                        <span>{alert.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                      <Eye className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-muted transition-colors">
                      <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* KYC Queue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl bg-card border border-border"
        >
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="text-sm font-semibold text-foreground">KYC Verification Queue</h3>
            <span className="text-xs text-muted-foreground">156 pending</span>
          </div>
          <div className="divide-y divide-border">
            {kycQueue.map((item) => (
              <div key={item.id} className="p-4 hover:bg-muted/30 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.email}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-medium">
                      {item.level}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.documents} docs
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">{item.submitted}</span>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <button className="flex-1 flex items-center justify-center gap-1 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 text-xs font-medium hover:bg-emerald-500/20 transition-colors">
                    <CheckCircle className="w-3 h-3" />
                    Approve
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1 h-8 rounded-lg bg-red-500/10 text-red-500 text-xs font-medium hover:bg-red-500/20 transition-colors">
                    <XCircle className="w-3 h-3" />
                    Reject
                  </button>
                  <button className="h-8 px-3 rounded-lg bg-muted text-muted-foreground text-xs hover:bg-muted/80 transition-colors">
                    <Eye className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-border">
            <button className="w-full h-9 rounded-lg bg-muted text-sm text-foreground font-medium hover:bg-muted/80 transition-colors">
              View All Pending
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
