import type { NextConfig } from 'next';

const staticPreview = process.env.FALAK_BUILD_TARGET !== 'node';

const nextConfig: NextConfig = {
  ...(staticPreview ? { output: 'export', trailingSlash: true } : {}),
  poweredByHeader: false,
  devIndicators: false,
};

export default nextConfig;
