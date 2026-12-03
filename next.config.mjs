import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

// Gives `next dev` and the build the Cloudflare bindings (D1) from wrangler.jsonc,
// via its "build" environment (the env var also reaches Next's build workers).
process.env.NEXT_DEV_WRANGLER_ENV ??= 'build';
initOpenNextCloudflareForDev();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  // Workers have no built-in image resizer, so images are served as uploaded.
  images: { unoptimized: true },
  // Barrel packages: import only the primitives and icons actually used.
  experimental: {
    optimizePackageImports: ['radix-ui', 'lucide-react'],
  },
  async redirects() {
    return [
      // One canonical host (Vercel did this before the Cloudflare move).
      { source: '/:path*', has: [{ type: 'host', value: 'reddystack.com' }], destination: 'https://www.reddystack.com/:path*', permanent: true },
      // No US/Canada pages yet (removed from this list when each hub is published), no "AI" pages.
      ...["/us", "/ca"].map((source) => ({ source, destination: "/", permanent: true })),
      ...["/ai-automation", "/ai-chatbot-development"].map((source) => ({ source, destination: "/services", permanent: true })),
      {
        source: '/service/mobile-apps',
        destination: '/service/applications',
        permanent: true,
      },
      {
        source: '/service/mvp-building',
        destination: '/service/mvp-builds',
        permanent: true,
      },
      {
        source: '/blog-details-2',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/website-development-services',
        destination: '/website-development',
        permanent: true,
      },
      {
        source: '/mobile-app-development-services',
        destination: '/app-development',
        permanent: true,
      },
      {
        source: '/seo-website-development-for-small-businesses',
        destination: '/seo-services',
        permanent: true,
      },
      {
        source: '/ai-automation-services-for-small-teams',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/website-maintenance-services',
        destination: '/website-development',
        permanent: true,
      },
      {
        source: '/social-media-marketing',
        destination: '/service',
        permanent: true,
      },
      {
        source: '/blog-details',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog-sidebar',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/portfolio-details',
        destination: '/portfolio',
        permanent: true,
      },
      {
        source: '/service-details',
        destination: '/service',
        permanent: true,
      },
    ];
  },

}

export default nextConfig
