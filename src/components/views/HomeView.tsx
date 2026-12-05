import Image from 'next/image';
import Link from 'next/link';

import portrait from '@/assets/img/hero/ab-hero-1.webp';
import automationScene from '@/assets/img/home/automation-card.webp';
import enquiriesScene from '@/assets/img/home/enquiries.webp';
import metaAdsScene from '@/assets/img/home/meta-ads-card.webp';
import seoScene from '@/assets/img/home/seo-card.webp';
import websiteScene from '@/assets/img/home/website-card.webp';
import { clientResults, defaultFaqs, globalFaqs, hero, homeServices, howSteps, indiaHero } from '@/content/plainOffer';
import { marketHref, publishedHubs } from '@/data/MarketConfig';
import { hubCopy } from '@/content/countryHubs';
import type { AppSettings, Bundle, Faq, Service } from '@/types/database';
import type { WorkGroups } from '@/lib/works';
import { formatInr } from '@/lib/money';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { TextLink } from '@/components/blocks/ButtonLink';
import FaqBlock from '@/components/blocks/Faq';
import LineIcon from '@/components/blocks/LineIcon';
import SectionHead from '@/components/blocks/SectionHead';
import HomeHero from '@/components/home/HomeHero';
import OfferSection from '@/components/offer/OfferSection';
import WorkShowcase from '@/components/work/WorkShowcase';
import HomeEnquiryForm from './HomeEnquiryForm';

type Props = {
  bundle: Bundle | null;
  services: Service[];
  works: WorkGroups;
  faqs: Faq[];
  settings: AppSettings;
  /** "global" is "/" (no single-country prices); "india" is "/in" (rupee prices). */
  variant: 'global' | 'india';
};

const per = (s: Service) => (s.billing_type === 'monthly' ? 'a month' : 'one time');

/** Generated 3D scene for each service card (decorative: the card title says what it is). */
const serviceScene = { website: websiteScene, seo: seoScene, ads: metaAdsScene, automation: automationScene } as const;

const enquiryPoints = [
  'Forms, WhatsApp chats and calls reach the phone or inbox you choose',
  'Each enquiry shows the page and the ad that brought it',
  'A plain weekly report of what came in',
];

