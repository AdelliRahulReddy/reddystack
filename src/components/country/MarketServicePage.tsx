import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import EnquiryStep from '@/components/blocks/EnquiryStep';
import PageHero from '@/components/blocks/PageHero';
import { getMarketService, marketHref, marketServiceParams } from '@/data/MarketConfig';
import { buildBreadcrumbSchema, buildCanonicalUrl } from '@/data/siteConfig';

type Params = { params: Promise<{ service: string }> };

/**
 * Shared /<country>/<service> template. Each published hub has a two-line
 * route file using it, with `dynamicParams = false`: only pairs marked
 * `page: true` in MarketConfig are built, every other pair is a 404.
 * shortcut: no pair is marked yet, so this renders only a heading and a quote step; write real copy before setting a pair's `page: true`.
 */
export function serviceRoute(code: string) {
  const load = async ({ params }: Params) => {
    const entry = getMarketService(code, (await params).service);
    if (!entry) notFound();
    return entry;
  };
  return {
    generateStaticParams: () => marketServiceParams(code),
    generateMetadata: async (props: Params): Promise<Metadata> => {
      const entry = await load(props);
      const path = `${marketHref(code)}/${entry.slug}`;
      return {
        title: `${entry.name} in ${entry.market.countryName} | ReddyStack`,
        alternates: { canonical: buildCanonicalUrl(path) },
      };
    },
    Page: async (props: Params) => {
      const entry = await load(props);
      const hub = marketHref(code);
      const path = `${hub}/${entry.slug}`;
      const crumbs = buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: entry.market.countryName, path: hub },
        { name: entry.name, path },
      ]);
      return (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs).replace(/</g, '\\u003c') }} />
          <PageHero
            title={`${entry.name} in ${entry.market.countryName}`}
            crumbs={[{ name: 'Home', href: '/' }, { name: entry.market.countryName, href: hub }, { name: entry.name }]}
          />
          <EnquiryStep href={`/contact?source=${path}`} label="Request a quote" />
        </>
      );
    },
  };
}
