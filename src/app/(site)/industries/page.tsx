import type { Metadata } from 'next';

import { TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import { FaqList } from '@/components/blocks/Faq';
import PageHero from '@/components/blocks/PageHero';
import SectionHead from '@/components/blocks/SectionHead';
import ServiceCard from '@/components/blocks/ServiceCard';
import { intentLandingPages } from '@/data/IntentLandingPagesData';
import { buildBreadcrumbSchema, buildFAQPageSchema, buildPageMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildPageMetadata('industries');

const industryPages = intentLandingPages.filter((page) => page.parent?.path === '/industries');

const industryFaqs = [
  {
    question: 'Do you only work with these trades?',
    answer:
      'No. We build websites, run local SEO and manage Meta ads for many kinds of local businesses. These pages exist because some trades search for help in their own words, so each page explains the same work in terms that fit that trade.',
  },
  {
    question: 'Are the prices different for my trade?',
    answer:
      'No. Every business pays the same public prices for the same four services: a landing page, a business website, local SEO and Meta ads management. Businesses outside India see the same packages in their own currency on the country pages.',
  },
  {
    question: 'My trade is not listed. Can you still help?',
    answer:
      'Yes. Send your business name, your town and the kind of enquiries you want more of. Rahul replies personally and tells you which service fits, or that none does yet.',
  },
  {
    question: 'Do you have clients in these trades?',
    answer:
      'Not yet in every trade, and we say so on each page. What we offer is the same work, a written scope and a fixed price before anything starts, with your website, Google profile and ad account set up in your name.',
  },
];

const IndustriesPage = () => {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries' },
  ]);
  const faqSchema = buildFAQPageSchema(industryFaqs, '/industries');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <PageHero
        title="Websites and SEO, explained for your trade"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Industries' }]}
        intro="ReddyStack works with all kinds of businesses. These pages explain the same four services and public prices for one kind of business at a time."
        actions={<TextLink href="/services">See all services and prices</TextLink>}
      />
      <section aria-labelledby="industries-title" className="section pt-0">
        <div className="site-wrap">
          <SectionHead id="industries-title" title="Industry pages" intro="Pick your trade to see what we would do and what it costs." />
          <div className="grid gap-4 min-[761px]:grid-cols-2">
          {industryPages.map((page) => (
            <ServiceCard key={page.path} href={page.path} kicker={page.eyebrow} title={page.navLabel} body={page.fitIntro} />
          ))}
          </div>
        </div>
      </section>
      <section aria-labelledby="industries-faq-title" className="section pt-0">
        <div className="site-wrap">
          <SectionHead id="industries-faq-title" title="Questions about industry pages" />
          <FaqList items={industryFaqs} />
        </div>
      </section>
      <EnquiryStep href="/contact?source=/industries" />
    </>
  );
};

export default IndustriesPage;
