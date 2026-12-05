import type { Metadata } from 'next';

import { TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import PageHero from '@/components/blocks/PageHero';
import SectionHead from '@/components/blocks/SectionHead';
import ServiceCard from '@/components/blocks/ServiceCard';
import { intentLandingPages } from '@/data/IntentLandingPagesData';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/data/siteConfig';

export const metadata: Metadata = buildPageMetadata('industries');

const industryPages = intentLandingPages.filter((page) => page.parent?.path === '/industries');

const IndustriesPage = () => {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }} />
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
      <EnquiryStep href="/contact?source=/industries" />
    </>
  );
};

export default IndustriesPage;
