'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion'
import { 
  ArrowRight, Shield, Zap, BarChart3, Lock, 
  Wallet, TrendingUp, ChevronDown, Play, Check,
  Globe, Activity, Menu, X, ArrowUpRight,
  LineChart, Layers, Eye, RefreshCw, Sparkles,
  Bitcoin, DollarSign, Users, Clock, Star
} from 'lucide-react'
import { EASING, DURATION, STAGGER, getStaggerDelay } from '@/lib/animation-utils'

/* ============================================
   CINEMATIC EASING - AAA Premium Motion
   ============================================ */
const EASE = EASING.cinematic

/* ============================================
   WORD REVEAL COMPONENT
   ============================================ */
function WordReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(' ')
  
  return (
    <>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 1,
            delay: delay + i * 0.08,
            ease: EASE,
          }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </>
  )
}

/* ============================================
   CURSOR REACTIVE HOOK
   ============================================ */
function useCursorReactive(ref: React.RefObject<HTMLDivElement | null>, intensity = 1) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    if (!ref.current) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = ref.current?.getBoundingClientRect()
      if (!rect) return
      
      setMousePos({
        x: (e.clientX - rect.left - rect.width / 2) / (rect.width / 2),
        y: (e.clientY - rect.top - rect.height / 2) / (rect.height / 2),
      })
    }

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => {
      setIsHovering(false)
      setMousePos({ x: 0, y: 0 })
    }

    const el = ref.current
    el.addEventListener('mousemove', handleMouseMove, { passive: true })
    el.addEventListener('mouseenter', handleMouseEnter)
    el.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      el.removeEventListener('mousemove', handleMouseMove)
      el.removeEventListener('mouseenter', handleMouseEnter)
      el.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [ref, intensity])

  return { mousePos, isHovering }
}

/* ============================================
   CINEMATIC ATMOSPHERE - AAA Depth System
   ============================================ */
function CinematicAtmosphere() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      {/* DEPTH LAYER 1 — Dark cinematic foundation */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(180deg, #02040A 0%, #050814 35%, #070B14 100%)
          `,
        }}
      />

      {/* DEPTH LAYER 2 — Giant glow fields (breathing) - Enhanced cinematic */}
      <motion.div 
        className="absolute"
        style={{
          top: '-15%',
          left: '8%',
          width: '1400px',
          height: '1400px',
          background: 'radial-gradient(circle, rgba(139,92,246,0.24) 0%, transparent 65%)',
          filter: 'blur(300px)',
        }}
        animate={{
          x: [0, 60, -40, 20, 0],
          y: [0, -50, 30, -25, 0],
          scale: [1, 1.15, 0.94, 1.10, 1],
        }}
        transition={{ duration: 65, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div 
        className="absolute"
        style={{
          top: '20%',
          right: '-10%',
          width: '1200px',
          height: '1200px',
          background: 'radial-gradient(circle, rgba(59,130,246,0.18) 0%, transparent 65%)',
          filter: 'blur(320px)',
        }}
        animate={{
          x: [0, -50, 60, -30, 0],
          y: [0, 40, -25, 50, 0],
        }}
        transition={{ duration: 75, repeat: Infinity, ease: "easeInOut", delay: 15 }}
      />

      {/* DEPTH LAYER 3 — Holographic grid (subtle) */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(139,92,246,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139,92,246,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse 100% 80% at 50% 30%, black, transparent)',
        }}
      />

      {/* DEPTH LAYER 4 — Atmospheric fog */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 100% 100% at 50% 0%, rgba(168,85,247,0.06) 0%, transparent 60%),
            radial-gradient(ellipse 100% 100% at 50% 100%, rgba(59,130,246,0.04) 0%, transparent 60%)
          `,
        }}
      />

      {/* DEPTH LAYER 5 — Noise texture */}
      <div 
        className="absolute inset-0 opacity-[0.01]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  )
}

/* ============================================
   FLOATING PARTICLES - Atmospheric specs
   ============================================ */
