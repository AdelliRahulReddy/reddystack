import CountryHubPage from "@/components/country/CountryHubPage";
import { hubMetadata } from "@/data/MarketSeo";

export const metadata = hubMetadata("ca");

export default function Page() {
  return <CountryHubPage code="ca" />;
}
