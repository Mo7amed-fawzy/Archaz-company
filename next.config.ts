import type { NextConfig } from 'next';

const staticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  ...(staticExport ? { output: 'export', trailingSlash: true } : {}),
  ...(!staticExport ? {
    async redirects() {
      return [{ source: '/', destination: '/ar', permanent: false }];
    },
  } : {}),
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: staticExport,
  },
};

export default nextConfig;
