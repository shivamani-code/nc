"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle,
  Mail,
  Shield,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  UserPlus,
  X,
  Clock,
  DollarSign,
  Activity,
} from "lucide-react"

const users = [
  {
    id: 1,
    name: "Alexander Thompson",
    email: "alex.thompson@example.com",
    status: "verified",
    kycLevel: 3,
    totalVolume: "$2,450,320",
    balance: "$125,450",
    trades: 1245,
    joined: "Jan 15, 2024",
    lastActive: "2 min ago",
    country: "United States",
    riskScore: "Low",
  },
  {
    id: 2,
    name: "Sarah Chen",
    email: "sarah.chen@example.com",
    status: "pending",
    kycLevel: 1,
    totalVolume: "$0",
    balance: "$500",
    trades: 0,
    joined: "Mar 10, 2024",
    lastActive: "1 hour ago",
    country: "Singapore",
    riskScore: "Pending",
  },
  {
    id: 3,
    name: "Michael Johnson",
    email: "m.johnson@example.com",
    status: "verified",
    kycLevel: 2,
    totalVolume: "$892,100",
    balance: "$45,200",
    trades: 567,
    joined: "Feb 22, 2024",
    lastActive: "5 min ago",
    country: "United Kingdom",
    riskScore: "Low",
  },
  {
    id: 4,
    name: "Emma Wilson",
    email: "emma.w@example.com",
    status: "flagged",
    kycLevel: 3,
    totalVolume: "$5,892,100",
    balance: "$892,100",
    trades: 2341,
    joined: "Dec 5, 2023",
    lastActive: "30 min ago",
    country: "Germany",
    riskScore: "High",
  },
  {
    id: 5,
    name: "David Lee",
    email: "david.lee@example.com",
    status: "verified",
    kycLevel: 2,
    totalVolume: "$234,560",
    balance: "$12,340",
    trades: 234,
    joined: "Jan 28, 2024",
    lastActive: "1 day ago",
    country: "Canada",
    riskScore: "Medium",
  },
  {
    id: 6,
    name: "Lisa Anderson",
    email: "lisa.a@example.com",
    status: "suspended",
    kycLevel: 2,
    totalVolume: "$1,234,560",
    balance: "$0",
    trades: 890,
    joined: "Nov 12, 2023",
    lastActive: "7 days ago",
    country: "Australia",
    riskScore: "High",
  },
  {
    id: 7,
    name: "James Miller",
    email: "j.miller@example.com",
    status: "verified",
    kycLevel: 3,
    totalVolume: "$3,456,780",
    balance: "$234,560",
    trades: 1890,
    joined: "Oct 8, 2023",
    lastActive: "Just now",
    country: "Netherlands",
    riskScore: "Low",
  },
  {
    id: 8,
    name: "Anna Martinez",
    email: "anna.m@example.com",
    status: "pending",
    kycLevel: 1,
    totalVolume: "$0",
    balance: "$1,000",
    trades: 0,
    joined: "Mar 12, 2024",
    lastActive: "3 hours ago",
    country: "Spain",
    riskScore: "Pending",
  },
]

const statusColors: Record<string, string> = {
  verified: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  pending: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  flagged: "bg-red-500/10 text-red-500 border-red-500/20",
  suspended: "bg-slate-500/10 text-slate-400 border-slate-500/20",
}

const riskColors: Record<string, string> = {
  Low: "text-emerald-500",
  Medium: "text-amber-500",
  High: "text-red-500",
  Pending: "text-slate-400",
}

