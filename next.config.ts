import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'standalone',
   images: {
    domains: ['localhost'], // Add your image domains here
  },
}

export default nextConfig
