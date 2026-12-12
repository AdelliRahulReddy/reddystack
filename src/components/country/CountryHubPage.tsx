import HomeView from '@/components/views/HomeView';
import { hubCopy } from '@/content/countryHubs';
import { getMarketPlan, marketHref } from '@/data/MarketConfig';
import { hubServiceSchema } from '@/data/MarketSeo';
import { buildBreadcrumbSchema, buildFAQPageSchema } from '@/data/siteConfig';
import { getDb } from '@/lib/db';
import { DEFAULT_SETTINGS, getSettings } from '@/lib/settings';
import { groupWorksByType, listVisibleWorks } from '@/lib/works';

const json = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });

export default async function CountryHubPage({ code }: { code: string }) {
  const market = getMarketPlan(code)!;
  const copy = hubCopy[code];
  const path = marketHref(code);
  const db = await getDb();
  const [works, settings] = await Promise.all([listVisibleWorks(db), getSettings(db)]);
  const schemas = [
    hubServiceSchema(code),
    buildFAQPageSchema(copy.faqs, path),
    buildBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: market.countryName, path }]),
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={json(schema)} />
      ))}

      <HomeView
        variant="country"
        countryCode={code}
        works={groupWorksByType(works ?? [])}
        settings={settings ?? DEFAULT_SETTINGS}
      />
    </>
  );
}