/**
 * Homepage (owner's word 2026-12-03): what we do, then why to trust it.
 * Two variants share it: "/" for every country (services without prices, where
 * we work, a global FAQ) and "/in" for India (rupee prices).
 * Each records its own path on enquiries.
 * Hero, the four services with their real starting prices (each with a 3D picture),
 * "every enquiry lands on your phone", how it works, proof (the lead offer panel only
 * while a bundle is switched on), FAQ, and the same action at the end. Backgrounds follow one
 * rule (light, 2026-12-04): warm off-white page, white cards, one lavender panel
 * (every enquiry), one charcoal panel (the plan), and the purple closing panel.
 * Every price comes from the database.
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
      <HomeHero heading={copy.heading} intro={copy.intro} source={path} crumbs={india ? [{ name: 'Home', href: '/' }, { name: 'India' }] : undefined} />

      <section aria-labelledby="services-title" className="section">
        <div className="site-wrap">
          <SectionHead id="services-title" eyebrow="What we do" title="Four things we run for you" intro={india ? 'Start with one, or let us run them together. Every price is public and fixed before we start.' : 'Start with one, or let us run them together. You get a fixed price in writing before we start.'} />
          <ul className="grid gap-4 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
            {homeServices.map((item) => {
              const svc = lowest(item.slugs);
              return (
                <li key={item.key} className="card-soft flex flex-col p-4 pb-6">
                  <div className="rounded-2xl bg-surface-2">
                    <Image src={serviceScene[item.key]} alt="" sizes="(min-width: 1100px) 22vw, (min-width: 700px) 45vw, 100vw" className="img-fade aspect-[4/3] w-full object-contain" />
                  </div>
                  <h3 className="mt-6 px-2 heading-5">{item.title}</h3>
                  <p className="mt-2 flex-1 px-2 body-3 text-muted">{item.line}</p>
                  <p className="mx-2 mt-6 border-t border-edge pt-4 body-6 text-muted">
                    {item.key === 'automation' ? (
                      <span className="body-1 text-text">Free with every website</span>
                    ) : india && svc ? (
                      <><span className="body-1 text-text tabular-nums">From {formatInr(svc.base_price)}</span> {per(svc)}</>
                    ) : (
                      <span className="body-1 text-text">Priced in your currency</span>
                    )}
                  </p>
                  <Link href={item.href} className="mx-2 mt-4 inline-flex items-center gap-1.5 body-5 text-action-text hover:underline">
                    {item.key === 'automation' ? 'See prices' : `${item.title} details`} <LineIcon name="arrowRight" className="size-4" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="enquiries-title" className="section">
        <div className="site-wrap">
          <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-surface-2 p-6 min-[1024px]:grid-cols-2 min-[1024px]:p-16">
            <div>
              <h2 id="enquiries-title" className="max-w-[14ch] heading-2">Every enquiry lands on your phone</h2>
              <p className="mt-4 max-w-[44ch] text-lead text-muted">You run the business. We make sure no customer who wants to talk to you is missed.</p>
              <ul className="mt-8 grid gap-3">
                {enquiryPoints.map((point) => (
                  <li key={point} className="flex gap-3 body-2">
                    <span aria-hidden="true" className="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-action text-action-ink">
                      <LineIcon name="check" className="size-4" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <Image src={enquiriesScene} alt="Messages from a website and a map listing arriving on a phone at a shop counter" sizes="(min-width: 1024px) 45vw, 100vw" className="img-fade w-full" />
          </div>
        </div>
      </section>

      <section aria-labelledby="how-title" className="section">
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
          <div className="mb-12 grid items-center gap-6 rounded-3xl bg-surface-2 p-4 min-[700px]:grid-cols-[200px_minmax(0,1fr)] min-[700px]:gap-10 min-[700px]:p-6 lg:mb-16">
            <Image src={portrait} alt="Rahul Reddy, founder of ReddyStack" sizes="(min-width: 700px) 200px, 100vw" className="aspect-square w-full rounded-2xl object-cover object-[50%_22%] max-[699px]:aspect-[4/3]" />
            <div className="px-2 pb-2 min-[700px]:px-0 min-[700px]:pb-0">
              <p className="max-w-[36ch] heading-5">&ldquo;I answer every enquiry myself and do the work, from your website to your weekly report.&rdquo;</p>
              <p className="mt-4 body-4">Rahul Reddy</p>
              <p className="body-6 text-muted">Founder of ReddyStack, Hyderabad</p>
              <p className="mt-4"><TextLink href="/about">About Rahul</TextLink></p>
            </div>
          </div>
          <WorkShowcase works={works} />
          <p className="mt-8"><TextLink href="/works">See all work</TextLink></p>
        </div>
      </section>

      {india && bundle && <OfferSection bundle={bundle} showPromise={false} source={path} dark risks={risks} examples={false} />}

      {!india && (
        <section aria-labelledby="markets-title" className="section">
          {/* Phone: head, countries, then "somewhere else". Desktop: head and "somewhere else" left, countries right. */}
          <div className="site-wrap grid gap-8 min-[1024px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[1024px]:grid-rows-[auto_1fr] min-[1024px]:gap-x-16">
            <SectionHead id="markets-title" eyebrow="Where we work" title="Pick your country" intro="A page for each country we serve, or ask for a quote from anywhere." className="mb-0 lg:mb-0" />
            <div className="self-start max-[1023px]:order-last min-[1024px]:col-start-1 min-[1024px]:row-start-2">
              <div className="flex items-start gap-4 rounded-3xl bg-surface-2 p-6">
                <span aria-hidden="true" className="grid size-12 flex-none place-items-center rounded-xl bg-surface text-action-text"><LineIcon name="message" className="size-6" /></span>
                <div>
                  <h3 className="heading-6">Somewhere else?</h3>
                  <p className="mt-1 body-6 text-muted">Tell us where you are and what you sell. Rahul replies with what fits and a fixed quote.</p>
                  <Link href={`/contact?source=${path}`} className="mt-3 inline-flex items-center gap-1.5 body-5 text-action-text hover:underline">
                    Request a quote <LineIcon name="arrowRight" className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
            <ul className="card-soft self-start divide-y divide-edge px-2 min-[1024px]:col-start-2 min-[1024px]:row-span-2 min-[1024px]:row-start-1">
              {publishedHubs().map((hub) => (
                <li key={hub.code}>
                  <Link href={marketHref(hub.code)} hrefLang={hub.hreflang} className="group flex items-center gap-4 rounded-2xl px-4 py-5 transition-colors hover:bg-ground">
                    <span aria-hidden="true" className="grid size-12 flex-none place-items-center rounded-full bg-surface-2 body-4 uppercase text-action-text">{hub.code}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block heading-6">{hub.countryName}</span>
                      <span className="mt-0.5 block body-6 text-muted">{hubCopy[hub.code]?.summary}</span>
                    </span>
                    <span aria-hidden="true" className="grid size-10 flex-none place-items-center rounded-full bg-ground text-text transition-colors group-hover:bg-action group-hover:text-action-ink">
                      <LineIcon name="arrowRight" className="size-5" />
                    </span>
                  </Link>
                </li>
              ))}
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
