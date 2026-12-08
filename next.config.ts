// next.config.ts
import type { NextConfig } from 'next';
import withBundleAnalyzer from '@next/bundle-analyzer';

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },

  // ── Images (AVIF / WebP) ────────────────────────────────────────────────────
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920],
    imageSizes: [16, 32, 64, 96, 128, 256],
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },

  // ── Security headers ────────────────────────────────────────────────────────
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },

  // ── 301 Redirects (old e-commerce & legacy URLs → new forged-steel pages) ───
  async redirects() {
    return [
      // Legacy product-categories & /categories → /services/[slug]
      { source: '/categories', destination: '/services', permanent: true },
      { source: '/categories/:slug', destination: '/services/:slug', permanent: true },
      { source: '/product-categories/commercial', destination: '/services/commercial-buildings', permanent: true },
      { source: '/product-categories/commercial-buildings', destination: '/services/commercial-buildings', permanent: true },
      { source: '/product-categories/industrial', destination: '/services/industrial-buildings', permanent: true },
      { source: '/product-categories/industrial-buildings', destination: '/services/industrial-buildings', permanent: true },
      { source: '/product-categories/warehouses', destination: '/services/industrial-buildings', permanent: true },
      { source: '/product-categories/factories', destination: '/services/industrial-buildings', permanent: true },
      { source: '/product-categories/auditorium', destination: '/services/peb-auditoriums', permanent: true },
      { source: '/product-categories/peb-auditoriums', destination: '/services/peb-auditoriums', permanent: true },
      { source: '/product-categories/hotels', destination: '/services/peb-hotels', permanent: true },
      { source: '/product-categories/peb-hotels', destination: '/services/peb-hotels', permanent: true },
      { source: '/product-categories/restaurants', destination: '/services/peb-hotels', permanent: true },
      { source: '/product-categories/sports', destination: '/services/sports-turfs', permanent: true },
      { source: '/product-categories/sports-turfs', destination: '/services/sports-turfs', permanent: true },
      { source: '/product-categories/homes', destination: '/services/peb-homes', permanent: true },
      { source: '/product-categories/peb-homes', destination: '/services/peb-homes', permanent: true },
      { source: '/product-categories/roofing', destination: '/services/residential-roofing', permanent: true },
      { source: '/product-categories/residential-roofing', destination: '/services/residential-roofing', permanent: true },
      { source: '/product-categories/gates-and-shutters', destination: '/services/gates-and-shutters', permanent: true },
      { source: '/product-categories/mezzanine-floor', destination: '/services/mezzanine-floor', permanent: true },
      { source: '/product-categories/hand-rails', destination: '/services/hand-rails', permanent: true },
      { source: '/product-categories/porches', destination: '/services/car-porches', permanent: true },
      { source: '/product-categories/car-porches', destination: '/services/car-porches', permanent: true },
      { source: '/product-categories/interiors', destination: '/services/customized-interiors', permanent: true },
      { source: '/product-categories/customized-interiors', destination: '/services/customized-interiors', permanent: true },
      { source: '/product-categories/:slug*', destination: '/services', permanent: true },

      // Legacy /services/* aliases → canonical /services/[slug]
      { source: '/services/auditoriums-hotels-restaurants', destination: '/services/peb-auditoriums', permanent: true },
      { source: '/services/roofing', destination: '/services/residential-roofing', permanent: true },
      { source: '/services/car-porches-canopies', destination: '/services/car-porches', permanent: true },
      { source: '/services/interiors-addons', destination: '/services/customized-interiors', permanent: true },

      // Legacy /products/* → /projects/*
      { source: '/products/kollam-auditorium', destination: '/projects/kollam-auditorium', permanent: true },
      { source: '/products/sharavana-bhavan', destination: '/projects/sharavana-bhavan-restaurant', permanent: true },
      { source: '/products/axo-media-showroom', destination: '/projects/axo-media-showroom', permanent: true },
      { source: '/products/:slug*', destination: '/projects', permanent: true },

      // Legacy e-commerce routes
      { source: '/shop', destination: '/services', permanent: true },
      { source: '/cart', destination: '/', permanent: true },
      { source: '/checkout', destination: '/', permanent: true },
      { source: '/my-account', destination: '/', permanent: true },
    ];
  },
};

export default bundleAnalyzer(nextConfig);
