import type { Metadata } from "next";
import { buildCanonicalUrl, buildOpenGraph, buildTwitterCard, siteConfig } from "@/data/siteConfig";
import { markets, type Market } from "@/data/MarketConfig";

/** The same hreflang set on every country page and on "/", so each page links to all the others and itself. */
export const marketLanguageAlternates: Record<string, string> = {
  ...Object.fromEntries(markets.map((market) => [market.hreflang, buildCanonicalUrl(market.href)])),
  "en-IN": buildCanonicalUrl("/"),
  "x-default": buildCanonicalUrl("/"),
};

export const marketRootLanguageAlternates = marketLanguageAlternates;

export function marketMetadata(market: Market): Metadata {
  const title = `${market.title} | ReddyStack`;
  const url = buildCanonicalUrl(market.href);
  return {
    title: { absolute: title },
    description: market.description,
    alternates: { canonical: url, languages: marketLanguageAlternates },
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
