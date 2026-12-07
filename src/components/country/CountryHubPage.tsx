import Link from 'next/link';

import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import Faq from '@/components/blocks/Faq';
import LineIcon from '@/components/blocks/LineIcon';
import PageHero from '@/components/blocks/PageHero';
import heroScene from '@/assets/img/home/hero.webp';
import SectionHead from '@/components/blocks/SectionHead';
import { AccentCard, StepNotes, TapedCard, TickList, tiltAt } from '@/components/blocks/Scrap';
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
  const emailFirst = ['us', 'uk', 'ca'].includes(code);
  const firstMessage = emailFirst ? 'Send the short form with your email address. No local phone number needed.' : 'Send the short form or start a WhatsApp chat.';
  const steps = [{ title: 'Tell us what you need', body: `${firstMessage} Rahul reviews the brief and replies with the next step.` }, ...hubSteps];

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
            {emailFirst ? <TextLink href={`mailto:${(settings ?? DEFAULT_SETTINGS).email}`}>Email Rahul</TextLink> : <TextLink href={waHref} external>Chat on WhatsApp</TextLink>}
          </>
        }
        scene={{ src: heroScene, alt: 'A small shop with a laptop showing its website and a phone receiving customer messages' }}
        aside={
          <div className="note relative -rotate-2 p-6 lg:p-7">
            <span aria-hidden="true" className="tape tape-blue -top-2.5 left-1/2 -ml-9 rotate-2" />
            <p className="pill-label">Working with {copy.place}</p>
            <p className="mt-4 text-text">{copy.facts}</p>
          </div>
        }
      />

      <section aria-labelledby="hub-prices" className="section">
        <div className="site-wrap">
          <SectionHead id="hub-prices" eyebrow="Prices" title={`Simple prices in ${copy.currencyName}`} intro="Pick one or combine them. Every price is fixed in writing before work starts." />
          <ul className="grid gap-x-6 gap-y-10 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
            {hubPackages.map((p, i) => (
              <AccentCard key={p.key} as="li" fill={i} tilt={tiltAt(i)} label={p.monthly ? 'Monthly' : 'One time'} bodyClassName="p-6 sm:p-6">
                <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 body-3 text-muted min-[700px]:min-h-[3lh]">{p.body}</p>
                <p className="mt-6">
                  <span className="heading-3 tabular-nums">{prices[p.key]}</span>{' '}
                  <span className="mono-label text-label text-muted">{p.monthly ? 'a month' : 'one time'}</span>
                </p>
                <TickList items={p.includes} className="rule-dash mt-6 flex-1 content-start gap-2 pt-4 body-5" />
                {p.note && <p className="mt-4 body-6 text-muted">{p.note}</p>}
                <Link href={`${quoteHref}&service=${p.service}`} className="mt-6 inline-flex min-h-11 items-center gap-1.5 mono-label text-xs text-text hover:text-action-text">
                  {p.cta} <LineIcon name="arrowRight" className="size-4" />
                </Link>
              </AccentCard>
            ))}
          </ul>
          <div className="mt-10 grid gap-6 min-[860px]:grid-cols-2">
            <div className="flex -rotate-1 items-start gap-4 bg-mint p-6 shadow-card">
              <span aria-hidden="true" className="icon-tile [--tile:#fff]"><LineIcon name="bell" className="size-6" /></span>
              <div>
                <h3 className="heading-6">Free with every website</h3>
                <p className="mt-1 body-6 text-muted">WhatsApp, call and form buttons, and every enquiry sent to your phone with the page it came from.</p>
              </div>
            </div>
            <div className="flex rotate-1 items-start gap-4 bg-sky p-6 shadow-card">
              <span aria-hidden="true" className="icon-tile [--tile:#fff]"><LineIcon name="message" className="size-6" /></span>
              <div>
                <h3 className="heading-6">Need something else?</h3>
                <p className="mt-1 body-6 text-muted">Automations, a content dashboard, bookings or anything else get a fixed custom quote.</p>
                <Link href={quoteHref} className="mt-3 inline-flex min-h-11 items-center gap-1.5 mono-label text-xs text-text underline underline-offset-4">
                  Ask for a custom quote <LineIcon name="arrowRight" className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="hub-local" className="section">
        <div className="site-wrap">
          <SectionHead id="hub-local" eyebrow={market.countryName} title={copy.localHeading} />
          <ul className="grid gap-8 min-[860px]:grid-cols-3">
            {copy.localNotes.map((n, i) => (
              <TapedCard key={n.title} as="li" className={`p-6 pt-7 ${i % 2 ? 'rotate-1' : '-rotate-1'}`}>
                <h3 className="font-display text-title font-bold leading-tight tracking-[-0.015em]">{n.title}</h3>
                <p className="mt-2 body-3 text-muted">{n.body}</p>
              </TapedCard>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="hub-how" className="section">
        <div className="site-wrap">
          <SectionHead id="hub-how" eyebrow="How it works" title="Three steps from first message to first enquiry" />
          <StepNotes steps={steps} />
          <p className="mt-10 text-center"><TextLink href="/process">How a project runs, step by step</TextLink></p>
        </div>
      </section>

      <section aria-labelledby="hub-proof" className="section">
        <div className="site-wrap">
          <SectionHead id="hub-proof" eyebrow="Proof" title="Real projects, honestly labelled" intro={copy.proofIntro} />
          <WorkShowcase works={groupWorksByType(works ?? [])} />
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            <TextLink href="/works">See all work</TextLink>
            <TextLink href="/about">About Rahul</TextLink>
          </p>
        </div>
      </section>

      <Faq items={copy.faqs} id="hub-faq" title={`Questions from businesses in ${copy.place}`} whatsappHref={emailFirst ? undefined : waHref} />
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
