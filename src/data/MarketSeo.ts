import type { Metadata } from "next";
import { buildCanonicalUrl, buildOpenGraph, buildTwitterCard, schemaIds, siteConfig } from "./siteConfig.ts";
import { getMarketPlan, marketHref, publishedHubs } from "./MarketConfig.ts";
import { hubCopy, hubCurrency, hubPackages, hubPrices } from "../content/countryHubs.ts";
import { buildAlternates } from "../lib/hreflang.ts";

/** "/" (x-default) and the published country hubs: one group, so each page lists all of them and itself. */
export const hubLanguageAlternates = buildAlternates(
  publishedHubs().map((m) => ({ hreflang: m.hreflang, path: marketHref(m.code) })),
  "/",
  buildCanonicalUrl,
);

/** Metadata for a country hub page (/ae, /uk, /sg), from MarketConfig and the hub copy. */
export function hubMetadata(code: string): Metadata {
  const market = getMarketPlan(code)!;
  const copy = hubCopy[code];
  const url = buildCanonicalUrl(marketHref(code));
  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: { canonical: url, languages: hubLanguageAlternates },
    openGraph: { ...buildOpenGraph({ title: copy.title, description: copy.description, url }), locale: market.openGraphLocale },
    twitter: buildTwitterCard({ title: copy.title, description: copy.description }),
  };
}

/** The hub page itself, so its Service, FAQ and breadcrumb nodes hang off one WebPage in the site graph. */
export function hubWebPageSchema(code: string) {
  const market = getMarketPlan(code)!;
  const url = buildCanonicalUrl(marketHref(code));
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name: hubCopy[code].title,
    url,
    description: hubCopy[code].description,
    inLanguage: market.hreflang,
    isPartOf: { "@id": schemaIds.website },
    about: { "@id": schemaIds.organization },
    mainEntity: { "@id": `${url}#service` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };
}

/** Service schema for a hub: what we offer and where, with the hub's public prices (the same numbers the page shows). No address, ratings or reviews (none to claim). */
export function hubServiceSchema(code: string) {
  const market = getMarketPlan(code)!;
  const url = buildCanonicalUrl(marketHref(code));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: hubCopy[code].h1,
    description: hubCopy[code].description,
    url,
    inLanguage: market.hreflang,
    provider: { "@id": `${siteConfig.siteUrl}/#organization` },
    areaServed: { "@type": "Country", name: market.countryName },
    serviceType: hubPackages.map((p) => p.title),
    offers: hubPackages.map((p) => {
      const price = Number(hubPrices[code][p.key].replace(/[^\d.]/g, ""));
      const priceCurrency = hubCurrency[code];
      return {
        "@type": "Offer",
        name: p.title,
        price,
        priceCurrency,
        seller: { "@id": schemaIds.organization },
        ...(p.monthly ? { priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency, unitText: "MONTH" } } : {}),
      };
    }),
  };
}
