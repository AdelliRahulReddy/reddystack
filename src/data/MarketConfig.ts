/**
 * The one market list (owner-approved architecture, 2026-12-03): routing
 * eligibility, sitemap entries and SEO tags all read from `marketPlan`.
 *
 * - kind "hub": a country hub listing every service offered there. Nothing renders
 *   one until `published` is true AND the hub's route file exists.
 * - A service gets its own /<code>/<slug> page only when `page` is true
 *   (keyword research plus a useful local offer); every other pair returns 404.
 *
 * Published hubs: in (HomeView), ae, us, uk, ca, sg (CountryHubPage; us and ca since 2026-12-04). The old clinic pages
 * /au, /nz and /ie were removed on 2026-12-03 (owner decision) and now return 404.
 */
export type MarketKind = "hub";

/** Services a hub can list. `globalPath` is the existing global page (the x-default of its hreflang group). */
export const marketServiceCatalog = {
  "website-development": { name: "Website development", globalPath: "/website-development" },
  "seo-services": { name: "SEO", globalPath: "/seo-services" },
  "meta-ads": { name: "Meta ads", globalPath: "/service/meta-ads" },
  "whatsapp-automation": { name: "WhatsApp enquiry automation", globalPath: "/service/business-automation" },
} as const;
export type MarketServiceSlug = keyof typeof marketServiceCatalog;

export type MarketPlanEntry = {
  code: string;
  hreflang: string;
  openGraphLocale: string;
  countryName: string;
  kind: MarketKind;
  published: boolean;
  /** The hub page's last substantive content change (sitemap lastmod). Update by hand with the edit. */
  updatedAt: string;
  services: { slug: MarketServiceSlug; page: boolean; pageSlugs?: string[] }[];
};

// Every country hub sells the same four packages as India (owner's list 2026-12-04). One package can have several audience-specific pages.
const hubServices = (pages: Partial<Record<MarketServiceSlug, string[]>> = {}): MarketPlanEntry["services"] => [
  { slug: "website-development", page: !!pages["website-development"], pageSlugs: pages["website-development"] },
  { slug: "seo-services", page: !!pages["seo-services"], pageSlugs: pages["seo-services"] },
  { slug: "meta-ads", page: false },
  { slug: "whatsapp-automation", page: false },
];

export const marketPlan: MarketPlanEntry[] = [
  // The six hubs. ae, uk and sg became country hubs on 2026-12-03 (the clinic offer is retired).
  // India (published 2026-12-03): the four services the India page sells today.
  { code: "in", hreflang: "en-IN", openGraphLocale: "en_IN", countryName: "India", kind: "hub", published: true, updatedAt: "2026-12-15", services: [
    { slug: "website-development", page: false }, { slug: "seo-services", page: false },
    { slug: "meta-ads", page: false }, { slug: "whatsapp-automation", page: false },
  ] },
  { code: "ae", hreflang: "en-AE", openGraphLocale: "en_AE", countryName: "United Arab Emirates", kind: "hub", published: true, updatedAt: "2026-12-23", services: hubServices({ "seo-services": ["local-seo-dubai"], "website-development": ["website-design-abu-dhabi", "website-development-cost-dubai"] }) },
  { code: "us", hreflang: "en-US", openGraphLocale: "en_US", countryName: "United States", kind: "hub", published: true, updatedAt: "2026-12-23", services: hubServices({ "seo-services": ["home-services-seo", "local-seo-for-contractors", "local-seo-for-plumbers"] }) },
  { code: "uk", hreflang: "en-GB", openGraphLocale: "en_GB", countryName: "United Kingdom", kind: "hub", published: true, updatedAt: "2026-12-23", services: hubServices() },
  { code: "ca", hreflang: "en-CA", openGraphLocale: "en_CA", countryName: "Canada", kind: "hub", published: true, updatedAt: "2026-12-23", services: hubServices() },
  { code: "sg", hreflang: "en-SG", openGraphLocale: "en_SG", countryName: "Singapore", kind: "hub", published: true, updatedAt: "2026-12-23", services: hubServices() },
];

export const marketHref = (code: string) => `/${code}`;
export const getMarketPlan = (code: string | undefined) => marketPlan.find((m) => m.code === code);

/** Rupee-or-dollar flag for the phone bar ("quote" vs calculator). Not the page currency: hub prices are local (countryHubs.ts `hubCurrency`) and form budgets follow each hub's own currency (contactOptions `hubBudgetOptions`). */
export const marketCurrency = (code: string): "INR" | "USD" | null => (!getMarketPlan(code) ? null : code === "in" ? "INR" : "USD");

/** Published hubs: their pages render, the sitemap lists them and they share one hreflang group with "/". */
export const publishedHubs = () => marketPlan.filter((m) => m.kind === "hub" && m.published);

const pageSlugs = (service: MarketPlanEntry["services"][number]) =>
  service.page ? (service.pageSlugs ?? [service.slug]) : [];

/** Route guard for /<code>/<slug>: the service, only if its hub is published and the pair has its own page. */
export function getMarketService(code: string | undefined, slug: string | undefined) {
  if (!slug) return undefined;
  const hub = publishedHubs().find((m) => m.code === code);
  const service = hub?.services.find((s) => pageSlugs(s).includes(slug));
  if (!hub || !service) return undefined;
  const packageKey: "website" | "seo" = service.slug === "website-development" ? "website" : "seo";
  return { market: hub, slug, packageKey, ...marketServiceCatalog[service.slug] };
}

/** generateStaticParams for one hub's [service] route. */
export const marketServiceParams = (code: string) =>
  (publishedHubs().find((m) => m.code === code)?.services ?? []).flatMap(pageSlugs).map(service => ({ service }));

