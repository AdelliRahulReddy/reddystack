import Image from 'next/image';

import portrait from '@/assets/img/hero/ab-hero-1.jpg';
import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import Faq from '@/components/blocks/Faq';
import PageHero from '@/components/blocks/PageHero';
import SectionHead from '@/components/blocks/SectionHead';
import EnquiryJourney from '@/components/explain/EnquiryJourney';
import type { Market } from '@/data/MarketConfig';
import { marketServiceSchema } from '@/data/MarketSeo';
import { buildBreadcrumbSchema, buildFAQPageSchema } from '@/data/siteConfig';
import { getDb } from '@/lib/db';
import { approxLocal, formatMoney, parseFxRates } from '@/lib/money';
import { listActiveServices } from '@/lib/services';
import { DEFAULT_SETTINGS, getSettings } from '@/lib/settings';
import { buildWhatsAppLink, formatPhone } from '@/lib/whatsapp';

const json = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });

/**
 * Country page for aesthetic, skin and cosmetic dental clinics. Copy is
 * per country (src/data/ClinicMarkets.ts); the USD packages and the local
 * currency rates come from the database, so Admin edits show here too.
 * Prebuilt as static HTML and rebuilt when Admin saves.
 */
export default async function MarketLandingPage({ market }: { market: Market }) {
  const db = await getDb();
  const [packages, settings] = await Promise.all([listActiveServices(db, 'USD'), getSettings(db)]);
  const { whatsapp_number: whatsapp } = settings ?? DEFAULT_SETTINGS;
  const rates = parseFxRates((settings ?? DEFAULT_SETTINGS).fx_rates);

  const waHref = buildWhatsAppLink(whatsapp, `Hi Rahul, I run a clinic in ${market.name} and want more patient enquiries.`);
  const callHref = `tel:+${whatsapp}`;
  const contactHref = `/contact?source=${market.href}`;
  const setup = packages?.find((p) => p.billing_type === 'one_time');
  const monthly = packages
    ?.filter((p) => p.billing_type === 'monthly')
    .sort((a, b) => a.base_price - b.base_price)[0];

  const schemas = [
    marketServiceSchema(
      market,
      (packages ?? []).map((p) => ({ name: p.name, price: p.base_price, monthly: p.billing_type === 'monthly' })),
    ),
    buildFAQPageSchema(market.faqs, market.href),
    buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: market.name, path: market.href },
    ]),
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={json(schema)} />
      ))}

      <PageHero
        size="lg"
        title={market.h1}
        crumbs={[{ name: 'Home', href: '/' }, { name: market.name }]}
        intro={market.intro}
        actions={
          <>
            <ButtonLink href={waHref} target="_blank" rel="noreferrer">Chat on WhatsApp</ButtonLink>
            <TextLink href={callHref}>Call {formatPhone(whatsapp)}</TextLink>
            <TextLink href="#prices">See prices</TextLink>
          </>
        }
        aside={
          <div className="card-soft p-6 lg:p-8">
            <p className="pill-label">{market.name} clinics</p>
            <p className="mt-4 text-text">{market.contactNote}</p>
            {setup && (
              <p className="mt-6 border-t border-line pt-6 text-text">
                <span className="font-semibold">Setup {formatMoney(setup.base_price, 'USD')}</span>
                {monthly && <>, then from <span className="font-semibold">{formatMoney(monthly.base_price, 'USD')} a month</span></>}
                <span className="mt-1 block text-small text-muted">
                  {[approxLocal(setup.base_price, market.currency, rates), monthly && approxLocal(monthly.base_price, market.currency, rates)]
                    .filter(Boolean)
                    .map((v) => `about ${v}`)
                    .join(' and ')}
                  . No lock-in.
                </span>
              </p>
            )}
            <p className="mt-6 border-t border-line pt-6 text-small text-muted">For clinics in {market.cities.join(', ')}.</p>
          </div>
        }
      />

      <section aria-labelledby="market-problems" className="section bg-surface">
        <div className="site-wrap">
          <SectionHead id="market-problems" title={`Where clinic enquiries get lost in ${market.name}`} />
          <ul className="grid gap-4 min-[860px]:grid-cols-3">
            {market.problems.map((item) => (
              <li key={item.title} className="card-soft p-6">
                <h3 className="heading-6">{item.title}</h3>
                <p className="mt-2 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how" aria-labelledby="market-plan" className="section scroll-mt-[calc(var(--header-h)+8px)]">
        <div className="site-wrap">
          <SectionHead id="market-plan" title="What we set up for your clinic" />
          <ul className="grid gap-4 min-[860px]:grid-cols-3">
            {market.plan.map((item) => (
              <li key={item.title} className="card-soft p-6">
                <h3 className="heading-6">{item.title}</h3>
                <p className="mt-2 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <EnquiryJourney />
          </div>
        </div>
      </section>

      <section id="prices" aria-labelledby="market-prices" className="section bg-surface scroll-mt-[calc(var(--header-h)+8px)]">
        <div className="site-wrap">
          <SectionHead
            id="market-prices"
            title="Fixed prices in US dollars"
            intro={`No lock-in: stop any month. Your clinic pays ad spend directly to Meta, never through us. Figures in ${market.currency} are approximate and only for reference.`}
          />
          {packages && packages.length > 0 ? (
            <ul className="grid gap-4 min-[860px]:grid-cols-3">
              {packages.map((p) => {
                const local = approxLocal(p.base_price, market.currency, rates);
                const includes = p.includes.split('|').map((s) => s.trim()).filter(Boolean);
                return (
                  <li key={p.id} className="card-soft flex flex-col p-6">
                    <h3 className="heading-5">{p.name}</h3>
                    <p className="mt-2 text-muted">{p.description}</p>
                    <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                      <span className="heading-3 tabular-nums text-text">{formatMoney(p.base_price, 'USD')}</span>
                      <span className="text-small text-muted">{p.billing_type === 'monthly' ? 'per month' : 'one time'}</span>
                    </p>
                    {local && <p className="mt-1 text-small text-muted">About {local}</p>}
                    {includes.length > 0 && (
                      <ul className="mt-6 grid gap-2 text-small text-text">
                        {includes.map((line) => (
                          <li key={line} className="flex gap-2">
                            <span aria-hidden="true" className="text-action-text">✓</span>
                            {line}
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="card-soft p-6 text-muted">
              Prices are being updated. <TextLink href={waHref} external>Ask on WhatsApp</TextLink> and Rahul replies with the exact figure.
            </p>
          )}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={waHref} target="_blank" rel="noreferrer">Chat on WhatsApp</ButtonLink>
            <TextLink href={contactHref}>Or send the enquiry form</TextLink>
          </div>
        </div>
      </section>

      <section aria-labelledby="market-local" className="section">
        <div className="site-wrap">
          <SectionHead id="market-local" title={`Built for how ${market.name} works`} />
          <ul className="grid gap-4 min-[860px]:grid-cols-3">
            {market.localNotes.map((item) => (
              <li key={item.title} className="card-soft p-6">
                <h3 className="heading-6">{item.title}</h3>
                <p className="mt-2 text-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="market-founder" className="section bg-surface">
        <div className="site-wrap grid items-center gap-10 min-[860px]:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]">
          <Image
            src={portrait}
            alt="Rahul Reddy Adelli, founder of ReddyStack"
            sizes="(max-width: 860px) 90vw, 380px"
            className="aspect-[5/6] w-full max-w-[380px] rounded-[var(--radius-panel)] object-cover object-[center_25%] shadow-card"
          />
          <div>
            <h2 id="market-founder" className="heading-2">You talk to the person who does the work.</h2>
            <p className="mt-4 max-w-[52ch] text-muted">
              Rahul Reddy runs ReddyStack from Hyderabad, India. The person who quotes your clinic is the person who
              builds the page and runs the ads. Your ad account and page stay in your clinic&apos;s name.
            </p>
            <div className="mt-8"><TextLink href="/about">More about Rahul</TextLink></div>
          </div>
        </div>
      </section>

      <Faq items={market.faqs} id="market-faq" title={`Questions from clinics in ${market.name}`} whatsappHref={waHref} />
      <EnquiryStep
        href={contactHref}
        id="market-cta"
        title="Get your clinic plan in one reply"
        body="Tell us about your clinic and the treatments you want to fill. Rahul replies with what fits and the exact price."
      />
    </>
  );
}
