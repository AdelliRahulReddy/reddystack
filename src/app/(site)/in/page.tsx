import {
  buildCanonicalUrl,
  buildFAQPageSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from '@/data/siteConfig';
import type { Metadata } from 'next';
import { hubLanguageAlternates } from '@/data/MarketSeo';
import HomeView from '@/components/views/HomeView';
import { listBundles } from '@/lib/bundles';
import { listFaqs } from '@/lib/faqs';
import { listActiveServices } from '@/lib/services';
import { DEFAULT_SETTINGS, getSettings } from '@/lib/settings';
import { getDb } from '@/lib/db';
import { groupWorksByType, listVisibleWorks } from '@/lib/works';
import { defaultFaqs } from '@/content/plainOffer';

export const metadata: Metadata = {
  ...buildPageMetadata("india"),
  alternates: {
    canonical: buildCanonicalUrl("/in"),
    languages: hubLanguageAlternates,
  },
};

/** India hub: the India homepage (rupee prices, the 7 day plan), on /in since 2026-12-03. */
const IndiaHome = async () => {
  const client = await getDb();

  const [bundles, services, works, faqs, settings] = await Promise.all([
    listBundles(client),
    listActiveServices(client),
    listVisibleWorks(client),
    listFaqs(client),
    getSettings(client),
  ]);

  const bundle = bundles?.[0] ?? null;
  const workGroups = groupWorksByType(works ?? []);

  // Same list HomeView shows on /in: database answers, else the approved defaults.
  const faqItems = faqs && faqs.length > 0 ? faqs : defaultFaqs;
  const homeFaqSchema = buildFAQPageSchema(
    faqItems.map((faq) => ({ question: faq.question, answer: faq.answer })),
    '/in',
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildWebPageSchema('india')) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <HomeView
        bundle={bundle}
        services={services ?? []}
        works={workGroups}
        faqs={faqs ?? []}
        settings={settings ?? DEFAULT_SETTINGS}
        variant="india"
      />
    </>
  );
};

export default IndiaHome;
