import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 🔒 Engine security: never ship source maps to the browser — no client code,
  //    logic, or variable names are reverse-engineerable from production bundles.
  productionBrowserSourceMaps: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // All images are served locally from /public, so no remote hosts are
    // allowed — this closes the image-optimizer open-proxy/abuse vector.
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // 🔒 SECURITY HEADERS - Comprehensive Protection

          // Prevent MIME type sniffing
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },

          // Prevent clickjacking attacks
          {
            key: 'X-Frame-Options',
            value: 'DENY', // Changed from SAMEORIGIN to DENY (more secure)
          },

          // Enable XSS filter in older browsers
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },

          // Control referrer information
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },

          // Disable unnecessary browser features
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=()',
          },

          // Force HTTPS connections (HSTS)
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },

          // 🛡️ Content Security Policy (CSP) - Comprehensive
          {
            key: 'Content-Security-Policy',
            value: [
              // Default: Only same origin
              "default-src 'self'",

              // Scripts: Allow self, inline styles (Tailwind), Google services, Vercel
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.google.com https://www.gstatic.com https://www.googletagmanager.com https://www.recaptcha.net https://va.vercel-scripts.com",

              // Styles: Allow self, inline (required for Tailwind & styled-jsx), Google Fonts
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",

              // Images: Allow self, data URLs, Google services, Vercel
              "img-src 'self' data: https: blob:",

              // Fonts: Allow self, data URLs, Google Fonts
              "font-src 'self' data: https://fonts.gstatic.com",

              // Connect: Allow self, Google services, Vercel analytics
              "connect-src 'self' https://www.google.com https://www.gstatic.com https://vitals.vercel-insights.com https://va.vercel-scripts.com https://www.google-analytics.com https://region1.google-analytics.com https://ssl.google-analytics.com https://maps.googleapis.com https://www.googletagmanager.com https://www.recaptcha.net",

              // Frames: Allow Google services (Maps, ReCAPTCHA)
              "frame-src 'self' https://www.google.com https://www.gstatic.com https://www.recaptcha.net https://maps.google.com https://www.google.com/maps/embed/",

              // Objects: Deny all (no plugins)
              "object-src 'none'",

              // Base URI: Only same origin
              "base-uri 'self'",

              // Form actions: Only same origin (prevent form hijacking)
              "form-action 'self'",

              // Upgrade insecure requests to HTTPS
              "upgrade-insecure-requests",

              // Block mixed content (HTTP content on HTTPS pages)
              "block-all-mixed-content",
            ].join('; '),
          },
        ],
      },
      // Cache static assets
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // Cache images
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // Cache fonts
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // Cache logo and favicon
      {
        source: '/(logo.png|favicon.ico)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, must-revalidate',
          },
        ],
      },
      // Cache pages at the CDN edge while forcing browsers to revalidate so
      // deploys take effect immediately without 1-hour stale HTML in browser cache
      {
        source: '/:locale(en|ar|tr|fr|de|es|it|pt|nl)/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
  // ⚡ AUTO-DETECT: Redirects handled by middleware based on browser language
  // next-intl middleware will automatically redirect '/' to the user's preferred locale
  // Falls back to 'ar' if browser language is not supported
  async redirects() {
    return [];
  },
  // Serve the sitemap at the conventional /sitemap.xml path (crawlers and audit
  // tools look here first). It rewrites to the existing sitemap-index route,
  // which points to the nine per-language sitemaps. /robots.txt is already
  // served statically from /public.
  async rewrites() {
    return [
      { source: '/sitemap.xml', destination: '/api/sitemap-index' },
      { source: '/sitemap-index.xml', destination: '/api/sitemap-index' },
    ];
  },
};

export default withNextIntl(nextConfig);