import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import Faq from '@/components/blocks/Faq';
import LineIcon from '@/components/blocks/LineIcon';
import PageHero from '@/components/blocks/PageHero';
import heroScene from '@/assets/img/home/hero.webp';
import SectionHead from '@/components/blocks/SectionHead';
import WorkShowcase from '@/components/work/WorkShowcase';
import { hubCopy, hubServiceCopy } from '@/content/countryHubs';
import { getMarketPlan, marketHref } from '@/data/MarketConfig';
import { hubServiceSchema } from '@/data/MarketSeo';
import { buildBreadcrumbSchema, buildFAQPageSchema } from '@/data/siteConfig';
import { getDb } from '@/lib/db';
import { DEFAULT_SETTINGS, getSettings } from '@/lib/settings';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { groupWorksByType, listVisibleWorks } from '@/lib/works';

const json = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });

const hubSteps = [
  { title: 'Tell us what you need', body: 'Send the short form or a WhatsApp message. Rahul replies with a plan and a fixed quote in US dollars.' },
  { title: 'We build and set it up', body: 'Written updates as the work moves, and you review it at agreed points. No daily calls.' },
  { title: 'Enquiries reach you', body: 'Forms, chats and calls arrive on your phone or inbox, each tagged with the page and campaign behind it.' },
];

/**
 * Country hub (/ae, /uk, /sg; 2026-12-03, replacing the clinic pages): the
 * services offered there (MarketConfig), how we work from India, labelled
 * proof, FAQ and a quote request. No prices: every quote is written per job.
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
  const services = market.services.flatMap((s) => (s.slug in hubServiceCopy ? [{ slug: s.slug, ...hubServiceCopy[s.slug as keyof typeof hubServiceCopy] }] : []));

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

      <section aria-labelledby="hub-services" className="section">
        <div className="site-wrap">
          <SectionHead id="hub-services" eyebrow="What we do" title={`What we offer in ${copy.place}`} intro="Pick one or combine them. Every quote is fixed and written before work starts." />
          <ul className="grid gap-4 min-[860px]:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug} className="card-soft flex flex-col p-6">
                <h3 className="heading-6">{s.title}</h3>
                <p className="mt-2 flex-1 body-3 text-muted">{s.body}</p>
                <ul className="mt-6 grid gap-2 border-t border-edge pt-4 body-5 text-text">
                  {s.includes.map((line) => (
                    <li key={line} className="flex gap-2">
                      <LineIcon name="check" className="mt-0.5 size-4 flex-none text-action-text" />
                      {line}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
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
        title="Get a fixed quote in one reply"
        body={`Tell us about your business in ${copy.place} and what you need. Rahul replies with what fits and a fixed price in US dollars. No paid work starts.`}
        label="Request a quote"
      />
    </>
  );
}
