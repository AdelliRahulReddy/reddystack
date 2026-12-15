import type { Metadata } from 'next';
import Link from 'next/link';

import PageHero from '@/components/blocks/PageHero';
import ContentUnavailable from '@/components/blocks/ContentUnavailable';
import { listBundles } from '@/lib/bundles';
import { planLabel } from '@/content/plainOffer';
import CalculatorView from '@/components/views/CalculatorView';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/data/siteConfig';
import { listActiveServices, listServiceOptions } from '@/lib/services';
import { getSettings } from '@/lib/settings';
import { getDb } from '@/lib/db';

export const metadata: Metadata = buildPageMetadata('calculator');

const CalculatorPage = async ({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) => {
  const params = await searchParams;
  const initialPick = typeof params.pick === 'string' && /^[a-z0-9-]{1,80}$/.test(params.pick) ? params.pick : '';
  const client = await getDb();
  const [bundles, services, options, settings] = await Promise.all([
    listBundles(client),
    listActiveServices(client),
    listServiceOptions(client),
    getSettings(client),
  ]);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Calculator', path: '/calculator' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageHero
        title="Work out your price"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Calculator' }]}
        intro={<>A website price calculator for India: select services to see one-time and monthly costs in rupees. No contact details needed to calculate. Want to compare first? <Link href="/pricing" className="underline underline-offset-4">Compare the packages</Link> or read <Link href="/how-much-does-a-website-cost-in-india" className="underline underline-offset-4">what a website costs in the first year</Link>. Outside India? <Link href="/#local-pricing" className="underline underline-offset-4">See prices in your currency</Link> on your country page.</>}
      />
      {services && options && settings ? (
        <CalculatorView bundles={(bundles ?? []).map((b) => ({ ...b, name: planLabel }))} services={services} options={options} settings={settings} initialPick={initialPick} />
      ) : (
        <ContentUnavailable />
      )}
    </>
  );
};

export default CalculatorPage;