export default function UsersPage() {
  const [selectedUser, setSelectedUser] = useState<typeof users[0] | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || user.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">User Management</h1>
          <p className="text-muted-foreground">Manage and monitor platform users</p>
        </div>
        <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition-colors">
          <UserPlus className="w-4 h-4" />
          Add User
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: "124,521", subtext: "+2,341 this month" },
          { label: "Verified Users", value: "98,234", subtext: "78.9% of total" },
          { label: "Pending KYC", value: "12,456", subtext: "Awaiting review" },
          { label: "Flagged Accounts", value: "234", subtext: "Requires attention" },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-card border border-border"
          >
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-xs text-primary mt-1">{stat.subtext}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-4 rounded-lg bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground"
        >
          <option value="all">All Status</option>
          <option value="verified">Verified</option>
          <option value="pending">Pending</option>
          <option value="flagged">Flagged</option>
          <option value="suspended">Suspended</option>
        </select>
        <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground hover:bg-muted transition-colors">
          <Filter className="w-4 h-4" />
          More Filters
        </button>
        <button className="flex items-center gap-2 h-10 px-4 rounded-lg bg-card border border-border text-sm text-foreground hover:bg-muted transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Users Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl bg-card border border-border overflow-hidden"
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                User
              </th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                KYC Level
              </th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Volume
              </th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Balance
              </th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Risk
              </th>
              <th className="text-left p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Last Active
              </th>
              <th className="text-right p-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                className="border-b border-border hover:bg-muted/30 transition-colors cursor-pointer"
                onClick={() => setSelectedUser(user)}
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${statusColors[user.status]}`}
                  >
                    {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map((level) => (
                      <div
                        key={level}
                        className={`w-2 h-2 rounded-full ${
                          level <= user.kycLevel ? "bg-primary" : "bg-muted"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-foreground">Level {user.kycLevel}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-sm font-medium text-foreground">{user.totalVolume}</span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-foreground">{user.balance}</span>
                </td>
                <td className="p-4">
                  <span className={`text-sm font-medium ${riskColors[user.riskScore]}`}>
                    {user.riskScore}
                  </span>
                </td>
                <td className="p-4">
                  <span className="text-sm text-muted-foreground">{user.lastActive}</span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedUser(user)
                      }}
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                    >
                      <Eye className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                    >
                      <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Showing 1-8 of 124,521 users
          </p>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-muted transition-colors disabled:opacity-50" disabled>
              <ChevronLeft className="w-4 h-4 text-muted-foreground" />
            </button>
            {[1, 2, 3, "...", 15565].map((page, index) => (
              <button
                key={index}
                className={`min-w-[36px] h-9 px-3 rounded-lg text-sm font-medium transition-colors ${
                  page === 1
                    ? "bg-primary text-white"
                    : "hover:bg-muted text-muted-foreground"
                }`}
              >
                {page}
              </button>
            ))}
            <button className="p-2 rounded-lg hover:bg-muted transition-colors">
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* User Detail Modal */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedUser(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-2xl bg-card border border-border rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-border">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white font-bold text-xl">
                    {selectedUser.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{selectedUser.name}</h2>
                    <p className="text-sm text-muted-foreground">{selectedUser.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedUser(null)}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Status Row */}
                <div className="flex items-center gap-4">
                  <span
                    className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border ${statusColors[selectedUser.status]}`}
                  >
                    {selectedUser.status.charAt(0).toUpperCase() + selectedUser.status.slice(1)}
                  </span>
                  <span className={`text-sm font-medium ${riskColors[selectedUser.riskScore]}`}>
                    {selectedUser.riskScore} Risk
                  </span>
                  <span className="text-sm text-muted-foreground">
                    KYC Level {selectedUser.kycLevel}
                  </span>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { icon: DollarSign, label: "Total Volume", value: selectedUser.totalVolume },
                    { icon: DollarSign, label: "Balance", value: selectedUser.balance },
                    { icon: Activity, label: "Total Trades", value: selectedUser.trades.toLocaleString() },
                    { icon: Clock, label: "Member Since", value: selectedUser.joined },
                  ].map((stat) => (
                    <div key={stat.label} className="p-4 rounded-xl bg-muted/50">
                      <stat.icon className="w-4 h-4 text-muted-foreground mb-2" />
                      <p className="text-lg font-semibold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-muted/50">
                    <p className="text-xs text-muted-foreground mb-1">Country</p>
                    <p className="text-sm font-medium text-foreground">{selectedUser.country}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-muted/50">
                    <p className="text-xs text-muted-foreground mb-1">Last Active</p>
                    <p className="text-sm font-medium text-foreground">{selectedUser.lastActive}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <button className="flex-1 flex items-center justify-center gap-2 h-10 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
                    <Mail className="w-4 h-4" />
                    Send Email
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 h-10 rounded-lg bg-muted text-foreground text-sm font-medium hover:bg-muted/80 transition-colors">
                    <Shield className="w-4 h-4" />
                    Review KYC
                  </button>
                  {selectedUser.status !== "suspended" ? (
                    <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-red-500/10 text-red-500 text-sm font-medium hover:bg-red-500/20 transition-colors">
                      <Ban className="w-4 h-4" />
                      Suspend
                    </button>
                  ) : (
                    <button className="flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-emerald-500/10 text-emerald-500 text-sm font-medium hover:bg-emerald-500/20 transition-colors">
                      <CheckCircle className="w-4 h-4" />
                      Restore
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
