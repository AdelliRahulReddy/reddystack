import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';
import { withRegionalCache } from '@opennextjs/cloudflare/overrides/incremental-cache/regional-cache';
import doQueue from '@opennextjs/cloudflare/overrides/queue/do-queue';
import d1NextTagCache from '@opennextjs/cloudflare/overrides/tag-cache/d1-next-tag-cache';

// Prebuilt pages live in R2; admin saves mark them stale in D1; the queue rebuilds them.
export default defineCloudflareConfig({
  // A copy of each prebuilt page in the visitor's nearest Cloudflare location, so most requests skip R2.
  incrementalCache: withRegionalCache(r2IncrementalCache, { mode: 'long-lived' }),
  tagCache: d1NextTagCache,
  queue: doQueue,
  // Serve prebuilt pages from cache without starting the Next.js server.
  enableCacheInterception: true,
});
