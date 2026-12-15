import type { Metadata } from 'next';

import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import { FaqList } from '@/components/blocks/Faq';
import SectionHead from '@/components/blocks/SectionHead';
import PageHero from '@/components/blocks/PageHero';
import ContentUnavailable from '@/components/blocks/ContentUnavailable';
import WorkShowcase from '@/components/work/WorkShowcase';
import { buildBreadcrumbSchema, buildFAQPageSchema, buildPageMetadata } from '@/data/siteConfig';
import { getDb } from '@/lib/db';
import { groupWorksByType, listVisibleWorks } from '@/lib/works';

export const metadata: Metadata = buildPageMetadata('works');

const workFaqs = [
  {
    question: 'What is the difference between client work and our own projects?',
    answer:
      'The ReelsXpress booking platform and admin tools were built by Rahul as a freelancer. The ReelsXpress landing-page concept in the portfolio is a separate demo, not client work.',
  },
  {
    question: 'Can I see the live site or talk to a past client?',
    answer:
      'Where a project is live, the card links to it. If you want to speak to a past client, ask Rahul on WhatsApp and he will check whether they are happy to take a short call.',
  },
  {
    question: 'Why do some projects not show results?',
    answer:
      'We only publish numbers that are real and that the business agreed to share. When we cannot share a result, we describe what was built instead of guessing at one.',
  },
  {
    question: 'Will my project be shown here?',
    answer:
      'Only if you agree. Some owners prefer to keep their supplier private, and that is fine. Your website, Google profile and ad accounts stay in your name either way.',
  },
];

const WorksPage = async () => {
  const client = await getDb();
  const works = await listVisibleWorks(client);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Works', path: '/works' },
  ]);

  const groups = works ? groupWorksByType(works) : null;
  const faqSchema = buildFAQPageSchema(workFaqs, '/works');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
      <PageHero
        title="Client work and selected projects"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Works' }]}
        actions={
          <>
            <ButtonLink href="/pricing">See what a project costs</ButtonLink>
            <TextLink href="/portfolio">Browse labelled demo builds</TextLink>
          </>
        }
        intro={<>Rahul built the ReelsXpress booking platform and admin tools as a freelancer. Client work and independent projects are labelled separately.</>}
      />
      <section aria-label="Client work and our own projects" className="section pt-0">
        <div className="site-wrap">{groups ? <WorkShowcase works={groups} headingLevel={2} /> : <ContentUnavailable />}</div>
      </section>
      <section aria-labelledby="works-faq-title" className="section pt-0">
        <div className="site-wrap">
          <SectionHead id="works-faq-title" title="Questions about our work" />
          <FaqList items={workFaqs} />
        </div>
      </section>
      <EnquiryStep href="/contact?source=/works" />
    </>
  );
};

export default WorksPage;
