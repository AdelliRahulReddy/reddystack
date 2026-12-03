import type { Metadata } from "next";
import { buildCanonicalUrl, buildOpenGraph, buildTwitterCard, siteConfig } from "@/data/siteConfig";
import { marketHref, markets, publishedHubs, type Market } from "@/data/MarketConfig";
import { buildAlternates } from "@/lib/hreflang";

/** "/" (x-default) and the published country hubs: one group, so each page lists all of them and itself. */
export const hubLanguageAlternates = buildAlternates(
  publishedHubs().map((m) => ({ hreflang: m.hreflang, path: marketHref(m.code) })),
  "/",
  buildCanonicalUrl,
);

/** The clinic country pages: a separate offer from "/", so their own group without x-default. */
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
