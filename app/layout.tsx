import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains'
})

export const metadata: Metadata = {
  title: 'NexTrade | Premium Crypto Demo Trading Platform',
  description: 'Master cryptocurrency trading with zero risk. Practice with real-time market data, advanced analytics, and professional-grade tools.',
  keywords: ['crypto trading', 'demo trading', 'cryptocurrency', 'trading simulator', 'bitcoin', 'ethereum', 'trading practice'],
  authors: [{ name: 'NexTrade' }],
  openGraph: {
    title: 'NexTrade | Premium Crypto Demo Trading Platform',
    description: 'Master cryptocurrency trading with zero risk. Practice with real-time market data, advanced analytics, and professional-grade tools.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NexTrade | Premium Crypto Demo Trading Platform',
    description: 'Master cryptocurrency trading with zero risk.',
  },
}

export const viewport: Viewport = {
  themeColor: '#050510',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
