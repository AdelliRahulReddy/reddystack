import Image from 'next/image';
import Link from 'next/link';

import portrait from '@/assets/img/hero/ab-hero-1.jpg';
import { clientResults, defaultFaqs, globalFaqs, hero, homeServices, howSteps, indiaHero, tagline } from '@/content/plainOffer';
import { marketHref, markets, publishedHubs } from '@/data/MarketConfig';
import type { AppSettings, Bundle, Faq, Service } from '@/types/database';
import type { WorkGroups } from '@/lib/works';
import { formatInr } from '@/lib/money';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { TextLink } from '@/components/blocks/ButtonLink';
import FaqBlock from '@/components/blocks/Faq';
import LineIcon from '@/components/blocks/LineIcon';
import SectionHead from '@/components/blocks/SectionHead';
import HomeHero from '@/components/home/HomeHero';
import TaglineReveal from '@/components/home/TaglineReveal';
import OfferSection from '@/components/offer/OfferSection';
import WorkShowcase from '@/components/work/WorkShowcase';
import HomeEnquiryForm from './HomeEnquiryForm';

type Props = {
  bundle: Bundle | null;
  services: Service[];
  works: WorkGroups;
  faqs: Faq[];
  settings: AppSettings;
  /** "global" is "/" (no single-country prices); "india" is "/in" (rupee prices and the 7 day plan). */
  variant: 'global' | 'india';
};

const per = (s: Service) => (s.billing_type === 'monthly' ? 'a month' : 'one time');

/**
 * Homepage (owner's word 2026-12-03): what we do, then why to trust it.
 * Two variants share it: "/" for every country (services without prices, where
 * we work, a global FAQ) and "/in" for India (rupee prices, the 7 day plan).
 * Each records its own path on enquiries.
 * Hero, the four services with their real starting prices, the tagline, how
 * it works, proof, the 7 day plan with the risk list, FAQ, and the same
 * action at the end. Backgrounds follow one rule: cream page, white cards,
 * one lavender band (how it works), one charcoal panel (the plan), and the
 * purple closing panel. Every price comes from the database.
 */
