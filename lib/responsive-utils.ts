/**
 * Responsive Design Utilities
 * Consistent breakpoints and responsive helpers
 */

export const BREAKPOINTS = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const

export const SPACING = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
  '3xl': '4rem',
} as const

// Responsive padding helpers
export const PADDING = {
  mobile: '1rem',
  tablet: '1.5rem',
  desktop: '2rem',
} as const

// Font sizing responsive
export const FONT_SIZE = {
  mobile: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
  },
  desktop: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.375rem',
    '2xl': '1.875rem',
    '3xl': '2.25rem',
  },
} as const

// Container sizes
export const CONTAINERS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1400px',
} as const

// Helper to check if running on client
export const isClient = typeof window !== 'undefined'

// Helper for media query detection
export const useMediaQuery = (query: string): boolean => {
  if (!isClient) return false
  return window.matchMedia(query).matches
}

// Get responsive value based on screen size
export const getResponsiveValue = <T,>(
  mobile: T,
  tablet?: T,
  desktop?: T
): T => {
  if (!isClient) return desktop || tablet || mobile

  const width = window.innerWidth

  if (width >= BREAKPOINTS.lg && desktop) return desktop
  if (width >= BREAKPOINTS.md && tablet) return tablet
  return mobile
}
