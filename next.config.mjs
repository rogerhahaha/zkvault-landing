/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // backward-compat: old Launch App link → new nested dashboard route
      { source: '/app', destination: '/personal/app', permanent: true },
    ]
  },
}

export default nextConfig
