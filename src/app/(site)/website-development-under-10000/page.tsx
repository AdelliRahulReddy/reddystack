import { cache } from "react";
import IntentLandingPage from "@/components/intent-pages/IntentLandingPage";
import { buildIntentLandingPageMetadata, buildIntentLandingPageSchema, fillPrices, getIntentLandingPage, pageServices } from "@/data/IntentLandingPagesData";
import { buildFAQPageSchema } from "@/data/siteConfig";
import { budgetPage, validInrPrices } from "@/lib/budgetPage";
import { loadActiveServices } from "@/lib/pricedIntentPage";

// The one-page offer only while the landing page is live below Rs. 10,000; otherwise honest budget guidance.
const load = cache(async () => {
  const base = getIntentLandingPage("website-development-under-10000");
  if (!base) throw new Error("Intent landing page data missing: website-development-under-10000");
  const services = await loadActiveServices();
  const page = budgetPage(base, services);
  const prices = validInrPrices(services);
  return { page: fillPrices(page, prices), prices: pageServices(page, prices) };
});

export async function generateMetadata() {
  return buildIntentLandingPageMetadata((await load()).page);
}

const WebsiteDevelopmentUnder10000Page = async () => {
  const { page, prices } = await load();
  const json = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(buildIntentLandingPageSchema(page, prices)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(buildFAQPageSchema(page.faqItems, page.path)) }} />
      <IntentLandingPage page={page} prices={prices} />
    </>
  );
};

export default WebsiteDevelopmentUnder10000Page;
