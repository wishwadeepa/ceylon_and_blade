import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    '*.asia-southeast1.run.app',
    '*.run.app',
    'localhost',
    '127.0.0.1',
  ],
  experimental: {
    optimizePackageImports: ['lucide-react', 'motion'],
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
