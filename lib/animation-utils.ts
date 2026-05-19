/**
 * Centralized Animation Utilities and Motion Constants
 * Used across all sections for consistency and DRY principle
 */

// Easing functions - Cinematic motion (for framer-motion, use arrays for motion timing)
export const EASING = {
  cinematic: [0.22, 1, 0.36, 1],
  smooth: [0.4, 0, 0.2, 1],
  sharp: [0.4, 0, 0.6, 1],
  bounce: [0.68, -0.55, 0.265, 1.55],
} as const

// CSS easing strings (for style transitions)
export const EASING_CSS = {
  cinematic: 'cubic-bezier(0.22, 1, 0.36, 1)',
  smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
  sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
  bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
} as const

// Transition durations
export const DURATION = {
  fast: 0.3,
  normal: 0.5,
  slow: 0.8,
  slower: 1.2,
} as const

// Stagger delays for sequential animations
export const STAGGER = {
  xs: 0.08,
  sm: 0.1,
  md: 0.15,
  lg: 0.2,
} as const

// Common animation variants
export const ANIMATIONS = {
  // Fade animations
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },

  // Slide animations
  slideInUp: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 40 },
  },

  slideInDown: {
    initial: { opacity: 0, y: -40 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -40 },
  },

  slideInLeft: {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -60 },
  },

  slideInRight: {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 60 },
  },

  // Scale animations
  scaleIn: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },

  // Glow pulse
  glowPulse: {
    animate: {
      boxShadow: [
        '0 0 8px rgba(139,92,246,0.6)',
        '0 0 20px rgba(139,92,246,0.8)',
        '0 0 8px rgba(139,92,246,0.6)',
      ],
    },
  },

  // Hover lift
  hoverLift: {
    whileHover: { y: -8, transition: { duration: 0.3, ease: EASING.cinematic } },
  },

  // Hover scale
  hoverScale: {
    whileHover: { scale: 1.02, transition: { duration: 0.3, ease: EASING.cinematic } },
  },
} as const

// Shadow system - Performance optimized
export const SHADOWS = {
  sm: '0 10px 30px rgba(0, 0, 0, 0.25)',
  md: '0 20px 60px rgba(0, 0, 0, 0.35)',
  lg: '0 30px 80px rgba(0, 0, 0, 0.40), 0 0 100px rgba(139, 92, 246, 0.08)',
  glow: '0 0 100px rgba(139,92,246,0.08)',
  glowHover: '0 0 120px rgba(139,92,246,0.15)',
} as const

// Backdrop filters
export const BACKDROP = {
  xs: 'blur(8px)',
  sm: 'blur(12px)',
  md: 'blur(20px)',
  lg: 'blur(40px)',
} as const

// Helper function to create staggered animation delays
export const getStaggerDelay = (index: number, staggerValue: number = STAGGER.sm): number => {
  return index * staggerValue
}

// Helper function to create responsive motion preferences
export const getMotionPreference = () => {
  if (typeof window === 'undefined') return true
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Hover animation helper
export const hoverAnimationHelper = (
  yOffset: number = -8,
  duration: number = DURATION.fast,
  easing: readonly number[] | string = EASING.cinematic
) => ({
  whileHover: {
    y: yOffset,
    transition: { duration, ease: easing as any },
  },
})

// Scale animation helper
export const scaleAnimationHelper = (
  scale: number = 1.02,
  duration: number = DURATION.fast,
  easing: readonly number[] | string = EASING.cinematic
) => ({
  whileHover: {
    scale,
    transition: { duration, ease: easing as any },
  },
})
