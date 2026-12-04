import Link from 'next/link';

import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import Faq from '@/components/blocks/Faq';
import LineIcon from '@/components/blocks/LineIcon';
import PageHero from '@/components/blocks/PageHero';
import heroScene from '@/assets/img/home/hero.webp';
import SectionHead from '@/components/blocks/SectionHead';
import WorkShowcase from '@/components/work/WorkShowcase';
import { hubCopy, hubPackages, hubPrices } from '@/content/countryHubs';
import { getMarketPlan, marketHref } from '@/data/MarketConfig';
import { hubServiceSchema } from '@/data/MarketSeo';
import { buildBreadcrumbSchema, buildFAQPageSchema } from '@/data/siteConfig';
import { getDb } from '@/lib/db';
import { DEFAULT_SETTINGS, getSettings } from '@/lib/settings';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { groupWorksByType, listVisibleWorks } from '@/lib/works';

const json = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });

const hubSteps = [
  { title: 'Tell us what you need', body: 'Send the short form or a WhatsApp message. Rahul replies with a plan and a fixed price.' },
  { title: 'We build and set it up', body: 'Written updates as the work moves, and you review it at agreed points. No daily calls.' },
  { title: 'Enquiries reach you', body: 'Forms, chats and calls arrive on your phone or inbox, each tagged with the page and campaign behind it.' },
];

/**
 * Country hub (/ae, /us, /uk, /ca, /sg): the four priced packages in local currency
 * (owner's list 2026-12-04, countryHubs.ts), local notes, how we work from India,
 * labelled proof, FAQ and a quote request. Anything else is a custom quote.
 * Server-rendered; nothing fades in.
 */
export default async function CountryHubPage({ code }: { code: string }) {
  const market = getMarketPlan(code)!;
  const copy = hubCopy[code];
  const path = marketHref(code);
  const db = await getDb();
  const [works, settings] = await Promise.all([listVisibleWorks(db), getSettings(db)]);
  const whatsapp = (settings ?? DEFAULT_SETTINGS).whatsapp_number;
  const waHref = buildWhatsAppLink(whatsapp, `Hi Rahul, I run a business in ${copy.place} and want a quote.`);
  const quoteHref = `/contact?source=${path}`;
  const prices = hubPrices[code];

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

      <PageHero
        size="lg"
        title={copy.h1}
        crumbs={[{ name: 'Home', href: '/' }, { name: market.countryName }]}
        intro={copy.intro}
        actions={
          <>
            <ButtonLink href={quoteHref}>Request a quote</ButtonLink>
            <TextLink href={waHref} external>Chat on WhatsApp</TextLink>
          </>
        }
        scene={{ src: heroScene, alt: 'A small shop with a laptop showing its website and a phone receiving customer messages' }}
        aside={
          <div className="card-soft p-6 lg:p-8">
            <p className="pill-label">Working with {copy.place}</p>
            <p className="mt-4 text-text">{copy.facts}</p>
          </div>
        }
      />

      <section aria-labelledby="hub-prices" className="section">
        <div className="site-wrap">
          <SectionHead id="hub-prices" eyebrow="Prices" title={`Simple prices in ${copy.currencyName}`} intro="Pick one or combine them. Every price is fixed in writing before work starts." />
          <ul className="grid gap-4 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
            {hubPackages.map((p) => (
              <li key={p.key} className="card-soft flex flex-col p-6">
                <h3 className="heading-6">{p.title}</h3>
                <p className="mt-2 body-3 text-muted min-[700px]:min-h-[3lh]">{p.body}</p>
                <p className="mt-6">
                  <span className="heading-3 tabular-nums">{prices[p.key]}</span>{' '}
                  <span className="body-6 text-muted">{p.monthly ? 'a month' : 'one time'}</span>
                </p>
                <ul className="mt-6 grid flex-1 content-start gap-2 border-t border-edge pt-4 body-5 text-text">
                  {p.includes.map((line) => (
                    <li key={line} className="flex gap-2">
                      <LineIcon name="check" className="mt-0.5 size-4 flex-none text-action-text" />
                      {line}
                    </li>
                  ))}
                </ul>
                {p.note && <p className="mt-4 body-6 text-muted">{p.note}</p>}
                <Link href={`${quoteHref}&service=${p.service}`} className="mt-6 inline-flex items-center gap-1.5 body-5 text-action-text hover:underline">
                  {p.cta} <LineIcon name="arrowRight" className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid gap-4 min-[860px]:grid-cols-2">
            <div className="flex items-start gap-4 rounded-3xl bg-surface-2 p-6">
              <span aria-hidden="true" className="grid size-12 flex-none place-items-center rounded-xl bg-surface text-action-text"><LineIcon name="bell" className="size-6" /></span>
              <div>
                <h3 className="heading-6">Free with every website</h3>
                <p className="mt-1 body-6 text-muted">WhatsApp, call and form buttons, and every enquiry sent to your phone with the page it came from.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-3xl bg-surface-2 p-6">
              <span aria-hidden="true" className="grid size-12 flex-none place-items-center rounded-xl bg-surface text-action-text"><LineIcon name="message" className="size-6" /></span>
              <div>
                <h3 className="heading-6">Need something else?</h3>
                <p className="mt-1 body-6 text-muted">Automations, a content dashboard, bookings or anything else get a fixed custom quote.</p>
                <Link href={quoteHref} className="mt-3 inline-flex items-center gap-1.5 body-5 text-action-text hover:underline">
                  Ask for a custom quote <LineIcon name="arrowRight" className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="hub-local" className="section bg-surface-2">
        <div className="site-wrap">
          <SectionHead id="hub-local" eyebrow={market.countryName} title="Set up for where your customers search" />
          <ul className="grid gap-4 min-[860px]:grid-cols-3">
            {copy.localNotes.map((n) => (
              <li key={n.title} className="card-soft p-6">
                <h3 className="heading-6">{n.title}</h3>
                <p className="mt-2 body-3 text-muted">{n.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="hub-how" className="section">
        <div className="site-wrap">
          <SectionHead id="hub-how" eyebrow="How it works" title="Three steps from first message to first enquiry" />
          <ol className="grid gap-4 min-[860px]:grid-cols-3">
            {hubSteps.map((step, i) => (
              <li key={step.title} className="card-soft p-6 lg:p-8">
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-xl bg-action heading-6 tabular-nums text-action-ink">{i + 1}</span>
                <h3 className="mt-6 heading-6">{step.title}</h3>
                <p className="mt-2 body-3 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8"><TextLink href="/process">How a project runs, step by step</TextLink></p>
        </div>
      </section>

      <section aria-labelledby="hub-proof" className="section">
        <div className="site-wrap">
          <SectionHead id="hub-proof" eyebrow="Proof" title="Real projects, honestly labelled" intro={`Client work and our own projects, always labelled. None of it is from ${copy.place} yet.`} />
          <WorkShowcase works={groupWorksByType(works ?? [])} />
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <TextLink href="/works">See all work</TextLink>
            <TextLink href="/about">About Rahul</TextLink>
          </p>
        </div>
      </section>

      <Faq items={copy.faqs} id="hub-faq" title={`Questions from businesses in ${copy.place}`} whatsappHref={waHref} />
      <EnquiryStep
        href={quoteHref}
        id="hub-cta"
        title="Get a fixed price in one reply"
        body={`Tell us about your business in ${copy.place} and what you need. Rahul replies with what fits and a fixed price in ${copy.currencyName}. No paid work starts.`}
        label="Request a quote"
      />
    </>
  );
}
