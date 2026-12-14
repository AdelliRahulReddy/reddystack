import type { AppSettings, Bundle, Faq, Service } from '@/types/database';
import CurrencyLinks from '@/components/intent-pages/CurrencyLinks';
import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import { LinkListCard } from '@/components/blocks/Scrap';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import FaqBlock from '@/components/blocks/Faq';
import PageHero from '@/components/blocks/PageHero';
import OfferSection from '@/components/offer/OfferSection';
import ServicesPricingView from './ServicesPricingView';

type Props = {
  bundle: Bundle | null;
  services: Service[];
  faqs: Faq[];
  settings: AppSettings;
};

/** Pricing: every service with its public price (the lead offer shows first only while a bundle is switched on). */
export default function PricingView({ bundle, services, faqs }: Props) {
  return (
    <>
      <PageHero
        title="Prices, in plain rupees"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Pricing' }]}
        intro={
          <>
            Website design pricing, SEO and Meta ads fees for India, all public. One time and monthly are always labelled, and ad spend is always separate,{' '}
            <strong>paid directly to Meta, not to us</strong>.
          </>
        }
        actions={
          <>
            <ButtonLink href="/calculator">Work out my price</ButtonLink>
            {bundle ? <TextLink href="#offer">See the main offer</TextLink> : <TextLink href="/contact?source=/pricing">Ask for a custom quote</TextLink>}
          </>
        }
      />

      {bundle && <OfferSection bundle={bundle} />}

      {services.length > 0 && (
        <section aria-labelledby="pricing-services" className="section">
          <div className="site-wrap">
            {/* The hero already says "prices": a small label here keeps the cards in the first screen. */}
            <div className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-3">
              <h2 id="pricing-services" className="tag-box lowercase">Every service, priced</h2>
              <p className="body-5 text-muted">Each one shows what is included, what is not, and how long it takes.</p>
            </div>
          </div>
          <ServicesPricingView services={services} />
          <div className="site-wrap mt-8 flex flex-col items-start gap-3">
            <TextLink href="/how-much-does-a-website-cost-in-india">Compare one-page and five-page website costs in India</TextLink>
            <TextLink href="/affordable-website-development">What to keep on a smaller website budget</TextLink>
            <TextLink href="/website-redesign-services">When to update an existing website</TextLink>
          </div>
          <CurrencyLinks className="site-wrap mt-6" />
          <div className="site-wrap mt-10">
            <div className="card-soft max-w-[760px] p-6 sm:p-8">
              <h2 className="heading-5 text-text">Before you compare: what a website price includes</h2>
              <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm leading-relaxed text-muted sm:text-base">
                <li>The landing page and business website are one-time fees. SEO and Meta ads management are monthly.</li>
                <li>Your domain and hosting are paid to your provider and renew in your name, usually every year. They are not part of our fee.</li>
                <li>Ad spend is paid by you directly to Meta and is never part of the management fee.</li>
                <li>More pages, booking, online payments or a content dashboard get a written custom quote.</li>
                <li>Every quote states the scope, price and delivery time in writing before work starts. Prices for other countries are on each country page.</li>
              </ul>
            </div>
          </div>
          <div className="site-wrap mt-10">
            <LinkListCard
              title="What each package covers"
              className="max-w-[760px] -rotate-[0.4deg]"
              links={[
                { href: '/landing-page-development-for-lead-generation', label: 'Landing page: one page, one action' },
                { href: '/website-development', label: 'Business website: up to five pages' },
                { href: '/seo-services', label: 'Monthly SEO: Google profile, pages and a report' },
                { href: '/service/meta-ads', label: 'Meta ads management: the fee and the ad spend' },
              ]}
            />
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <FaqBlock items={faqs.map((f) => ({ id: f.id, question: f.question, answer: f.answer }))} title="Questions about prices" id="pricing-faq" />
      )}
      <EnquiryStep
        href="/contact?source=/pricing"
        body={faqs.length > 0 ? undefined : 'Not sure which fits? Tell us your business, or ask any question on WhatsApp. Rahul answers every question himself.'}
      />
    </>
  );
}