function FloatingParticles() {
  const particles = useMemo(() => 
    Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 30,
      duration: 20 + Math.random() * 40,
      size: 1 + Math.random() * 3,
      opacity: 0.04 + Math.random() * 0.12,
    })), []
  )

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 2}px rgba(255,255,255,0.3)`,
          }}
          animate={{
            y: ['100vh', '-10vh'],
            x: [0, Math.random() * 60 - 30],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  )
}

/* ============================================
   PREMIUM NAVBAR - Glass morphism
   ============================================ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = ['Features', 'Trading', 'Security', 'Pricing']

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6"
      role="banner"
      style={{ paddingTop: scrolled ? '12px' : '20px', transition: 'padding 0.5s cubic-bezier(0.22, 1, 0.36, 1)' }}
    >
      <nav 
        className="mx-auto max-w-[1400px] h-[72px] px-5 sm:px-7 flex items-center justify-between rounded-2xl transition-all duration-500"
        role="navigation"
        aria-label="Main navigation"
        style={{
          background: scrolled ? 'rgba(8,12,20,0.85)' : 'rgba(8,12,20,0.5)',
          backdropFilter: 'blur(32px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(32px) saturate(1.4)',
          border: '1px solid rgba(255,255,255,0.06)',
          boxShadow: scrolled 
            ? '0 20px 80px rgba(0,0,0,0.5), 0 0 60px rgba(139,92,246,0.05)' 
            : '0 8px 40px rgba(0,0,0,0.2)',
        }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div 
            className="w-10 h-10 rounded-xl bg-white flex items-center justify-center"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <Zap className="w-5 h-5 text-[#030508]" strokeWidth={2.5} />
          </motion.div>
          <span className="text-[18px] font-semibold text-white tracking-tight">NexTrade</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative px-5 py-2.5 text-[14px] font-medium text-white/50 hover:text-white transition-all duration-300 group"
            >
              {item}
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-white/30 rounded-full transition-all duration-300 group-hover:w-4" />
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <Link 
            href="/login"
            className="px-5 py-2.5 text-[14px] font-medium text-white/50 hover:text-white transition-all duration-300"
          >
            Sign In
          </Link>
          <Link href="/signup">
            <motion.button 
              className="h-[46px] px-6 rounded-xl bg-white text-[#030508] font-semibold text-[14px] flex items-center gap-2"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              style={{ boxShadow: '0 8px 30px rgba(255,255,255,0.1)' }}
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <motion.button 
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2.5 rounded-xl text-white/70 hover:text-white hover:bg-white/5 transition-all"
          whileTap={{ scale: 0.95 }}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </motion.button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="lg:hidden mt-3 mx-auto max-w-[1400px] p-5 rounded-2xl"
            style={{
              background: 'rgba(8,12,20,0.95)',
              backdropFilter: 'blur(32px)',
              border: '1px solid rgba(255,255,255,0.06)',
              boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
            }}
          >
            {navLinks.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3.5 text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                >
                  {item}
                </Link>
              </motion.div>
            ))}
            <div className="h-px bg-white/5 my-4" />
            <Link href="/login" className="block px-4 py-3.5 text-white/60 hover:text-white hover:bg-white/5 rounded-xl">Sign In</Link>
            <Link href="/signup" className="block mt-3 py-4 text-center rounded-xl bg-white text-[#030508] font-semibold">
              Get Started
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

/* ============================================
   HERO SECTION - Final Cinematic Refinement
   ============================================ */
function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const dashboardRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const dashboardY = useTransform(scrollYProgress, [0, 1], [0, 100])
  const dashboardRotate = useTransform(scrollYProgress, [0, 1], [2, -5])
  
  // Atmospheric parallax for environmental depth
  const bgParallax = useTransform(scrollYProgress, [0, 1], [0, 60])
  const glowParallax = useTransform(scrollYProgress, [0, 1], [0, 90])
  
  const { mousePos, isHovering } = useCursorReactive(dashboardRef)

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[120vh] flex items-center justify-center pt-40 pb-32 overflow-hidden"
    >
      {/* LAYER 1: Deep atmospheric background */}
      <motion.div
        style={{ y: bgParallax }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/80 to-slate-950" />
        {/* Volumetric fog effect */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-slate-900/40" />
      </motion.div>

      {/* LAYER 2: Environmental glow - Top Left Purple Bloom */}
      <motion.div
        className="absolute -top-1/3 -left-1/4 w-[800px] h-[800px] rounded-full blur-3xl opacity-20 z-0"
        animate={{ 
          scale: [0.95, 1.05, 0.95],
          opacity: [0.15, 0.25, 0.15]
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        style={{
          y: glowParallax,
          background: 'radial-gradient(circle, rgba(139,92,246,0.6) 0%, transparent 70%)',
        }}
      />

      {/* LAYER 3: Environmental glow - Bottom Right Blue Diffusion */}
      <motion.div
        className="absolute -bottom-1/4 -right-1/3 w-[1000px] h-[1000px] rounded-full blur-3xl opacity-15 z-0"
        animate={{
          scale: [1, 0.95, 1],
          opacity: [0.12, 0.20, 0.12]
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        style={{
          y: glowParallax,
          background: 'radial-gradient(circle, rgba(56,189,248,0.4) 0%, transparent 60%)',
        }}
      />

      {/* LAYER 4: Cinematic fog layer */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/2 to-transparent" />
      </div>

      {/* LAYER 5: Cursor-responsive environmental glow */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full blur-3xl opacity-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)',
          x: mousePos.x ? mousePos.x - 200 : 0,
          y: mousePos.y ? mousePos.y - 200 : 0,
        }}
        animate={{ opacity: isHovering ? 0.15 : 0 }}
        transition={{ duration: 0.4 }}
      />
      
      <motion.div 
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative z-20 w-full max-w-[1400px] mx-auto px-6"
      >
        <div className="grid lg:grid-cols-2 gap-20 lg:gap-24 items-center">
          {/* LEFT: Editorial Typography Mass */}
          <div className="max-w-[640px] space-y-8">
            {/* Badge - Premium accent */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full w-fit"
              style={{ 
                background: 'rgba(255,255,255,0.03)', 
                border: '1px solid rgba(255,255,255,0.06)',
                boxShadow: '0 8px 30px rgba(0,0,0,0.2)',
              }}
            >
              <span className="flex h-2 w-2 relative">
                <span className="absolute h-2 w-2 rounded-full bg-emerald-400 animate-ping opacity-75" />
                <span className="relative rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-[13px] text-white/60 font-medium">100,000+ Active Traders</span>
            </motion.div>

            {/* Headline - Massive editorial typography */}
            <h1 className="text-[clamp(48px,8vw,110px)] font-bold leading-[0.90] tracking-[-0.04em] text-white">
              <WordReveal text="Master Crypto" delay={0.2} />
              <br />
              <motion.span
                initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 1,
                  delay: 0.6,
                  ease: EASE,
                }}
                className="bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent"
                style={{
                  filter: 'drop-shadow(0 0 80px rgba(168,85,247,0.36)) drop-shadow(0 0 40px rgba(168,85,247,0.18))',
                  textShadow: '0 0 80px rgba(168,85,247,0.36), 0 0 40px rgba(168,85,247,0.18)',
                }}
              >
                Trading
              </motion.span>
              <br />
              <WordReveal text="Without the Risk" delay={1} />
            </h1>

            {/* Subtitle - Premium intelligence */}
            <motion.p
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 1.6, ease: EASE }}
              className="text-[clamp(18px,2vw,24px)] leading-[1.8] text-white/50 max-w-[580px] font-light"
            >
              Practice with real market data, advanced analytics, and professional-grade tools on a fully simulated trading platform.
            </motion.p>

            {/* CTAs - Premium button system */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2, ease: EASE }}
              className="flex flex-col sm:flex-row items-start gap-5 pt-6"
            >
              <Link href="/signup">
                <motion.button 
                  className="h-[72px] px-10 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 text-white font-semibold text-[16px] flex items-center gap-3 relative overflow-hidden group"
                  whileHover={{ 
                    scale: 1.04, 
                    y: -6,
                    boxShadow: '0 0 100px rgba(139,92,246,0.50), 0 30px 80px rgba(139,92,246,0.25)',
                    transition: { duration: 0.3, ease: EASE }
                  }}
                  whileTap={{ 
                    scale: 0.96,
                    boxShadow: '0 0 60px rgba(139,92,246,0.30), 0 10px 40px rgba(139,92,246,0.12)',
                    transition: { duration: 0.15 }
                  }}
                  style={{ boxShadow: '0 0 80px rgba(139,92,246,0.34), 0 20px 60px rgba(139,92,246,0.16)' }}
                >
                  <span className="relative z-10">Start Trading Free</span>
                  <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
                  {/* Cinematic light sweep */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    animate={{ x: ['0%', '100%'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.button>
              </Link>
              <motion.button 
                className="h-[72px] px-8 rounded-2xl text-white/70 font-medium text-[16px] flex items-center gap-3 relative overflow-hidden"
                style={{ 
                  background: 'rgba(255,255,255,0.05)', 
                  border: '1.5px solid rgba(255,255,255,0.10)',
                  backdropFilter: 'blur(24px)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.15), inset 0 1px 1px rgba(255,255,255,0.06)',
                }}
                whileHover={{ 
                  scale: 1.03, 
                  y: -4,
                  background: 'rgba(255,255,255,0.10)',
                  boxShadow: '0 12px 48px rgba(0,0,0,0.20), inset 0 1px 1px rgba(255,255,255,0.10)',
                  transition: { duration: 0.3, ease: EASE }
                }}
                whileTap={{ 
                  scale: 0.97,
                  transition: { duration: 0.15 }
                }}
              >
                <Play className="w-4 h-4" />
                Watch Demo
              </motion.button>
            </motion.div>

            {/* Stats row - Luxury spacing */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 2.3 }}
              className="flex items-center gap-16 sm:gap-20 pt-16"
              style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
            >
              {[
                { value: '$2.4B+', label: 'Volume' },
                { value: '150+', label: 'Pairs' },
                { value: '99.9%', label: 'Uptime' },
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.4 + i * 0.1, duration: 0.6, ease: EASE }}
                >
                  <div className="text-[28px] font-bold text-white tracking-tight">{stat.value}</div>
                  <div className="text-[14px] text-white/30 mt-2">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT: Floating holographic dashboard ecosystem */}
          <motion.div
            ref={dashboardRef}
            initial={{ opacity: 0, x: 80, rotateY: -15 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: EASE }}
            style={{ y: dashboardY, rotateX: dashboardRotate, perspective: 1200 }}
            className="relative lg:ml-12"
          >
            {/* LAYER 5: Main dashboard card - Premium cinematic glass */}
            <motion.div 
              className="relative rounded-3xl overflow-hidden backdrop-blur-[46px]"
              style={{
                background: 'linear-gradient(145deg, rgba(12,16,28,0.62) 0%, rgba(8,12,20,0.55) 100%)',
                border: '1.5px solid rgba(255,255,255,0.09)',
                boxShadow: `
                  0 24px 70px rgba(0,0,0,0.28),
                  0 60px 180px rgba(0,0,0,0.42),
                  0 0 120px rgba(139,92,246,0.10) inset,
                  0 0 100px rgba(139,92,246,0.06),
                  inset 0 1px 1px rgba(255,255,255,0.06)
                `,
              }}
              whileHover={{ 
                boxShadow: `
                  0 24px 70px rgba(0,0,0,0.32),
                  0 60px 180px rgba(0,0,0,0.46),
                  0 0 140px rgba(139,92,246,0.15) inset,
                  0 0 120px rgba(139,92,246,0.10)
                `,
                transition: { duration: 0.4, ease: EASE }
              }}
              animate={{
                y: [-8, 18, -8],
                x: [-4, 8, -4],
                rotateX: [2, -1, 2],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Ambient fog edge around dashboard */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-transparent via-transparent to-slate-900/20 pointer-events-none" />
              {/* Cinematic rim lighting on top edge */}
              <motion.div 
                className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent opacity-60"
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
              
              {/* Dashboard header with environmental integration */}
              <div className="relative flex items-center justify-between px-7 py-6 border-b border-white/4">
                <div className="flex items-center gap-4">
                  <div className="flex gap-2.5">
                    {/* Window control buttons with microdetail polish */}
                    <motion.div 
                      className="w-3 h-3 rounded-full bg-red-400/70"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <motion.div 
                      className="w-3 h-3 rounded-full bg-yellow-400/70"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 3.2, repeat: Infinity, delay: 0.3 }}
                    />
                    <motion.div 
                      className="w-3 h-3 rounded-full bg-emerald-400/70"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2.8, repeat: Infinity, delay: 0.6 }}
                    />
                  </div>
                  <span className="text-[14px] text-white/40 font-medium">Trading Dashboard</span>
                </div>
                <div className="flex items-center gap-2.5">
                  {/* Live indicator with premium pulse */}
                  <motion.span 
                    className="flex h-2.5 w-2.5"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <motion.span 
                      className="absolute rounded-full h-2.5 w-2.5 bg-emerald-400"
                      animate={{ 
                        boxShadow: [
                          "0 0 8px rgba(16,185,129,0.6)",
                          "0 0 20px rgba(16,185,129,0.8)",
                          "0 0 8px rgba(16,185,129,0.6)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.span>
                  <span className="text-[12px] text-white/40 font-medium">Live</span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-7 space-y-6">
                {/* Portfolio card with cinematic glass and environmental glow */}
                <motion.div 
                  className="p-7 rounded-2xl relative overflow-hidden backdrop-blur-2xl"
                  style={{ 
                    background: 'linear-gradient(135deg, rgba(139,92,246,0.12) 0%, rgba(56,189,248,0.06) 100%)',
                    border: '1px solid rgba(139,92,246,0.15)',
                    boxShadow: '0 8px 32px rgba(139,92,246,0.08), inset 0 1px 1px rgba(255,255,255,0.04)',
                  }}
                  whileHover={{ 
                    scale: 1.02, 
                    background: 'linear-gradient(135deg, rgba(139,92,246,0.18) 0%, rgba(56,189,248,0.10) 100%)',
                    boxShadow: '0 12px 48px rgba(139,92,246,0.15), inset 0 1px 1px rgba(255,255,255,0.06)',
                    transition: { duration: 0.4, ease: EASE }
                  }}
                >
                  {/* Environmental holographic glow */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-violet-500/12 rounded-full blur-3xl" />
                  <div className="absolute inset-0 bg-gradient-to-br from-white/3 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                  <div className="relative">
                    <div className="text-[14px] text-white/50 mb-4 font-medium">Portfolio Value</div>
                    <div className="text-[44px] font-bold text-white tracking-tight">$124,847</div>
                    <div className="flex items-center gap-3 mt-4">
                      <motion.span 
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-400/15 text-emerald-400 text-[15px] font-semibold"
                        whileHover={{ 
                          scale: 1.08,
                          background: 'rgba(16,185,129,0.22)',
                          boxShadow: '0 0 20px rgba(16,185,129,0.15)',
                          transition: { duration: 0.3 }
                        }}
                      >
                        <TrendingUp className="w-4 h-4" />
                        +12.4%
                      </motion.span>
                      <span className="text-white/40 text-[14px]">this month</span>
                    </div>
                  </div>
                </motion.div>
                
                {/* Chart with cinematic glowing diffusion */}
                <motion.div 
                  className="h-[220px] rounded-2xl overflow-hidden relative backdrop-blur-sm"
                  style={{ 
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(139,92,246,0.08)',
                  }}
                  whileHover={{ 
                    background: 'rgba(255,255,255,0.035)',
                    boxShadow: '0 0 40px rgba(139,92,246,0.10)',
                    transition: { duration: 0.4 }
                  }}
                >
                  <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="rgba(139,92,246,0.35)" />
                        <stop offset="100%" stopColor="rgba(139,92,246,0)" />
                      </linearGradient>
                      <filter id="chartGlow">
                        <feGaussianBlur stdDeviation="3" />
                      </filter>
                      <filter id="chartSoftGlow">
                        <feGaussianBlur stdDeviation="4" />
                      </filter>
                    </defs>
                    {/* Soft glow layer */}
                    <motion.path 
                      d="M0,160 Q40,140 80,130 T160,100 T240,85 T320,60 T400,45" 
                      fill="none" 
                      stroke="rgba(139,92,246,0.25)" 
                      strokeWidth="8"
                      strokeLinecap="round"
                      filter="url(#chartSoftGlow)"
                      opacity="0.6"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.9, duration: 2, ease: EASE }}
                    />
                    {/* Gradient fill area */}
                    <motion.path 
                      d="M0,160 Q40,140 80,130 T160,100 T240,85 T320,60 T400,45 V200 H0 Z" 
                      fill="url(#chartGradient)"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.2, duration: 1 }}
                    />
                    {/* Main glowing line */}
                    <motion.path 
                      d="M0,160 Q40,140 80,130 T160,100 T240,85 T320,60 T400,45" 
                      fill="none" 
                      stroke="rgba(139,92,246,0.9)" 
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      filter="url(#chartGlow)"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 1, duration: 1.8, ease: EASE }}
                    />
                  </svg>
                </motion.div>
                
                {/* Assets cards - Independent floating */}
                <div className="grid grid-cols-2 gap-5">
                  {[
                    { icon: Bitcoin, name: 'Bitcoin', ticker: 'BTC', price: '$67,234', change: '+2.4%', delay: 1.3, floatDuration: 14, floatY: 16 },
                    { icon: DollarSign, name: 'Ethereum', ticker: 'ETH', price: '$3,456', change: '+1.8%', delay: 1.4, floatDuration: 18, floatY: 12 },
                  ].map((asset, i) => (
                    <motion.div 
                      key={i}
                      className="p-5 rounded-xl cursor-pointer"
                      style={{ 
                        background: 'rgba(255,255,255,0.02)', 
                        border: '1px solid rgba(255,255,255,0.05)' 
                      }}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: [0, -asset.floatY, asset.floatY * 0.4, 0] }}
                      whileHover={{ 
                        background: 'rgba(255,255,255,0.08)',
                        scale: 1.06,
                        boxShadow: '0 0 50px rgba(139,92,246,0.25)',
                      }}
                      transition={{
                        default: { duration: asset.floatDuration, repeat: Infinity, ease: "easeInOut" },
                        y: { delay: asset.delay, duration: 0.7, ease: EASE },
                      }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-white/8 flex items-center justify-center">
                          <asset.icon className="w-5 h-5 text-white/70" />
                        </div>
                        <div>
                          <div className="text-[15px] font-semibold text-white">{asset.ticker}</div>
                          <div className="text-[12px] text-white/40">{asset.name}</div>
                        </div>
                      </div>
                      <div className="text-[20px] font-bold text-white">{asset.price}</div>
                      <div className="text-[14px] font-semibold mt-2 text-emerald-400">
                        {asset.change}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
            
            {/* Floating profit card - Unique timing */}
            <motion.div
              initial={{ opacity: 0, y: 20, x: 20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.8, delay: 1.5, ease: EASE }}
              className="absolute -top-12 -right-12 hidden lg:block"
            >
              <motion.div
                className="p-6 rounded-2xl"
                style={{
                  background: 'rgba(10,14,22,0.95)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  boxShadow: '0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(16,185,129,0.08)',
                  backdropFilter: 'blur(20px)',
                }}
                animate={{ 
                  y: [0, -16, 4, -10, 0],
                  x: [0, 4, -3, 2, 0],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{
                  scale: 1.08,
                  boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 80px rgba(16,185,129,0.25)',
                }}
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-xl bg-emerald-400/15 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-7 h-7 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-[13px] text-white/50 mb-1 font-medium">Profit Today</div>
                    <div className="text-[22px] font-bold text-emerald-400">+$1,247.83</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            
            {/* Floating users card */}
            <motion.div
              initial={{ opacity: 0, y: 20, x: -20 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.8, delay: 1.7, ease: EASE }}
              className="absolute -bottom-8 -left-12 hidden lg:block"
            >
              <motion.div
                className="p-5 rounded-2xl"
                style={{
                  background: 'rgba(10,14,22,0.95)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  boxShadow: '0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(59,130,246,0.08)',
                  backdropFilter: 'blur(20px)',
                }}
                animate={{ 
                  y: [0, -14, 5, -8, 0],
                  x: [0, -3, 4, -1, 0],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                whileHover={{
                  scale: 1.08,
                  boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 80px rgba(59,130,246,0.25)',
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="w-9 h-9 rounded-full bg-gradient-to-br from-white/15 to-white/5 border-2 border-[#0A0E16] flex-shrink-0" />
                    ))}
                  </div>
                  <div className="text-[13px] text-white/50">
                    <span className="text-white font-semibold">2,847</span> online
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

/* ============================================
   FEATURES SECTION
   ============================================ */
function FeaturesSection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: "-200px" })

  const features = [
    {
      icon: BarChart3,
      title: "Advanced Charts",
      description: "Professional-grade charting tools with technical indicators and real-time updates.",
      span: "lg:col-span-2"
    },
    {
      icon: Shield,
      title: "Bank-Grade Security",
      description: "Your data is protected with military-grade encryption and institutional-level safeguards."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Execute orders in milliseconds with our optimized infrastructure."
    },
    {
      icon: Lock,
      title: "Risk Management",
      description: "Built-in tools to help you manage position sizing and protect your capital."
    },
    {
      icon: Globe,
      title: "Global Markets",
      description: "Trade 150+ cryptocurrency pairs with deep liquidity and tight spreads."
    },
    {
      icon: Activity,
      title: "Live Analytics",
      description: "Real-time market data, sentiment analysis, and portfolio performance metrics.",
      span: "lg:col-span-2"
    },
  ]

  return (
    <section className="relative py-24 sm:py-32 px-6">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
            className="text-[clamp(42px,6vw,72px)] font-bold text-white mb-6 tracking-[-0.02em]"
          >
            Everything You Need
            <br />
            <span className="text-white/40">to Trade Like a Pro</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="text-[20px] text-white/50 max-w-[620px] mx-auto leading-[1.7]"
          >
            Powerful tools designed for traders of all experience levels.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              className={`p-8 rounded-3xl cursor-pointer group ${feature.span || ''}`}
              style={{
                background: 'linear-gradient(145deg, rgba(15,20,30,0.6) 0%, rgba(10,14,22,0.8) 100%)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                boxShadow: '0 30px 80px rgba(0,0,0,0.4), 0 0 100px rgba(139,92,246,0.08)'
              }}
              transition={{ 
                default: { duration: 0.7, delay: i * 0.08, ease: EASE },
                y: { duration: 0.45, ease: EASE }
              }}
            >
              <motion.div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8"
                style={{ 
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                whileHover={{
                  scale: 1.12,
                  boxShadow: '0 0 40px rgba(139,92,246,0.4)',
                }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <feature.icon className="w-8 h-8 text-white/50 group-hover:text-white transition-colors duration-300" />
              </motion.div>
              
              <h3 className="text-[22px] font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-[16px] text-white/50 leading-[1.6]">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================
   PRICING SECTION
   ============================================ */
function PricingSection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.3 })

  // Editorial spacing rhythm - intentional asymmetry
  const sectionSpacing = 'py-32'

  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started',
      cta: 'Start Free',
      popular: false,
      features: [
        '$10,000 demo balance',
        'Basic charts & indicators',
        '5 watchlist slots',
        'Community support',
      ],
    },
    {
      name: 'Pro',
      price: '$19',
      period: '/month',
      description: 'For serious learners',
      cta: 'Start Pro Trial',
      popular: true,
      features: [
        '$100,000 demo balance',
        'Advanced charts & 50+ indicators',
        'Unlimited watchlists',
        'Priority support',
        'Portfolio analytics',
        'Trade journal & insights',
      ],
    },
    {
      name: 'Team',
      price: '$49',
      period: '/month',
      description: 'For groups & educators',
      cta: 'Contact Sales',
      popular: false,
      features: [
        'Everything in Pro',
        'Up to 10 team members',
        'Leaderboards & competitions',
        'Group analytics',
        'Admin dashboard',
        'API access',
      ],
    },
  ]

  return (
    <section className={`relative ${sectionSpacing} px-6 overflow-hidden`}>
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
            className="text-[clamp(42px,6vw,72px)] font-bold text-white mb-6"
          >
            Simple, transparent pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="text-[20px] text-white/50 max-w-[620px] mx-auto"
          >
            Start free and upgrade when you&apos;re ready to take your trading skills to the next level.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-[1200px] mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="px-4 py-1.5 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full text-white text-[12px] font-bold uppercase tracking-wider">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div
                className="p-8 h-full rounded-3xl backdrop-blur-3xl transition-all duration-300"
                style={{
                  background: plan.popular 
                    ? 'linear-gradient(145deg, rgba(139,92,246,0.1) 0%, rgba(88,28,135,0.05) 100%)'
                    : 'linear-gradient(145deg, rgba(15,20,30,0.6) 0%, rgba(10,14,22,0.8) 100%)',
                  border: plan.popular
                    ? '1.5px solid rgba(139,92,246,0.3)'
                    : '1px solid rgba(255,255,255,0.06)',
                  boxShadow: `0 20px 60px rgba(0,0,0,0.35), 0 0 100px rgba(139,92,246,0.08)`,
                }}
              >
                <h3 className="text-[28px] font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-[48px] font-bold text-white">{plan.price}</span>
                  {plan.period && <span className="text-white/50 ml-2">{plan.period}</span>}
                </div>
                <p className="text-white/50 mb-8">{plan.description}</p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-white/70">
                      <Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 px-6 rounded-full font-bold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-white text-black hover:bg-white/90'
                      : 'border border-white/20 text-white hover:border-white/40'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================
   TRADING TERMINAL SHOWCASE
   ============================================ */
function TradingTerminalSection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.3 })

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Chart */}
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
            whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
          >
            <div
              className="p-8 rounded-3xl backdrop-blur-3xl transition-all duration-300"
              style={{
                background: 'linear-gradient(145deg, rgba(15,20,30,0.6) 0%, rgba(10,14,22,0.8) 100%)',
                border: '1px solid rgba(255,255,255,0.06)',
                boxShadow: `0 20px 60px rgba(0,0,0,0.35), 0 0 100px rgba(16,185,129,0.08)`,
              }}
            >
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-white/50 text-[14px]">BTC/USDT</div>
                  <div className="text-white text-[20px] font-bold">$67,234.56</div>
                </div>
                <div className="text-emerald-400 text-[14px]">+2.34%</div>
              </div>
              <div className="text-white/40 text-[12px]">24h Vol: $1.2B</div>
            </div>

            {/* Simple candlestick pattern */}
            <div className="flex items-end justify-center gap-2 h-40 mb-8">
              {[1, 0.7, 0.9, 0.6, 0.8, 1.1, 0.95, 1.2, 0.85, 1.15, 0.9, 1.3].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center justify-end">
                  <div
                    className="w-full rounded-sm"
                    style={{
                      height: `${h * 120}px`,
                      background: i % 2 === 0 ? '#10B981' : '#EF4444',
                      opacity: 0.8,
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="py-3 px-6 rounded-full font-bold bg-emerald-400 text-black hover:bg-emerald-300 transition-all flex items-center justify-center gap-2">
                <ArrowUpRight className="w-5 h-5" />
                Buy / Long
              </button>
              <button className="py-3 px-6 rounded-full font-bold bg-red-500 text-white hover:bg-red-600 transition-all flex items-center justify-center gap-2">
                <ArrowUpRight className="w-5 h-5 transform rotate-180" />
                Sell / Short
              </button>
            </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h2 className="text-[clamp(36px,5vw,56px)] font-bold text-white mb-6 leading-[1.2]">
              Trade like a professional, <span className="text-white/40">learn like a student</span>
            </h2>
            <p className="text-[18px] text-white/50 mb-8 leading-[1.7]">
              Our trading terminal mirrors real exchange interfaces with identical functionality. Practice executing trades, setting stop losses, and managing positions without risking real capital.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                'Real-time order book and market depth visualization',
                'Multiple order types: market, limit, stop-loss, take-profit',
                'Position management with P&L tracking',
                '50+ technical indicators and drawing tools',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/70">
                  <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button className="px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-white/90 transition-all flex items-center gap-2">
              Try Trading Terminal <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ============================================
   TESTIMONIALS SECTION
   ============================================ */
function TestimonialsSection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.3 })

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Software Engineer',
      quote: 'NexTrade helped me understand market dynamics before I invested real money. The realistic simulation is incredible.',
      rating: 5,
    },
    {
      name: 'Michael Torres',
      role: 'Day Trader',
      quote: 'I lost $5,000 in my first month of real trading. I wish I had found this platform sooner. Now I practice here first.',
      rating: 5,
    },
    {
      name: 'Emily Watson',
      role: 'Finance Student',
      quote: 'The analytics and trade journal features helped me identify and fix my bad habits. Essential for any new trader.',
      rating: 5,
    },
  ]

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
            className="text-[clamp(42px,6vw,72px)] font-bold text-white mb-6"
          >
            Trusted by thousands of traders
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="text-[18px] text-white/50"
          >
            See what our community has to say
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div
                className="p-8 h-full rounded-3xl backdrop-blur-3xl transition-all duration-300"
                style={{
                  background: 'linear-gradient(145deg, rgba(15,20,30,0.6) 0%, rgba(10,14,22,0.8) 100%)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  boxShadow: `0 20px 60px rgba(0,0,0,0.35), 0 0 100px rgba(59,130,246,0.08)`,
                }}
              >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-white/70 mb-6 leading-[1.7]">&quot;{testimonial.quote}&quot;</p>
              <div>
                <p className="text-white font-bold">{testimonial.name}</p>
                <p className="text-white/50 text-[14px]">{testimonial.role}</p>
              </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================
   SECURITY SECTION
   ============================================ */
function SecuritySection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.3 })

  const securities = [
    {
      icon: Lock,
      title: 'End-to-End Encryption',
      description: 'All data encrypted in transit and at rest using AES-256',
    },
    {
      icon: Shield,
      title: 'SOC 2 Type II',
      description: 'Certified enterprise security compliance',
    },
    {
      icon: Eye,
      title: 'Privacy First',
      description: 'We never sell or share your personal data',
    },
    {
      icon: RefreshCw,
      title: 'Regular Audits',
      description: 'Third-party penetration testing quarterly',
    },
  ]

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: EASE }}
            className="text-[clamp(42px,6vw,72px)] font-bold text-white mb-6"
          >
            Security you can <span className="text-white/40">trust</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="text-[18px] text-white/50 max-w-[620px] mx-auto"
          >
            While we don&apos;t handle real funds, we maintain institutional-grade security practices to protect your data and give you peace of mind.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 max-w-[1000px] mx-auto">
          {securities.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <div
                className="p-8 rounded-3xl backdrop-blur-3xl transition-all duration-300"
                style={{
                  background: 'linear-gradient(145deg, rgba(15,20,30,0.6) 0%, rgba(10,14,22,0.8) 100%)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  boxShadow: `0 20px 60px rgba(0,0,0,0.35), 0 0 100px rgba(139,92,246,0.08)`,
                }}
              >
              <item.icon className="w-8 h-8 text-white/50 mb-4" />
              <h3 className="text-[20px] font-bold text-white mb-3">{item.title}</h3>
              <p className="text-white/50 leading-[1.6]">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================
   CTA SECTION
   ============================================ */
function CTASection() {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.5 })

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-[1000px] mx-auto">
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          whileHover={{ y: -8, transition: { duration: 0.4 } }}
        >
          <div
            className="p-16 text-center rounded-3xl backdrop-blur-3xl transition-all duration-300"
            style={{
              background: 'linear-gradient(145deg, rgba(15,20,30,0.6) 0%, rgba(10,14,22,0.8) 100%)',
              border: '1px solid rgba(255,255,255,0.06)',
              boxShadow: `0 20px 60px rgba(0,0,0,0.35), 0 0 100px rgba(139,92,246,0.08)`,
            }}
          >
          <h2 className="text-[clamp(36px,5vw,56px)] font-bold text-white mb-6 leading-[1.2]">
            Ready to start your trading journey?
          </h2>
          <p className="text-[18px] text-white/50 mb-12 max-w-[600px] mx-auto">
            Join thousands of traders building their skills risk-free. No credit card required.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3.5 bg-white text-black rounded-full font-bold hover:bg-white/90 transition-all flex items-center justify-center gap-2">
              Create Free Account <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-3.5 border border-white/20 text-white rounded-full font-bold hover:border-white/40 transition-all">
              Sign In
            </button>
          </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ============================================
   FOOTER
   ============================================ */
function Footer() {
  return (
    <footer className="relative py-16 px-6 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                <Zap className="w-6 h-6 text-black" />
              </div>
              <span className="text-white font-bold text-[20px]">NexTrade</span>
            </div>
            <p className="text-white/50 text-[14px] leading-[1.6]">
              The professional paper trading platform for aspiring crypto traders.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-white font-bold mb-4">Product</h3>
            <ul className="space-y-3">
              {['Features', 'Trading', 'Analytics', 'Pricing'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/50 hover:text-white transition-colors text-[14px]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-bold mb-4">Company</h3>
            <ul className="space-y-3">
              {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/50 hover:text-white transition-colors text-[14px]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-bold mb-4">Legal</h3>
            <ul className="space-y-3">
              {['Privacy', 'Terms', 'Security', 'Cookies'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-white/50 hover:text-white transition-colors text-[14px]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 text-center text-white/40 text-[14px]">
          <p>&copy; 2026 NexTrade. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

/* ============================================
   MAIN EXPORT
   ============================================ */
export default function Home() {
  return (
    <div className="relative w-full bg-[#030508]" style={{ overflow: 'hidden' }}>
      <CinematicAtmosphere />
      <FloatingParticles />
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <TradingTerminalSection />
      <TestimonialsSection />
      <SecuritySection />
      <CTASection />
      <Footer />
    </div>
  )
}
