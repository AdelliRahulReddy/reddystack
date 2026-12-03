import { clinicMarkets, type ClinicMarketCode, type ClinicMarketCopy } from "./ClinicMarkets.ts";

/**
 * The one market list (owner-approved architecture, 2026-12-03): routing
 * eligibility, sitemap entries and SEO tags all read from `marketPlan`.
 *
 * - kind "legacy-clinic": the current clinic country page (copy in ClinicMarkets.ts).
 * - kind "hub": a country hub listing every service offered there. Nothing renders
 *   one until `published` is true AND the hub's route file exists.
 * - A service gets its own /<code>/<slug> page only when `page` is true
 *   (keyword research plus a useful local offer); every other pair returns 404.
 *
 * Published hubs: in (HomeView), ae, uk, sg (CountryHubPage). `markets` below are the
 * remaining clinic pages (au, nz, ie), outside the six markets.
 */
export type MarketKind = "hub" | "legacy-clinic";

/** Services a hub can list. `globalPath` is the existing global page (the x-default of its hreflang group). */
export const marketServiceCatalog = {
  "website-development": { name: "Website development", globalPath: "/website-development" },
  "seo-services": { name: "SEO", globalPath: "/seo-services" },
  "meta-ads": { name: "Meta ads", globalPath: "/service/meta-ads" },
  "whatsapp-automation": { name: "WhatsApp enquiry automation", globalPath: "/service/ai-automations" },
} as const;
export type MarketServiceSlug = keyof typeof marketServiceCatalog;

export type MarketPlanEntry = {
  code: string;
  hreflang: string;
  openGraphLocale: string;
  countryName: string;
  kind: MarketKind;
  published: boolean;
  services: { slug: MarketServiceSlug; page: boolean }[];
};

// shortcut: the unpublished hubs list the same three services with no service pages yet; set each market's real list before its hub is published.
const hubServices = (): MarketPlanEntry["services"] => [
  { slug: "website-development", page: false },
  { slug: "seo-services", page: false },
  { slug: "whatsapp-automation", page: false },
];

export const marketPlan: MarketPlanEntry[] = [
  // The six hubs. ae, uk and sg became country hubs on 2026-12-03 (the clinic offer is retired).
  // India (published 2026-12-03): the four services the India page sells today.
  { code: "in", hreflang: "en-IN", openGraphLocale: "en_IN", countryName: "India", kind: "hub", published: true, services: [
    { slug: "website-development", page: false }, { slug: "seo-services", page: false },
    { slug: "meta-ads", page: false }, { slug: "whatsapp-automation", page: false },
  ] },
  { code: "ae", hreflang: "en-AE", openGraphLocale: "en_AE", countryName: "United Arab Emirates", kind: "hub", published: true, services: hubServices() },
  { code: "us", hreflang: "en-US", openGraphLocale: "en_US", countryName: "United States", kind: "hub", published: false, services: hubServices() },
  { code: "uk", hreflang: "en-GB", openGraphLocale: "en_GB", countryName: "United Kingdom", kind: "hub", published: true, services: hubServices() },
  { code: "ca", hreflang: "en-CA", openGraphLocale: "en_CA", countryName: "Canada", kind: "hub", published: false, services: hubServices() },
  { code: "sg", hreflang: "en-SG", openGraphLocale: "en_SG", countryName: "Singapore", kind: "hub", published: true, services: hubServices() },
  // Outside the six markets: still the old clinic pages, waiting on the owner's retirement decision.
  { code: "au", hreflang: "en-AU", openGraphLocale: "en_AU", countryName: "Australia", kind: "legacy-clinic", published: true, services: [] },
  { code: "nz", hreflang: "en-NZ", openGraphLocale: "en_NZ", countryName: "New Zealand", kind: "legacy-clinic", published: true, services: [] },
  { code: "ie", hreflang: "en-IE", openGraphLocale: "en_IE", countryName: "Ireland", kind: "legacy-clinic", published: true, services: [] },
];

export const marketHref = (code: string) => `/${code}`;
export const getMarketPlan = (code: string | undefined) => marketPlan.find((m) => m.code === code);

/** Currency an enquiry about this market is quoted in: rupees for India, US dollars everywhere else we list; null for no market. */
export const marketCurrency = (code: string): "INR" | "USD" | null => (!getMarketPlan(code) ? null : code === "in" ? "INR" : "USD");

/** Published hubs: their pages render, the sitemap lists them and they share one hreflang group with "/". */
export const publishedHubs = () => marketPlan.filter((m) => m.kind === "hub" && m.published);

/** Route guard for /<code>/<slug>: the service, only if its hub is published and the pair has its own page. */
export function getMarketService(code: string | undefined, slug: string | undefined) {
  const hub = publishedHubs().find((m) => m.code === code);
  const service = hub?.services.find((s) => s.slug === slug && s.page);
  return hub && service ? { market: hub, slug: service.slug, ...marketServiceCatalog[service.slug] } : undefined;
}

/** generateStaticParams for one hub's [service] route. */
export const marketServiceParams = (code: string) =>
  (publishedHubs().find((m) => m.code === code)?.services ?? []).filter((s) => s.page).map((s) => ({ service: s.slug }));

// ---- Remaining clinic country pages (au, nz, ie) ----

export type MarketCode = ClinicMarketCode;
export type Market = ClinicMarketCopy & { href: string; hreflang: string; openGraphLocale: string; countryName: string };

const clinicLocale = (code: ClinicMarketCode) => {
  const entry = getMarketPlan(code);
  if (!entry || entry.kind !== "legacy-clinic") throw new Error(`No legacy-clinic market entry for ${code}`);
  return { hreflang: entry.hreflang, openGraphLocale: entry.openGraphLocale, countryName: entry.countryName };
};

export const markets: Market[] = clinicMarkets.map((copy) => ({ ...copy, href: marketHref(copy.code), ...clinicLocale(copy.code) }));

export function getMarketByCode(code: string | undefined): Market | undefined {
  return markets.find((market) => market.code === code);
}
