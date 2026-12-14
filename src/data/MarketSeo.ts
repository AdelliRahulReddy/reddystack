import type { Metadata } from "next";
import { buildCanonicalUrl, buildOpenGraph, buildTwitterCard, siteConfig } from "@/data/siteConfig";
import { getMarketPlan, marketHref, publishedHubs } from "@/data/MarketConfig";
import { hubCopy, hubCurrency, hubPackages, hubPrices } from "@/content/countryHubs";
import { buildAlternates } from "@/lib/hreflang";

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

/** Service schema for a hub: what we offer and where, with the hub's public prices. No address, ratings or reviews (none to claim). */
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
        ...(p.monthly ? { priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency, unitText: "MONTH" } } : {}),
      };
    }),
  };
}
