import PricingView from '@/components/views/PricingView';
import { buildBreadcrumbSchema, buildCanonicalUrl, buildFAQPageSchema, buildPageMetadata, schemaIds } from '@/data/siteConfig';
import { listBundles } from '@/lib/bundles';
import { listFaqs } from '@/lib/faqs';
import { listActiveServices } from '@/lib/services';
import { DEFAULT_SETTINGS, getSettings } from '@/lib/settings';
import { getDb } from '@/lib/db';

export const metadata = buildPageMetadata('pricing');

const PricingRoute = async () => {
  const client = await getDb();
  const [bundles, services, faqs, settings] = await Promise.all([
    listBundles(client),
    listActiveServices(client),
    listFaqs(client),
    getSettings(client),
  ]);

  const bundle = bundles?.find((b) => b.is_active) ?? null;

  const faqSchema = buildFAQPageSchema(
    (faqs ?? []).map((faq) => ({ question: faq.question, answer: faq.answer })),
    '/pricing',
  );
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Pricing', path: '/pricing' },
  ]);

  // The public price list as offers, so search engines read the same prices the page shows.
  const offerSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'ReddyStack prices in India',
    url: buildCanonicalUrl('/pricing'),
    itemListElement: (services ?? []).map((s) => ({
      '@type': 'Offer',
      name: s.name,
      description: s.description,
      price: s.base_price,
      priceCurrency: s.currency,
      ...(s.billing_type === 'monthly' ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: s.base_price, priceCurrency: s.currency, unitText: 'MONTH' } } : {}),
      seller: { '@id': schemaIds.organization },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerSchema).replace(/</g, '\\u003c') }} />
      {(faqs ?? []).length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PricingView
        bundle={bundle}
        services={services ?? []}
        faqs={faqs ?? []}
        settings={settings ?? DEFAULT_SETTINGS}
      />
    </>
  );
};

export default PricingRoute;
