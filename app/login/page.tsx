"use client"

import { Suspense } from "react"

import { motion } from "framer-motion"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Zap, Eye, EyeOff, ArrowRight, Mail, Lock, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/hooks/use-auth"
import { useSearchParams } from "next/navigation"

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex bg-[#030508]" />}>
      <LoginContent />
    </Suspense>
  )
}

function LoginContent() {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)

  const { signIn, loginWithOAuth } = useAuth()
  const searchParams = useSearchParams()

  // Show error from OAuth callback redirect
  useEffect(() => {
    const urlError = searchParams.get("error")
    if (urlError) setError(urlError)
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    const result = await signIn(email, password)

    if (result.error) {
      setError(
        result.error === "Invalid login credentials"
          ? "Incorrect email or password. Please try again."
          : result.error
      )
      setIsLoading(false)
    }
    // On success, useAuth redirects to /dashboard automatically
  }

  const handleOAuth = async (provider: "google" | "github") => {
    setError(null)
    const result = await loginWithOAuth(provider)
    if (result.error) setError(result.error)
  }

  return (
    <div className="min-h-screen flex bg-[#030508]">
      {/* Left - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-[380px]"
        >
          {/* Logo */}
          <Link href="/" className="inline-flex items-center gap-2.5 mb-12">
            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#030508]" strokeWidth={2.5} />
            </div>
            <span className="text-[17px] font-semibold text-white">NexTrade</span>
          </Link>

          {/* Header */}
          <h1 className="text-[28px] font-bold text-white mb-2">Welcome back</h1>
          <p className="text-[15px] text-white/40 mb-10">
            Enter your credentials to continue
          </p>

          {/* Error Alert */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2.5 p-3.5 mb-6 rounded-xl bg-red-500/10 border border-red-500/20"
            >
              <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
              <p className="text-[13px] text-red-400">{error}</p>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[13px] font-medium text-white/60">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12 bg-white/[0.03] border-white/5 rounded-xl text-white placeholder:text-white/25 focus:border-white/10 focus:ring-0"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-[13px] font-medium text-white/60">Password</Label>
                <Link href="/forgot-password" className="text-[13px] text-white/40 hover:text-white/60 transition-colors">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 h-12 bg-white/[0.03] border-white/5 rounded-xl text-white placeholder:text-white/25 focus:border-white/10 focus:ring-0"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/50 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-white hover:bg-white/90 text-[#030508] rounded-xl text-[14px] font-semibold"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-[#030508]/20 border-t-[#030508] rounded-full animate-spin" />
              ) : (
                <span className="flex items-center gap-2">
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 bg-[#030508] text-[13px] text-white/30">or</span>
            </div>
          </div>

          {/* Social */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: "Google", provider: "google" as const, icon: (
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              )},
              { name: "GitHub", provider: "github" as const, icon: (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              )},
            ].map((p) => (
              <Button
                key={p.name}
                variant="outline"
                type="button"
                onClick={() => handleOAuth(p.provider)}
                className="h-11 border-white/5 bg-white/[0.02] hover:bg-white/[0.04] text-white/60 rounded-xl text-[13px]"
              >
                {p.icon}
                <span className="ml-2">{p.name}</span>
              </Button>
            ))}
          </div>

          {/* Sign Up */}
          <p className="mt-10 text-center text-[14px] text-white/35">
            {"Don't have an account? "}
            <Link href="/signup" className="text-white/60 hover:text-white transition-colors">
              Sign up
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Right - Minimal visual */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-[#050709]">
        {/* Subtle glow */}
        <div
          className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full blur-[150px] opacity-40"
          style={{ background: 'rgba(139, 92, 246, 0.15)' }}
        />

        <div className="relative z-10 flex flex-col items-center justify-center w-full p-12">
          {/* Stats card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[320px] p-6 rounded-2xl bg-white/[0.02] border border-white/5"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-400/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22,7 13.5,15.5 8.5,10.5 2,17" />
                  <polyline points="16,7 22,7 22,13" />
                </svg>
              </div>
              <div>
                <p className="text-[12px] text-white/35">Portfolio Growth</p>
                <p className="text-[20px] font-semibold text-emerald-400">+24.5%</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { label: "Total Balance", value: "$124,532" },
                { label: "Today's P&L", value: "+$2,847" },
                { label: "Open Positions", value: "12" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between py-3 px-4 rounded-xl bg-white/[0.02]"
                >
                  <span className="text-[13px] text-white/35">{item.label}</span>
                  <span className="text-[14px] font-medium text-white/70">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 text-[13px] text-white/25 text-center"
          >
            Join 50,000+ traders on NexTrade
          </motion.p>
        </div>
      </div>
    </div>
  )
}
