import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';

// Gives `next dev` and the build the Cloudflare bindings (D1) from wrangler.jsonc,
// via its "build" environment (the env var also reaches Next's build workers).
process.env.NEXT_DEV_WRANGLER_ENV ??= 'build';
const previewConfig = process.env.REDDYSTACK_LOCAL_PREVIEW_CONFIG;
initOpenNextCloudflareForDev(previewConfig ? {
  configPath: previewConfig,
  persist: { path: '.wrangler/home-layout-state/v3' },
  remoteBindings: false,
} : undefined);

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
      // No "AI" pages.
      // Old addresses with "ai" in them (renamed 2026-12-05).
      ...[["/blog/ai-ugc-videos/ai-ugc-vs-human-ugc","/blog/ugc-videos/digital-presenter-vs-human-ugc"],["/blog/ai-ugc-videos/ai-presenter-video-workflow","/blog/ugc-videos/digital-presenter-video-workflow"],["/blog/ai-ugc-videos/ai-product-demo-video-examples","/blog/ugc-videos/product-demo-video-examples"],["/blog/ai-ugc-videos/ai-video-ad-script-template","/blog/ugc-videos/video-ad-script-template"],["/blog/ai-ugc-videos/ai-ugc-video-cost","/blog/ugc-videos/ugc-style-video-cost"],["/blog/ai-ugc-videos/ai-video-brand-consistency","/blog/ugc-videos/presenter-video-brand-consistency"],["/blog/ai-ugc-videos/ai-ugc-video-disclosure","/blog/ugc-videos/ugc-style-video-disclosure"],["/blog/ai-ugc-videos/ai-video-localization-checklist","/blog/ugc-videos/video-localization-checklist"],["/blog/ai-ugc-videos/ai-video-quality-checklist","/blog/ugc-videos/video-quality-checklist"],["/blog/ai-ugc-videos/ai-ugc-ad-examples","/blog/ugc-videos/ugc-style-ad-examples"],["/blog/ai-ugc-videos","/blog/ugc-videos"],["/service/ai-ugc-videos","/service/ugc-videos"],["/blog/ai-automations-small-teams-can-actually-use","/blog/automations-small-teams-can-actually-use"],["/service/ai-automations","/service/business-automation"]].map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: '/blog', has: [{ type: 'query', key: 'category', value: 'ai-automations' }], destination: '/blog?category=automations', permanent: true },
      ...["/ai-automation", "/ai-chatbot-development"].map((source) => ({ source, destination: "/service", permanent: true })),
      // /services listed the same price cards as /pricing (merged 2026-12-07): the service overview is /service.
      { source: "/services", destination: "/service", permanent: true },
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
        destination: '/service',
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
