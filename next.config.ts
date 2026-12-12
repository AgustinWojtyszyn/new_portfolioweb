import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return [{ source: '/opengraph-image', destination: '/share.jpg' }];
  },
  turbopack: { root: process.cwd() },
};
export default nextConfig;
