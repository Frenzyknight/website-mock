import type { NextConfig } from "next";
/** @type {import('next').NextConfig} */
const ContentSecurityPolicy = `
    default-src 'none';
    connect-src 'self' blob:;
    script-src 'self' https://www.googletagmanager.com/gtm.js 'unsafe-eval' 'unsafe-inline';
    style-src 'self' 'unsafe-inline';
    img-src 'self' https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev blob: data:;
    media-src 'self' https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'self';
    upgrade-insecure-requests;
  `;
const securityHeaders = [
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\n/g, ''),
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=15768000;',
  },
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin'
  }
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Apply these headers to all routes in your application.
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  /* config options here */
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [{
      protocol: 'https',
      hostname: 'pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev',
      pathname: '**'
    }],
  },  
  // experimental: {
  //   nodeMiddleware: true,
  // },
};

export default nextConfig;
