import type { NextConfig } from 'next';

const staticPreview = process.env.FALAK_STATIC_PREVIEW === '1';

const nextConfig: NextConfig = {
  ...(staticPreview ? { output: 'export', trailingSlash: true } : {}),
  poweredByHeader: false,
  devIndicators: false,
};

export default nextConfig;
