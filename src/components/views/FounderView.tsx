import Image from 'next/image';
import Link from 'next/link';

import EnquiryStep from '@/components/blocks/EnquiryStep';
import PageHero from '@/components/blocks/PageHero';
import { siteConfig } from '@/data/siteConfig';
import type { getSeoContext } from '@/components/seo/seoContent';
import portrait from '@/assets/img/hero/ab-hero-1.webp';
import { fillAt, tiltAt } from '@/components/blocks/Scrap';

const facts = [
  ['Based in', 'Hyderabad, India'],
  ['Founded', 'April 2026'],
  ['Works with', 'Small businesses in India, the UAE, US, UK, Canada and Singapore, remotely'],
  ['Leads', 'Every engagement directly'],
] as const;

export default function FounderView({ ctx }: { ctx: ReturnType<typeof getSeoContext> }) {
  const { page, parents } = ctx;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ctx.schemaJson }} />
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, ...parents.map((p) => ({ name: p.name, href: p.path })), { name: page.title }]}
        title={page.title}
        intro={page.intro}
        size="md"
        aside={
          <div className="grid gap-4">
            <figure className="relative rotate-2 bg-surface p-3 pb-4 shadow-card">
              <span aria-hidden="true" className="tape -top-3 left-10 -rotate-6" />
              <Image src={portrait} alt="Rahul Reddy Adelli" priority sizes="(max-width: 960px) 92vw, 520px" className="aspect-[7/6] w-full object-cover" />
            </figure>
            <dl className="mt-2 grid grid-cols-2 gap-3">
              {facts.map(([k, v], i) => (
                <div key={k} className="p-4 shadow-card" style={{ background: fillAt(i).tint, rotate: tiltAt(i) }}>
                  <dt className="mono-label text-micro text-text">{k}</dt>
                  <dd className="mt-1 text-sm text-ivory">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      <section aria-label="Profile" className="section pt-0">
        <div className="site-wrap grid gap-8 lg:gap-20 min-[1025px]:grid-cols-[260px_minmax(0,1fr)]">
          <nav aria-label="On this page" className="max-[1024px]:hidden min-[1025px]:sticky min-[1025px]:top-[calc(var(--header-h)+24px)] min-[1025px]:self-start">
            <div className="relative -rotate-1 bg-surface px-5 pb-4 pt-5 shadow-card">
              <span aria-hidden="true" className="tape -top-2.5 left-1/2 -ml-9 rotate-2" />
              <p className="mb-2 mono-label text-label text-text">On this page</p>
              <ol className="grid gap-1">
                {page.sections.map((s, i) => (
                  <li key={s.title}>
                    <a href={`#s-${i}`} className="block border-l-4 border-transparent py-1.5 pl-3 text-sm text-muted transition-colors hover:border-yellow hover:text-text">{s.title}</a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <div className="grid max-w-[760px] gap-10 lg:gap-16">
            {page.sections.map((s, i) => (
              <section key={s.title} id={`s-${i}`} aria-labelledby={`s-${i}-t`} className="scroll-mt-[calc(var(--header-h)+24px)]">
                <h2 id={`s-${i}-t`} className="heading-2">{s.title}</h2>
                <svg aria-hidden="true" viewBox="0 0 140 10" className="mt-2 block h-2.5 w-[120px]"><path d="M2 6 Q40 1 70 6 T138 4" fill="none" stroke={fillAt(i).bg} strokeWidth="3" strokeLinecap="round" /></svg>
                <div className="prose-studio mt-6">
                  {s.body.map((p) => <p key={p}>{p}</p>)}
                  {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                </div>
                {s.links && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {s.links.map((l) => (
                      <Link key={l.path} href={l.path} className="zig inline-flex min-h-11 items-center bg-surface-2 px-6 mono-label text-label text-text transition-colors hover:bg-yellow">{l.title}</Link>
                    ))}
                  </div>
                )}
              </section>
            ))}
            <p className="text-small text-muted">
              <a href={`mailto:${siteConfig.email}`} className="hover:text-ivory">{siteConfig.email}</a> · <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-ivory">Call {siteConfig.phoneDisplay}</a> · <a href={siteConfig.socialLinks.whatsapp} target="_blank" rel="noreferrer" className="hover:text-ivory">WhatsApp</a>
              {page.updatedAt && <> · Updated <time dateTime={page.updatedAt}>{page.updatedAt}</time></>}
            </p>
          </div>
        </div>
      </section>

      <EnquiryStep href="/contact?source=/about/rahul-reddy-adelli" />
    </>
  );
}
