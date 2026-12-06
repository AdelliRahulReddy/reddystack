import NotFoundBody from "@/components/site/NotFoundBody";
import { buildPageMetadata } from "@/data/siteConfig";

export const metadata = buildPageMetadata("notFound");

/** notFound() inside a (site) page: the (site) layout already draws the chrome. */
export default function SiteNotFound() {
  return <NotFoundBody />;
}
