import type { Metadata } from "next";
import { buildCanonicalUrl, buildOpenGraph, buildTwitterCard, siteConfig } from "@/data/siteConfig";
import { getMarketPlan, marketHref, markets, publishedHubs, type Market } from "@/data/MarketConfig";
import { hubCopy, hubServiceCopy } from "@/content/countryHubs";
import { buildAlternates } from "@/lib/hreflang";

/** "/" (x-default) and the published country hubs: one group, so each page lists all of them and itself. */
export const hubLanguageAlternates = buildAlternates(
  publishedHubs().map((m) => ({ hreflang: m.hreflang, path: marketHref(m.code) })),
  "/",
  buildCanonicalUrl,
);

/** The remaining clinic pages (au, nz, ie): a different offer from "/" and the hubs, so their own group without x-default. */
export const clinicLanguageAlternates = buildAlternates(
  markets.map((m) => ({ hreflang: m.hreflang, path: m.href })),
  null,
  buildCanonicalUrl,
);

export function marketMetadata(market: Market): Metadata {
  const title = `${market.title} | ReddyStack`;
  const url = buildCanonicalUrl(market.href);
  return {
    title: { absolute: title },
    description: market.description,
    alternates: { canonical: url, languages: clinicLanguageAlternates },
    openGraph: { ...buildOpenGraph({ title, description: market.description, url }), locale: market.openGraphLocale },
    twitter: buildTwitterCard({ title, description: market.description }),
  };
}

/** ProfessionalService for this country, with the cities served and the three packages. */
export function marketServiceSchema(market: Market, offers: { name: string; price: number; monthly: boolean }[]) {
  const url = buildCanonicalUrl(market.href);
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${url}#service`,
    name: `ReddyStack Enquiry Stack for clinics in ${market.name}`,
    description: market.description,
    url,
    inLanguage: market.hreflang,
    provider: { "@id": `${siteConfig.siteUrl}/#organization` },
    serviceType: "Patient enquiry marketing for aesthetic, skin and cosmetic dental clinics",
    areaServed: [
      { "@type": "Country", name: market.countryName },
      ...market.cities.map((city) => ({ "@type": "Place", name: `${city}, ${market.name}` })),
    ],
    offers: offers.map((offer) => ({
      "@type": "Offer",
      name: offer.name,
      priceCurrency: "USD",
      ...(offer.monthly
        ? { priceSpecification: { "@type": "UnitPriceSpecification", price: offer.price, priceCurrency: "USD", unitCode: "MON" } }
        : { price: offer.price }),
    })),
  };
}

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

/** Service schema for a hub: what we offer and where. No address, prices or reviews (none to claim). */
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
    serviceType: market.services.flatMap((s) => (s.slug in hubServiceCopy ? [hubServiceCopy[s.slug as keyof typeof hubServiceCopy].title] : [])),
  };
}
