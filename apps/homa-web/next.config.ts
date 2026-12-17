import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const nextConfig: NextConfig = {
  allowedDevOrigins: ["172.19.0.1", "192.168.100.15"],
  cacheComponents: true,
  partialPrefetching: true,
}

export default createNextIntlPlugin()(nextConfig)
