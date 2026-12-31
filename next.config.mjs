/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ["lenis", "motion"],
  },
}

export default nextConfig
