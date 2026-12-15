import {
  buildBreadcrumbSchema,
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
import { fillPriceText } from '@/lib/priceText';

// The landing page price in the description comes from the live price list.
export async function generateMetadata(): Promise<Metadata> {
  const metadata = fillPriceText(buildPageMetadata("india"), await listActiveServices(await getDb()));
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, locale: "en_IN" },
    alternates: {
      canonical: buildCanonicalUrl("/in"),
      languages: hubLanguageAlternates,
    },
  };
}

/** India hub: the India homepage (rupee prices), on /in since 2026-12-03. */
const IndiaHome = async () => {
  const client = await getDb();

  const [bundles, services, works, faqs, settings] = await Promise.all([
    listBundles(client),
    listActiveServices(client),
    listVisibleWorks(client),
    listFaqs(client),
    getSettings(client),
  ]);

  const bundle = bundles?.find((b) => b.is_active) ?? null;
  const workGroups = groupWorksByType(works ?? []);

  // Same list HomeView shows on /in: database answers, else the approved defaults.
  const faqItems = faqs && faqs.length > 0 ? faqs : fillPriceText(defaultFaqs.map((f) => ({ ...f })), services);
  const homeFaqSchema = buildFAQPageSchema(
    faqItems.slice(0, 4).map((faq) => ({ question: faq.question, answer: faq.answer })),
    '/in',
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(fillPriceText(buildWebPageSchema('india'), services)).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'India', path: '/in' }])) }}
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
