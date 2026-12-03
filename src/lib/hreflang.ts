/**
 * Shared hreflang helpers (claude-seo seo-hreflang rules): language-REGION codes
 * (ISO 639-1 + ISO 3166-1, so en-GB, never en-UK), one URL per code, a self
 * entry on every page, x-default once, and return tags in both directions.
 * Pure functions: callers pass their own canonical URL builder.
 */

export type HreflangEntry = { hreflang: string; path: string };
export type Alternates = Record<string, string>;

const CODE = /^[a-z]{2}(-[A-Z]{2})?$/;
// Regions that look plausible but are not ISO 3166-1 alpha-2 country codes.
const NOT_REGIONS = new Set(['UK', 'EU', 'UN', 'LA']);

export function isValidHreflang(code: string): boolean {
  if (code === 'x-default') return true;
  if (!CODE.test(code)) return false;
  const region = code.split('-')[1];
  return !region || !NOT_REGIONS.has(region);
}

/** One hreflang group (every page in it carries the same map). Throws on bad or duplicate codes and URLs. */
export function buildAlternates(entries: HreflangEntry[], xDefaultPath: string | null, toUrl: (path: string) => string): Alternates {
  const out: Alternates = {};
  const urls = new Set<string>();
  for (const { hreflang, path } of entries) {
    if (!isValidHreflang(hreflang) || hreflang === 'x-default') throw new Error(`Invalid hreflang code: ${hreflang}`);
    if (out[hreflang]) throw new Error(`Duplicate hreflang code: ${hreflang}`);
    const url = toUrl(path);
    if (urls.has(url)) throw new Error(`Two hreflang codes point to ${url}`);
    urls.add(url);
    out[hreflang] = url;
  }
  if (xDefaultPath !== null) out['x-default'] = toUrl(xDefaultPath);
  return out;
}

/**
 * Problems in a site's hreflang output: `pages` maps each page URL to the alternates it declares.
 * Checks the self entry, return tags, x-default count and code format. Empty array = valid.
 */
export function hreflangProblems(pages: Record<string, Alternates>): string[] {
  const problems: string[] = [];
  for (const [page, alternates] of Object.entries(pages)) {
    const entries = Object.entries(alternates);
    for (const [code] of entries) if (!isValidHreflang(code)) problems.push(`${page}: invalid code ${code}`);
    const regional = entries.filter(([code]) => code !== 'x-default');
    // The x-default page (the global "/") refers to itself through x-default.
    if (!entries.some(([, url]) => url === page)) problems.push(`${page}: no self-referencing entry`);
    for (const [code, url] of regional) {
      if (url === page) continue;
      const back = pages[url];
      if (!back) problems.push(`${page}: ${code} → ${url} is not a known page`);
      else if (!Object.values(back).includes(page)) problems.push(`${page}: ${url} has no return tag`);
    }
  }
  return problems;
}