export default function HomeView({ bundle, services, works, faqs, settings, variant }: Props) {
  const india = variant === 'india';
  const path = india ? marketHref('in') : '/';
  const copy = india ? indiaHero : hero;
  const inr = services.filter((s) => s.currency === 'INR');
  const lowest = (slugs: readonly string[]) =>
    inr.filter((s) => slugs.includes(s.slug)).sort((a, b) => a.base_price - b.base_price)[0];
  const whatsapp = buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.');
  const faqItems = !india
    ? globalFaqs.map((faq) => ({ question: faq.question, answer: faq.answer }))
    : faqs.length > 0
      ? faqs.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))
      : defaultFaqs.map((faq) => ({ question: faq.question, answer: faq.answer }));
  const risks = [
    bundle?.guarantee_text,
    `Pay ${settings.advance_percent}% to start. The rest is paid on delivery.`,
    'Your ad account and your website stay in your name.',
    'Sending an enquiry is free and never starts paid work.',
  ].filter(Boolean) as string[];

  return (
    <>
      <HomeHero heading={copy.heading} intro={copy.intro} source={path} />

      <section aria-labelledby="services-title" className="section">
        <div className="site-wrap">
          <SectionHead id="services-title" eyebrow="What we do" title="Four things we run for you" intro={india ? 'Start with one, or let us run them together. Every price is public and fixed before we start.' : 'Start with one, or let us run them together. You get a fixed price in writing before we start.'} />
          <ul className="grid gap-4 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
            {homeServices.map((item) => {
              const svc = lowest(item.slugs);
              return (
                <li key={item.key} className="card-soft flex flex-col p-6">
                  <span aria-hidden="true" className="icon-tile"><LineIcon name={item.icon} className="size-6" /></span>
                  <h3 className="mt-6 heading-6">{item.title}</h3>
                  <p className="mt-2 flex-1 body-3 text-muted">{item.line}</p>
                  <p className="mt-6 border-t border-edge pt-4 body-6 text-muted">
                    {!india ? (
                      <span className="body-1 text-text">Fixed quote before we start</span>
                    ) : svc ? (
                      <><span className="body-1 text-text tabular-nums">From {formatInr(svc.base_price)}</span> {per(svc)}</>
                    ) : (
                      <span className="body-1 text-text">Included in the 7 day plan</span>
                    )}
                  </p>
                  <Link href={item.href} className="mt-4 inline-flex items-center gap-1.5 body-5 text-action-text hover:underline">
                    {item.key === 'automation' ? 'See the 7 day plan' : `${item.title} details`} <LineIcon name="arrowRight" className="size-4" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="tagline" className="section">
        <div className="site-wrap text-center">
          <TaglineReveal id="tagline" lines={tagline} />
        </div>
      </section>

      <section aria-labelledby="how-title" className="section bg-surface-2">
        <div className="site-wrap">
          <SectionHead id="how-title" eyebrow="How it works" title="Three steps from first message to first enquiry" />
          <ol className="grid gap-4 min-[860px]:grid-cols-3">
            {howSteps.map((step, i) => (
              <li key={step.title} className="card-soft p-6 lg:p-8">
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-xl bg-action heading-6 tabular-nums text-action-ink">{i + 1}</span>
                <h3 className="mt-6 heading-6">{step.title}</h3>
                <p className="mt-2 body-3 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="proof-title" className="section">
        <div className="site-wrap">
          <SectionHead id="proof-title" eyebrow="Proof" title="A real person, real projects" intro="Client work and our own projects, always labelled and never mixed." />
          {clientResults.length > 0 && (
            <ul className="mb-12 grid gap-4 min-[700px]:grid-cols-3">
              {clientResults.map((r) => (
                <li key={r.client} className="card-soft p-6">
                  <p className="heading-4 text-action-text">{r.result}</p>
                  <p className="mt-2 body-4">{r.client}</p>
                  <p className="mt-1 body-6 text-muted">{r.detail}</p>
                </li>
              ))}
            </ul>
          )}
          <div className="grid gap-8 min-[1024px]:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <aside className="card-soft self-start p-6 lg:p-8">
              <Image src={portrait} alt="Rahul Reddy, founder of ReddyStack" sizes="(min-width: 1024px) 320px, 100vw" className="aspect-square w-full rounded-2xl object-cover object-[50%_22%]" />
              <p className="mt-6 heading-6">Rahul Reddy</p>
              <p className="mt-1 body-6 text-muted">Founder of ReddyStack, Hyderabad</p>
              <p className="mt-4 body-3">Answers every enquiry personally and does the work, from your website to your weekly report.</p>
              <p className="mt-4"><TextLink href="/about">About Rahul</TextLink></p>
            </aside>
            <div>
              <WorkShowcase works={works} />
              <p className="mt-8"><TextLink href="/works">See all work</TextLink></p>
            </div>
          </div>
        </div>
      </section>

      {india && bundle && <OfferSection bundle={bundle} showPromise={false} source={path} dark risks={risks} examples={false} />}

      {!india && (
        <section aria-labelledby="markets-title" className="section">
          <div className="site-wrap">
            <SectionHead id="markets-title" eyebrow="Where we work" title="One team, prices for your country" intro="Pick your country for local prices, or ask for a quote from anywhere." />
            <ul className="grid gap-4 min-[860px]:grid-cols-3">
              {publishedHubs().map((hub) => (
                <li key={hub.code} className="card-soft flex flex-col p-6">
                  <h3 className="heading-6">{hub.countryName}</h3>
                  <p className="mt-2 flex-1 body-3 text-muted">Public prices in local currency for businesses anywhere in {hub.countryName}.</p>
                  <Link href={marketHref(hub.code)} hrefLang={hub.hreflang} className="mt-6 inline-flex items-center gap-1.5 body-5 text-action-text hover:underline">
                    See {hub.countryName} prices <LineIcon name="arrowRight" className="size-4" />
                  </Link>
                </li>
              ))}
              <li className="card-soft flex flex-col p-6">
                <h3 className="heading-6">Clinics</h3>
                <p className="mt-2 body-3 text-muted">Aesthetic, skin and cosmetic dental clinics, priced in US dollars.</p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {markets.map((m) => (
                    <li key={m.code}><Link href={m.href} hrefLang={m.hreflang} className="body-5 text-action-text hover:underline">{m.name}</Link></li>
                  ))}
                </ul>
              </li>
              <li className="card-soft flex flex-col p-6">
                <h3 className="heading-6">Anywhere else</h3>
                <p className="mt-2 flex-1 body-3 text-muted">Tell us where you are and what you sell. Rahul replies with what fits and a fixed quote.</p>
                <Link href={`/contact?source=${path}`} className="mt-6 inline-flex items-center gap-1.5 body-5 text-action-text hover:underline">
                  Request a quote <LineIcon name="arrowRight" className="size-4" />
                </Link>
              </li>
            </ul>
          </div>
        </section>
      )}

      <FaqBlock items={faqItems} id="home-faq" title="Questions owners ask first" whatsappHref={whatsapp} />

      <section aria-labelledby="home-enquiry" className="section pt-0">
        <div className="site-wrap">
          <div className="band-brand grid gap-10 rounded-3xl p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:p-16">
            <div>
              <h2 id="home-enquiry" className="max-w-[14ch] heading-2">Get your free plan in one reply</h2>
              <p className="mt-4 max-w-[40ch] text-lead">Tell us about your business. Rahul replies with what fits and the exact price.</p>
              <p className="mt-8 body-5">
                Prefer to talk?{' '}
                <TextLink href={whatsapp} external className="body-5 text-text">Chat on WhatsApp</TextLink>
              </p>
            </div>
            <div className="band-light rounded-2xl p-6 lg:p-8">
              <HomeEnquiryForm whatsappNumber={settings.whatsapp_number} sourcePage={path} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
