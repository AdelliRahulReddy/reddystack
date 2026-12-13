import IntentLandingPage from "@/components/intent-pages/IntentLandingPage";
import { buildIntentLandingPageMetadata, buildIntentLandingPageSchema } from "@/data/IntentLandingPagesData";
import { buildFAQPageSchema } from "@/data/siteConfig";
import { loadPricedIntentPage } from "@/lib/pricedIntentPage";

const slug = "landing-page-development-for-lead-generation";

export async function generateMetadata() {
  return buildIntentLandingPageMetadata((await loadPricedIntentPage(slug)).page);
}

const LandingPageDevelopmentPage = async () => {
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

export default LandingPageDevelopmentPage;
