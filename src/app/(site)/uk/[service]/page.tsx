import { serviceRoute } from "@/components/country/MarketServicePage";

const route = serviceRoute("uk");

// Only the pairs MarketConfig allows are built; every other /uk/<service> is a 404.
export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
