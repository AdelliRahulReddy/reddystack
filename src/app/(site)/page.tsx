import {
  buildCanonicalUrl,
  buildFAQPageSchema,
  buildPageMetadata,
  homePageSchema,
} from '@/data/siteConfig';
import type { Metadata } from 'next';
import { marketRootLanguageAlternates } from '@/data/MarketSeo';
import HomeView from '@/components/views/HomeView';
import { listBundles } from '@/lib/bundles';
import { listFaqs } from '@/lib/faqs';
import { listActiveServices } from '@/lib/services';
import { DEFAULT_SETTINGS, getSettings } from '@/lib/settings';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { groupWorksByType, listVisibleWorks } from '@/lib/works';
import { defaultFaqs } from '@/content/plainOffer';

export const metadata: Metadata = {
  ...buildPageMetadata("home"),
  alternates: {
    canonical: buildCanonicalUrl("/"),
    languages: marketRootLanguageAlternates,
  },
};

const MainHome = async () => {
  const client = await createSupabaseServerClient();

  const [bundles, services, works, faqs, settings] = await Promise.all([
    listBundles(client),
    listActiveServices(client),
    listVisibleWorks(client),
    listFaqs(client),
    getSettings(client),
  ]);

  const bundle = bundles?.[0] ?? null;
  const workGroups = groupWorksByType(works ?? []);

  // Same list HomeView shows: database answers, else the approved defaults.
  const faqItems = faqs && faqs.length > 0 ? faqs : defaultFaqs;
  const homeFaqSchema = buildFAQPageSchema(
    faqItems.map((faq) => ({ question: faq.question, answer: faq.answer })),
    '/',
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      {faqs && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
        />
      )}
      <HomeView
        bundle={bundle}
        services={services ?? []}
        works={workGroups}
        faqs={faqs ?? []}
        settings={settings ?? DEFAULT_SETTINGS}
      />
    </>
  );
};

export default MainHome;
