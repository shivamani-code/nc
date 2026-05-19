"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Wallet,
  Key,
  Globe,
  Monitor,
  Moon,
  Sun,
  Check,
  ChevronRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const settingsSections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "wallet", label: "Demo Wallet", icon: Wallet },
  { id: "preferences", label: "Preferences", icon: Globe },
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

// Profile Section
function ProfileSection() {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-6">Profile Information</h3>
      
      <div className="flex items-center gap-6 mb-8">
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
          <User className="w-10 h-10 text-primary" />
        </div>
        <div>
          <Button variant="outline" size="sm" className="border-border">
            Change Avatar
          </Button>
          <p className="text-sm text-muted-foreground mt-2">JPG, PNG or GIF. Max 2MB</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" defaultValue="John Doe" className="bg-secondary border-border" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" defaultValue="johndoe" className="bg-secondary border-border" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" defaultValue="john@example.com" className="bg-secondary border-border" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="timezone">Timezone</Label>
          <Input id="timezone" defaultValue="UTC-5 (Eastern)" className="bg-secondary border-border" />
        </div>
      </div>

      <Button className="mt-6 bg-primary hover:bg-primary/90 text-primary-foreground">
        Save Changes
      </Button>
    </motion.div>
  )
}

// Notifications Section
function NotificationsSection() {
  const [notifications, setNotifications] = useState({
    priceAlerts: true,
    tradeExecuted: true,
    dailySummary: false,
    weeklyReport: true,
    marketNews: false,
    promotions: false,
  })

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const notificationOptions = [
    { key: "priceAlerts", label: "Price Alerts", description: "Get notified when assets hit your target prices" },
    { key: "tradeExecuted", label: "Trade Executed", description: "Confirmation when your trades are completed" },
    { key: "dailySummary", label: "Daily Summary", description: "Receive a daily portfolio summary email" },
    { key: "weeklyReport", label: "Weekly Report", description: "Detailed weekly performance report" },
    { key: "marketNews", label: "Market News", description: "Important crypto market updates" },
    { key: "promotions", label: "Promotions", description: "Platform updates and special offers" },
  ] as const

  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-6">Notification Preferences</h3>
      
      <div className="space-y-4">
        {notificationOptions.map((option) => (
          <div key={option.key} className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
            <div>
              <p className="font-medium">{option.label}</p>
              <p className="text-sm text-muted-foreground">{option.description}</p>
            </div>
            <button
              onClick={() => toggleNotification(option.key)}
              className={`w-12 h-6 rounded-full transition-colors ${notifications[option.key] ? "bg-primary" : "bg-border"}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifications[option.key] ? "translate-x-6" : "translate-x-0.5"}`} />
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

// Security Section
function SecuritySection() {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-6">Security Settings</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Key className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Password</p>
              <p className="text-sm text-muted-foreground">Last changed 30 days ago</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="border-border">
            Change
          </Button>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-success">Enabled</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="border-border">
            Manage
          </Button>
        </div>

        <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Monitor className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Active Sessions</p>
              <p className="text-sm text-muted-foreground">2 devices logged in</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="border-border">
            View All
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

// Appearance Section
function AppearanceSection() {
  const [theme, setTheme] = useState("dark")

  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-6">Appearance</h3>
      
      <div className="space-y-6">
        <div>
          <p className="text-sm text-muted-foreground mb-4">Theme</p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { id: "light", label: "Light", icon: Sun },
              { id: "dark", label: "Dark", icon: Moon },
              { id: "system", label: "System", icon: Monitor },
            ].map((option) => (
              <button
                key={option.id}
                onClick={() => setTheme(option.id)}
                className={`p-4 rounded-xl border transition-all ${
                  theme === option.id 
                    ? "border-primary bg-primary/10 glow-sm-purple" 
                    : "border-border bg-secondary/50 hover:border-primary/50"
                }`}
              >
                <option.icon className={`w-6 h-6 mx-auto mb-2 ${theme === option.id ? "text-primary" : "text-muted-foreground"}`} />
                <p className="text-sm font-medium">{option.label}</p>
                {theme === option.id && (
                  <Check className="w-4 h-4 text-primary mx-auto mt-2" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-secondary/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Compact Mode</p>
              <p className="text-sm text-muted-foreground">Reduce spacing for more data density</p>
            </div>
            <button className="w-12 h-6 rounded-full bg-border">
              <div className="w-5 h-5 rounded-full bg-white translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// Demo Wallet Section
function DemoWalletSection() {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-6">Demo Wallet</h3>
      
      <div className="p-6 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center glow-sm-purple">
            <Wallet className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Available Balance</p>
            <p className="text-2xl font-bold font-trading">$24,532.67</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Your demo wallet balance is for practice trading only. 
          Reset anytime to start fresh with $100,000.
        </p>
      </div>

      <div className="flex gap-4">
        <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
          Reset to $100,000
        </Button>
        <Button variant="outline" className="flex-1 border-border">
          Add Custom Amount
        </Button>
      </div>
    </motion.div>
  )
}

// Main Settings Page
export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile")

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-4 h-fit">
          <nav className="space-y-1">
            {settingsSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeSection === section.id 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-secondary"
                }`}
              >
                <section.icon className="w-5 h-5" />
                <span className="font-medium">{section.label}</span>
                {activeSection === section.id && <ChevronRight className="w-4 h-4 ml-auto" />}
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-6">
          {activeSection === "profile" && <ProfileSection />}
          {activeSection === "notifications" && <NotificationsSection />}
          {activeSection === "security" && <SecuritySection />}
          {activeSection === "appearance" && <AppearanceSection />}
          {activeSection === "wallet" && <DemoWalletSection />}
          {activeSection === "preferences" && (
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={itemVariants} className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-6">Trading Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
                  <div>
                    <p className="font-medium">Default Order Type</p>
                    <p className="text-sm text-muted-foreground">Set your preferred order type for trading</p>
                  </div>
                  <select className="bg-secondary border border-border rounded-lg px-3 py-2 text-sm">
                    <option>Limit</option>
                    <option>Market</option>
                  </select>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
                  <div>
                    <p className="font-medium">Confirm Before Trading</p>
                    <p className="text-sm text-muted-foreground">Show confirmation dialog before executing trades</p>
                  </div>
                  <button className="w-12 h-6 rounded-full bg-primary">
                    <div className="w-5 h-5 rounded-full bg-white translate-x-6" />
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
                  <div>
                    <p className="font-medium">Sound Effects</p>
                    <p className="text-sm text-muted-foreground">Play sounds for trade executions and alerts</p>
                  </div>
                  <button className="w-12 h-6 rounded-full bg-border">
                    <div className="w-5 h-5 rounded-full bg-white translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
