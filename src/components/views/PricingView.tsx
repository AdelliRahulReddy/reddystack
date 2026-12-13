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
            Every price is public. One time and monthly are always labelled, and ad spend is always separate,{' '}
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
          <div className="site-wrap mt-8">
            <TextLink href="/how-much-does-a-website-cost-in-india">Compare one-page and five-page website costs in India</TextLink>
          </div>
          <CurrencyLinks className="site-wrap mt-6" />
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
