/** @type {import('next').NextConfig} */
const nextConfig = {
  // Security headers
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ]
  },

  // Performance optimizations
  compress: true,
  swcMinify: true,
  productionBrowserSourceMaps: false,

  // Strict mode for development
  reactStrictMode: true,

  // Disable build error suppression in production
  typescript: {
    tsconfigPath: './tsconfig.json',
  },

  // Image optimization
  images: {
    unoptimized: true,
    formats: ['image/webp', 'image/avif'],
  },

  // Turbopack configuration (Next.js 16)
  turbopack: {},
}

export default nextConfig
