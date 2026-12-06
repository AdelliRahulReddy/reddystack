import Link from 'next/link';

import EnquiryStep from '@/components/blocks/EnquiryStep';
import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import PageHero from '@/components/blocks/PageHero';
import { getSeoPage } from '@/data/SeoPagesData';
import { getServiceDetail } from '@/data/ServiceDetailData';
import type { getSeoContext } from '@/components/seo/seoContent';
import { fillAt, TapedCard } from '@/components/blocks/Scrap';

// Topic hub → the service it supports.
export const hubService: Record<string, string> = {
  'meta-ads': 'meta-ads',
  'google-ads': 'google-ads',
  'ad-creatives': 'ad-creatives',
  'ugc-videos': 'ugc-videos',
  'website-development': 'seo-websites',
  'seo-local-seo': 'seo-local-seo',
};

export default function HubView({ ctx }: { ctx: ReturnType<typeof getSeoContext> }) {
  const { page, parents } = ctx;
  const key = page.path.split('/')[2];
  const service = getServiceDetail(hubService[key] ?? '');
  const guideSections = page.sections.filter((s) => s.links?.some((l) => l.path.startsWith(page.path + '/')));
  const otherSections = page.sections.filter((s) => !guideSections.includes(s));
  const guides = guideSections.flatMap((s) => s.links ?? []);
  const contactParams = new URLSearchParams({ ...(service ? { service: service.contactService || service.slug } : {}), source: page.path });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ctx.schemaJson }} />
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, ...parents.map((p) => ({ name: p.name, href: p.path })), { name: page.title }]}
        title={page.title}
        intro={page.intro}
        meta={`${page.subtitle}. ${guides.length} guides.`}
        actions={
          <>
            <ButtonLink href={`/contact?${contactParams}`}>Get a price for this</ButtonLink>
            <TextLink href="#guides">Browse the guides</TextLink>
          </>
        }
      />

      <section id="guides" aria-labelledby="guides-title" className="section pt-0 scroll-mt-[calc(var(--header-h)+16px)]">
        <div className="site-wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="tag-box">guides</p>
              <h2 id="guides-title" className="mt-4 heading-2">Start with the problem you can see</h2>
            </div>
            <form action="/blog" method="get" role="search" className="flex w-full max-w-[360px] items-center gap-2 border-2 border-text bg-surface p-1.5 pl-4">
              <label htmlFor="hub-q" className="sr-only">Search all guides</label>
              <input id="hub-q" type="search" name="q" placeholder="Search all guides" maxLength={120} className="min-w-0 flex-1 bg-transparent text-sm text-text placeholder:text-muted focus:outline-none" />
              <button type="submit" className="min-h-10 bg-action px-4 mono-label text-xs text-action-ink hover:bg-[#262626]">Search</button>
            </form>
          </div>
          <ul className="grid gap-4 min-[761px]:grid-cols-2">
            {guides.map((g, i) => {
              const guide = getSeoPage(g.path);
              return (
                <li key={g.path}>
                  <Link href={g.path} className="block h-full bg-surface p-6 shadow-card transition-colors hover:bg-note" style={{ borderLeft: `4px solid ${fillAt(i).bg}` }}>
                    <span className="block font-display text-xl font-bold leading-snug text-text">{g.title}</span>
                    {guide && <span className="mt-1 line-clamp-2 block text-sm text-muted">{guide.description}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
          {service && <p className="mt-8 text-muted">Want it done for you? <TextLink href={service.path}>See the {service.title} service</TextLink></p>}
        </div>
      </section>

      {otherSections.length > 0 && (
        <section aria-label="How to use these guides" className="section pt-0">
          <div className="site-wrap grid gap-8 min-[961px]:grid-cols-2">
            {otherSections.map((s, i) => (
              <TapedCard key={s.title} className={`p-6 pt-8 lg:p-10 ${i % 2 ? 'rotate-1' : '-rotate-1'}`}>
                <h2 className="font-display text-[26px] font-bold leading-tight tracking-[-0.02em]">{s.title}</h2>
                <div className="prose-studio mt-6 text-base">
                  {s.body.map((p) => <p key={p}>{p}</p>)}
                  {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                </div>
                {s.links && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.links.map((l) => <Link key={l.path} href={l.path} className="zig inline-flex min-h-11 items-center bg-surface-2 px-6 mono-label text-[11px] text-text transition-colors hover:bg-yellow">{l.title}</Link>)}
                  </div>
                )}
              </TapedCard>
            ))}
          </div>
        </section>
      )}

      <EnquiryStep
        href={`/contact?${contactParams}`}
        title="Rather have Rahul look at it?"
        label="Get a price for this"
        body="Send the problem you can see, what you have tried and the outcome you need. The first reply says what should be checked first."
      />
    </>
  );
}
