import Image from 'next/image';

import portrait from '@/assets/img/hero/ab-hero-1.jpg';
import { benefits, clientResults, defaultFaqs, howSteps, tagline } from '@/content/plainOffer';
import type { AppSettings, Bundle, Faq, Service } from '@/types/database';
import type { WorkGroups } from '@/lib/works';
import { formatInr } from '@/lib/money';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { TextLink } from '@/components/blocks/ButtonLink';
import FaqBlock from '@/components/blocks/Faq';
import LineIcon from '@/components/blocks/LineIcon';
import SectionHead from '@/components/blocks/SectionHead';
import HomeJourney from '@/components/hero/HomeJourney';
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
};

/**
 * Homepage as one landing page (landing-page-design A2): hero, benefits, the
 * tagline, how it works, proof, price, risk reversal, FAQ, and the same action
 * again at the end. One offer (the 7 day enquiry plan), one action (send an
 * enquiry). Every number is a fact from the database or settings.
 */
export default function HomeView({ bundle, works, faqs, settings }: Props) {
  const price = bundle ? formatInr(bundle.fixed_price) : undefined;
  const whatsapp = buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.');
  const faqItems = faqs.length > 0
    ? faqs.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))
    : defaultFaqs.map((faq) => ({ question: faq.question, answer: faq.answer }));
  const risks = [
    bundle?.guarantee_text,
    `Pay ${settings.advance_percent}% to start. The rest is paid on delivery.`,
    'Your ad account and your page stay in your name.',
    'Sending an enquiry is free and never starts paid work.',
  ].filter(Boolean) as string[];

  return (
    <>
      <HomeHero price={price} />

      <section aria-labelledby="benefits-title" className="section bg-surface">
        <div className="site-wrap">
          <SectionHead id="benefits-title" title="What changes when we run your ads" intro="Built for owners who tried ads before and got likes instead of customers." />
          <ul className="grid gap-4 min-[700px]:grid-cols-2 min-[1024px]:grid-cols-3">
            {benefits.map((b, i) => (
              <li key={b.title} className={i === 0 ? 'rounded-3xl bg-surface-2 p-6 lg:p-8 min-[1024px]:col-span-2' : 'card-soft p-6 lg:p-8'}>
                <span aria-hidden="true" className={i === 0 ? 'icon-tile bg-surface' : 'icon-tile'}><LineIcon name={b.icon} className="size-6" /></span>
                <h3 className={i === 0 ? 'mt-6 heading-5' : 'mt-6 heading-6'}>{b.title}</h3>
                <p className="mt-2 max-w-[48ch] body-3 text-muted">{b.body}</p>
              </li>
            ))}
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
          <div className="card-soft mt-8 p-6 lg:p-10">
            <h3 className="mb-6 heading-5">What your customers do</h3>
            <HomeJourney />
          </div>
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
              <p className="mt-4 body-3">Answers every enquiry personally and does the work, from your page to your weekly report.</p>
              <p className="mt-4"><TextLink href="/about">About Rahul</TextLink></p>
            </aside>
            <div>
              <WorkShowcase works={works} />
              <p className="mt-8"><TextLink href="/works">See all work</TextLink></p>
            </div>
          </div>
        </div>
      </section>

      {bundle && <OfferSection bundle={bundle} showPromise={false} source="/" />}

      <section aria-labelledby="risk-title" className="section pt-0">
        <div className="site-wrap">
          <div className="band-dark grid gap-8 rounded-3xl p-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:p-16">
            <h2 id="risk-title" className="heading-2">Your risk is covered</h2>
            <ul className="grid gap-6">
              {risks.map((r) => (
                <li key={r} className="flex items-start gap-4">
                  <span aria-hidden="true" className="grid size-8 flex-none place-items-center rounded-full bg-highlight text-[#1f1d24]"><LineIcon name="check" className="size-4" /></span>
                  <span className="pt-1 body-3 lg:text-lg lg:leading-7">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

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
              <HomeEnquiryForm whatsappNumber={settings.whatsapp_number} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
