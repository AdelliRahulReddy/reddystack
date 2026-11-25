import { clinicMarkets, type ClinicMarketCode, type ClinicMarketCopy } from "./ClinicMarkets";

// Country pages for clinics. "/" stays the India page and the global default (x-default).
const locales: Record<ClinicMarketCode, { hreflang: string; openGraphLocale: string; countryName: string }> = {
  sg: { hreflang: "en-SG", openGraphLocale: "en_SG", countryName: "Singapore" },
  ae: { hreflang: "en-AE", openGraphLocale: "en_AE", countryName: "United Arab Emirates" },
  au: { hreflang: "en-AU", openGraphLocale: "en_AU", countryName: "Australia" },
  nz: { hreflang: "en-NZ", openGraphLocale: "en_NZ", countryName: "New Zealand" },
  ie: { hreflang: "en-IE", openGraphLocale: "en_IE", countryName: "Ireland" },
  uk: { hreflang: "en-GB", openGraphLocale: "en_GB", countryName: "United Kingdom" },
};

export type MarketCode = ClinicMarketCode;
export type Market = ClinicMarketCopy & { href: string; hreflang: string; openGraphLocale: string; countryName: string };

export const markets: Market[] = clinicMarkets.map((copy) => ({ ...copy, href: `/${copy.code}`, ...locales[copy.code] }));

export function getMarketByCode(code: string | undefined): Market | undefined {
  return markets.find((market) => market.code === code);
}
