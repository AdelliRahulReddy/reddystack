import IntentLandingPage from "@/components/intent-pages/IntentLandingPage";
import { buildIntentLandingPageMetadata, buildIntentLandingPageSchema } from "@/data/IntentLandingPagesData";
import { buildFAQPageSchema } from "@/data/siteConfig";
import { loadPricedIntentPage } from "@/lib/pricedIntentPage";

const slug = "affordable-website-development-for-startups";

export async function generateMetadata() {
  return buildIntentLandingPageMetadata((await loadPricedIntentPage(slug)).page);
}

const AffordableStartupWebsitePage = async () => {
  const { page, prices } = await loadPricedIntentPage(slug);
  const json = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(buildIntentLandingPageSchema(page, prices)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(buildFAQPageSchema(page.faqItems, page.path)) }} />
      <IntentLandingPage page={page} prices={prices} />
    </>
  );
};

export default AffordableStartupWebsitePage;
