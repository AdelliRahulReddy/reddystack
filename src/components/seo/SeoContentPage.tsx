import ArticleView from '@/components/views/ArticleView';
import FounderView from '@/components/views/FounderView';
import HubView, { hubService } from '@/components/views/HubView';
import { getServiceDetail } from '@/data/ServiceDetailData';
import { loadActiveServices } from '@/lib/pricedIntentPage';
import { fillPriceText } from '@/lib/priceText';
import { getSeoContext, seoContentMetadata } from './seoContent';

export { seoContentMetadata };

const hasPriceToken = (value: unknown) => /\{(price|delivery):/.test(JSON.stringify(value));

/** Renders an entry from seo-pages.json with the view for its kind (guide, hub or profile). */
export default async function SeoContentPage({ path }: { path: string }) {
  const ctx = getSeoContext(path);
  const { page, parents, relatedGuides } = ctx;

  if (page.kind === 'profile') return <FounderView ctx={ctx} />;
  if (page.kind === 'hub') return <HubView ctx={ctx} />;

  // Only guides that use {price:slug} or {delivery:slug} touch the price list; metadata and schema never carry tokens.
  const body = { intro: page.intro, sections: page.sections };
  const { intro, sections } = hasPriceToken(body) ? fillPriceText(body, await loadActiveServices()) : body;

  const hub = parents[parents.length - 1];
  const service = getServiceDetail(hubService[page.parent.split('/')[2] ?? ''] ?? '');
  const serviceSlug = page.cta?.service ?? (service ? service.contactService || service.slug : '');
  const contactParams = new URLSearchParams({ ...(serviceSlug ? { service: serviceSlug } : {}), source: path });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ctx.schemaJson }} />
      <ArticleView
        article={{
          title: page.title,
          label: hub?.name ?? 'Insights',
          intro,
          crumbs: [{ name: 'Home', href: '/' }, ...parents.map((p) => ({ name: p.name, href: p.path })), { name: page.title }],
          byline: page.kind === 'guide',
          publishedAt: page.publishedAt,
          updatedAt: page.updatedAt,
          sections,
          related: relatedGuides.map((g) => ({ title: g.title, path: g.path, note: g.description })),
          relatedService: service ? { title: service.title, path: service.path } : undefined,
          cta: {
            href: `/contact?${contactParams}`,
            title: page.cta?.title ?? 'Want a second pair of eyes on it?',
            body: page.cta?.body ?? 'Send what you are seeing and what you have already checked. Rahul will say what to look at first, and what it would cost.',
            label: page.cta?.label,
          },
        }}
      />
    </>
  );
}
