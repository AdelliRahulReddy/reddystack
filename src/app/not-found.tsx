import SiteChrome from "@/components/site/SiteChrome";
import NotFoundBody from "@/components/site/NotFoundBody";
import { buildPageMetadata } from "@/data/siteConfig";

export const metadata = buildPageMetadata("notFound");

/** Unmatched URLs: nothing above draws the site chrome, so this page adds it. */
export default function NotFound() {
  return (
    <SiteChrome>
      <NotFoundBody />
    </SiteChrome>
  );
}
