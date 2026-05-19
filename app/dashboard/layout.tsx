"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard,
  LineChart,
  Wallet,
  BarChart3,
  Settings,
  Bell,
  Menu,
  X,
  Zap,
  LogOut,
  User,
  ChevronDown,
  Search,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import { DashboardDataProvider } from "@/hooks/use-dashboard-data"

const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/trade", label: "Trade", icon: LineChart },
  { href: "/dashboard/portfolio", label: "Portfolio", icon: Wallet },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

// Sidebar Component - Minimal
function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname()
  const { userFullName, userEmail, signOut } = useAuth()

  // Derive display initials for avatar fallback
  const initials = userFullName
    ? userFullName.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "NT"

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 w-[240px] bg-[#070A0F] border-r border-white/5 z-50 flex flex-col transform transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="h-[64px] px-5 flex items-center justify-between border-b border-white/5">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#030508]" strokeWidth={2.5} />
            </div>
            <span className="text-[15px] font-semibold text-white">NexTrade</span>
          </Link>
          <button onClick={onClose} className="lg:hidden p-1.5 text-white/50 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-0.5">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg transition-all ${
                  isActive
                    ? "bg-white/5 text-white"
                    : "text-white/45 hover:text-white/70 hover:bg-white/[0.02]"
                }`}
              >
                <link.icon className="w-[18px] h-[18px]" />
                <span className="text-[14px] font-medium">{link.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-white/5">
          <div className="flex items-center gap-3 px-3 py-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
              <span className="text-[11px] font-semibold text-white/60">{initials}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-white truncate">
                {userFullName ?? "Trader"}
              </p>
              <p className="text-[11px] text-white/35 truncate">
                {userEmail ?? ""}
              </p>
            </div>
            <button
              onClick={handleSignOut}
              className="p-1.5 text-white/30 hover:text-white/60 transition-colors"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

// Top Nav - Minimal
function TopNav({ onMenuClick }: { onMenuClick: () => void }) {
  const [showNotifications, setShowNotifications] = useState(false)
  const { userFullName, userEmail } = useAuth()

  const notifications = [
    { title: "BTC hit target price", time: "2 min ago", read: false },
    { title: "ETH position closed", time: "1 hour ago", read: true },
  ]

  return (
    <header className="h-[64px] border-b border-white/5 bg-[#070A0F]/80 backdrop-blur-xl sticky top-0 z-30">
      <div className="h-full px-4 sm:px-5 flex items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button onClick={onMenuClick} className="lg:hidden p-2 text-white/50 hover:text-white">
            <Menu className="w-5 h-5" />
          </button>

          {/* Search */}
          <div className="hidden sm:flex items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                placeholder="Search..."
                className="w-[200px] h-[38px] pl-9 pr-3 bg-white/[0.03] border border-white/5 rounded-lg text-[13px] text-white placeholder:text-white/30 focus:outline-none focus:border-white/10 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {/* Market Status */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.02] text-[12px]">
            <span className="flex h-1.5 w-1.5">
              <span className="relative rounded-full h-1.5 w-1.5 bg-emerald-400" />
            </span>
            <span className="text-white/40">Markets Open</span>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-white/40 hover:text-white/70 transition-colors"
            >
              <Bell className="w-[18px] h-[18px]" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-400 rounded-full" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowNotifications(false)}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 top-full mt-2 w-72 bg-[#0A0E16] border border-white/5 rounded-xl p-1.5 shadow-2xl z-50"
                  >
                    <div className="px-3 py-2 border-b border-white/5">
                      <h4 className="text-[13px] font-medium text-white">Notifications</h4>
                    </div>
                    <div className="py-1">
                      {notifications.map((notif, i) => (
                        <div
                          key={i}
                          className={`px-3 py-2.5 rounded-lg hover:bg-white/[0.02] cursor-pointer ${!notif.read ? 'bg-white/[0.02]' : ''}`}
                        >
                          <p className="text-[13px] text-white/70">{notif.title}</p>
                          <p className="text-[11px] text-white/30 mt-0.5">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          {/* Profile */}
          <button className="hidden sm:flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/[0.02] transition-colors">
            <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-white/40" />
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-white/30" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSidebarOpen(false)
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <div className="min-h-screen bg-[#030508] flex">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNav onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-5 lg:p-6 overflow-auto">
          <DashboardDataProvider>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          </DashboardDataProvider>
        </main>
      </div>
    </div>
  )
}
