import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ButtonLink } from '@/components/blocks/ButtonLink';
import Faq from '@/components/blocks/Faq';
import PageHero from '@/components/blocks/PageHero';
import ProjectPreview from '@/components/work/ProjectPreview';
import { hubHref } from '@/components/site/navigation';
import { hubPackages, hubPrices } from '@/content/countryHubs';
import { marketPages } from '@/content/marketPages';
import { getMarketService, marketHref, marketServiceParams } from '@/data/MarketConfig';
import { hubServiceSchema } from '@/data/MarketSeo';
import { buildBreadcrumbSchema, buildCanonicalUrl, buildOpenGraph, buildTwitterCard, schemaIds } from '@/data/siteConfig';

type Params = { params: Promise<{ service: string }> };
const panel = 'bento-surface rounded-[26px] border border-white/10 bg-surface p-6 shadow-card sm:p-8';

export function serviceRoute(code: string) {
  const hub = marketHref(code);
  const load = async ({ params }: Params) => {
    const entry = getMarketService(code, (await params).service);
    if (!entry || !marketPages[entry.slug]) notFound();
    const path = hub + '/' + entry.slug;
    return { ...entry, copy: marketPages[entry.slug], path, url: buildCanonicalUrl(path) };
  };

  return {
    generateStaticParams: () => marketServiceParams(code),
    generateMetadata: async (props: Params): Promise<Metadata> => {
      const { market, copy: { title, description }, url } = await load(props);
      return {
        title: { absolute: title }, description,
        alternates: { canonical: url },
        openGraph: { ...buildOpenGraph({ title, description, url }), locale: market.openGraphLocale },
        twitter: buildTwitterCard({ title, description }),
      };
    },
    Page: async (props: Params) => {
      const { market, packageKey, copy, path, url, slug } = await load(props);
      const pkg = hubPackages.find(item => item.key === packageKey)!;
      const price = hubPrices[code][packageKey];
      const contact = hubHref(path, '/contact');
      const crumbs = [
        { name: 'Home', path: '/' },
        { name: market.countryName, path: hub },
        { name: copy.heading, path },
      ];
      const schema = hubServiceSchema(code);
      const webPage = {
        '@context': 'https://schema.org', '@type': 'WebPage', '@id': url + '#webpage',
        name: copy.title, description: copy.description, url, inLanguage: market.hreflang,
        isPartOf: { '@id': schemaIds.website }, breadcrumb: { '@id': url + '#breadcrumb' },
        mainEntity: { '@id': url + '#service' },
      };
      const related = marketServiceParams(code).filter(item => item.service !== slug);
      const service = {
        ...schema, '@id': url + '#service', url, name: copy.heading, description: copy.description,
        areaServed: { '@type': code === 'us' ? 'Country' : 'City', name: copy.area },
        serviceType: copy.heading,
        offers: schema.offers.filter((_, index) => {
          const key = hubPackages[index].key;
          return key === packageKey || (copy.compareLanding && key === 'landing');
        }),
      };
      const action = pkg.monthly ? 'Get an SEO quote' : 'Get a website quote';
      return (
        <>
          {[webPage, buildBreadcrumbSchema(crumbs), service].map(node => (
            <script key={node['@id']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(node).replace(/</g, '\\u003c') }} />
          ))}
          <PageHero
            className="market-hero"
            title={copy.heading}
            crumbs={crumbs.map(({ name, path: href }) => ({ name, href: path === href ? undefined : href }))}
            intro={copy.intro}
            actions={<><ButtonLink href={contact}>{action}</ButtonLink><a href="#scope" className="text-sm text-muted hover:text-text">What’s included ↓</a></>}
            meta={`Work remotely with Rahul Reddy in Hyderabad, India. Get a written quote in ${code === 'us' ? 'USD' : 'AED'} before you pay.`}
            aside={
              <div className={panel}>
                <span className="pill-label">{pkg.monthly ? 'Local SEO' : pkg.title}</span>
                <p className="mt-5 flex flex-wrap items-baseline gap-2">
                  <strong className="heading-2 tabular-nums">{price}</strong>
                  <span className="text-muted">{pkg.monthly ? 'per month' : 'one time'}</span>
                </p>
                <ul className="my-5 divide-y divide-white/10 border-y border-white/10">
                  {pkg.includes.map(item => <li key={item} className="flex gap-3 py-3 text-sm"><span aria-hidden="true">✓</span>{item}</li>)}
                </ul>
                {copy.compareLanding && (
                  <Link href={`/contact?source=${path}&service=landing-page-basic`} className="flex min-h-11 items-center text-sm font-medium underline underline-offset-4">
                    Get a landing page quote for {hubPrices[code].landing} ↗
                  </Link>
                )}
                <Link href={hubHref(path, '/pricing')} className="inline-flex min-h-11 items-center text-sm font-medium hover:underline">
                  Compare all {code === 'us' ? 'US' : 'UAE'} packages ↗
                </Link>
              </div>
            }
          />
          <section id="scope" tabIndex={-1} aria-labelledby="scope-title" className="section">
            <div className="site-wrap grid gap-5 lg:grid-cols-[1.15fr_1fr] lg:items-start">
              <div className={panel}>
                <span className="pill-label">{pkg.monthly ? 'The first month' : 'Your website'}</span>
                <h2 id="scope-title" className="heading-2 mt-4 text-balance">{copy.scope}</h2>
                <ol className="mt-6 grid gap-5">
                  {copy.steps.map(([title, body], i) => (
                    <li key={title} className="flex gap-4 border-t border-white/10 pt-4">
                      <span aria-hidden="true" className="mono-label text-sm text-muted">0{i + 1}</span>
                      <div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{body}</p></div>
                    </li>
                  ))}
                </ol>
              </div>
              <figure className={panel}>
                <span className="pill-label">Illustrative example</span>
                <figcaption className="mt-4 text-2xl font-semibold">{copy.example}</figcaption>
                <dl className="my-5 divide-y divide-white/10 border-y border-white/10">
                  {copy.rows.map(([term, value]) => (
                    <div key={term} className="grid gap-1 py-4 text-sm sm:grid-cols-[2fr_3fr]">
                      <dt className="text-muted">{term}</dt><dd className="font-medium sm:text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-sm leading-relaxed text-muted">{copy.takeaway}</p>
              </figure>
            </div>
          </section>
          <section id="client-work" aria-labelledby="client-title" className="section site-wrap">
            <div className={panel + ' grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-10'}>
              <div>
                <span className="pill-label">Client work · India</span>
                <h2 id="client-title" className="heading-2 mt-4 text-balance">How ReelsXpress handles booking requests</h2>
                <p className="mt-4 leading-relaxed text-muted">A wedding and a birthday need different coverage. Rahul built the booking site and admin tools as a freelancer. Customers can select their city and occasion, compare packages, then choose a date and venue.</p>
                <h3 className="mt-5 border-t border-white/10 pt-5 font-semibold">How this could work for you</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{copy.application}</p>
                <Link href="/works" className="mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4">Explore Rahul’s work ↗</Link>
              </div>
              <div className="min-w-0"><ProjectPreview /></div>
            </div>
          </section>
          <Faq id="service-faq" title="Before you get a quote" items={copy.questions.map(([question, answer]) => ({ question, answer }))} />
          <section className="section site-wrap" aria-labelledby="brief-title">
            <div className={panel + ' text-center'}>
              <h2 id="brief-title" className="heading-2">Tell Rahul about your business</h2>
              <p className="mx-auto my-5 max-w-prose text-muted">{copy.brief}</p>
              <ButtonLink href={contact}>{action}</ButtonLink>
              <p className="mx-auto mt-4 max-w-prose text-sm text-muted">Your written quote covers scope, timing and payment terms. Sending a request is free. You keep ownership of your site and accounts.</p>
              <nav aria-label="Related services" className="mt-6 flex flex-wrap justify-center gap-x-6 border-t border-white/10 pt-3">
                {related.map(({ service }) => (
                  <Link key={service} href={hub + '/' + service} className="inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-4 hover:text-text">
                    {marketPages[service].heading}
                  </Link>
                ))}
              </nav>
            </div>
          </section>
        </>
      );
    },
  };
}
