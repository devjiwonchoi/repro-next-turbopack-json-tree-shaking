import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    turbopackMinify: false,
    turbopackModuleIds: 'named',
  },
}

export default nextConfig;
