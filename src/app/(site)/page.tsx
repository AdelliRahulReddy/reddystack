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
import { listActiveServices } from '@/lib/services';
import { DEFAULT_SETTINGS, getSettings } from '@/lib/settings';
import { getDb } from '@/lib/db';
import { groupWorksByType, listVisibleWorks } from '@/lib/works';
import { globalFaqs } from '@/content/plainOffer';

export const metadata: Metadata = {
  ...buildPageMetadata("home"),
  alternates: {
    canonical: buildCanonicalUrl("/"),
    languages: hubLanguageAlternates,
  },
};

const MainHome = async () => {
  const client = await getDb();

  const [bundles, services, works, settings] = await Promise.all([
    listBundles(client),
    listActiveServices(client),
    listVisibleWorks(client),
    getSettings(client),
  ]);

  const bundle = bundles?.find((b) => b.is_active) ?? null;
  const workGroups = groupWorksByType(works ?? []);

  // The global FAQ HomeView shows on "/" (the database answers are India's, shown on /in).
  const homeFaqSchema = buildFAQPageSchema(
    globalFaqs.slice(0, 4).map((faq) => ({ question: faq.question, answer: faq.answer })),
    '/',
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildWebPageSchema('home')) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />
      <HomeView
        bundle={bundle}
        services={services ?? []}
        works={workGroups}
        faqs={[]}
        settings={settings ?? DEFAULT_SETTINGS}
        variant="global"
      />
    </>
  );
};

export default MainHome;
