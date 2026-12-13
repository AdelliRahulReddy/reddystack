import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import PageHero from '@/components/blocks/PageHero';
import SectionHead from '@/components/blocks/SectionHead';
import ServiceCard from '@/components/blocks/ServiceCard';
import Link from 'next/link';
import CurrencyLinks from '@/components/intent-pages/CurrencyLinks';
import { LinkListCard } from '@/components/blocks/Scrap';
import { intentLandingPages } from '@/data/IntentLandingPagesData';
import { engagementOffers } from '@/data/siteConfig';
import { serviceDetailData } from '@/data/ServiceDetailData';

// Request pages sorted into three cards by what the visitor is after (place and trade pages first, as they also mention SEO).
const groupOf = (label: string) =>
  /hyderabad|dentist|contractor|seo|google|ppc/i.test(label) ? 1 : /app|mvp|application/i.test(label) ? 2 : 0;
const requestGroups = ['Websites', 'Google, ads and local', 'Apps and software'].map((title, i) => ({
  title,
  pages: intentLandingPages.filter((p) => groupOf(p.navLabel) === i),
}));

/** Every service page and common request page, in one place, so none is reachable only by guessing. */
export default function ServicesIndexView() {
  const extended = serviceDetailData.filter((s) => !engagementOffers.some(offer => offer.path === s.path));

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'All service pages' }]}
        title="Websites, SEO and Meta ads"
        intro="Pay once for a landing page or business website. SEO and Meta ads management are monthly. You pay ad spend directly to Meta."
        actions={
          <>
            <ButtonLink href="/pricing">See India prices</ButtonLink>
            <TextLink href="/#local-pricing">Choose another country</TextLink>
          </>
        }
      />

      <section aria-labelledby="core-title" className="section pt-0">
        <div className="site-wrap">
          <SectionHead id="core-title" title="Four packages" intro="Choose the work you need. Every website includes WhatsApp, call and enquiry form buttons." />
          <div className="grid gap-7 min-[761px]:grid-cols-2">
            {engagementOffers.map(offer => (
              <ServiceCard key={offer.path} href={offer.path} kicker={offer.billing} title={offer.name} body={offer.description} />
            ))}
          </div>
          <CurrencyLinks className="mt-8" />
          <p className="mt-4 body-5 text-muted">
            Comparing costs first?{' '}
            <Link href="/how-much-does-a-website-cost-in-india" className="font-semibold text-action-text underline underline-offset-4">Website prices in India</Link>
            {' · '}
            <Link href="/blog/seo-local-seo/local-seo-cost-india" className="font-semibold text-action-text underline underline-offset-4">Local SEO costs</Link>
            {' · '}
            <Link href="/blog/meta-ads/facebook-ads-cost-india" className="font-semibold text-action-text underline underline-offset-4">Facebook ads budgets</Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="ext-title" className="section">
        <div className="site-wrap">
          <SectionHead id="ext-title" title="Guides and custom work" intro="Explore related services. For work outside the four packages, ask Rahul for a custom quote." />
          <div className="grid gap-7 min-[761px]:grid-cols-2 min-[1181px]:grid-cols-3">
            {extended.map((s, i) => (
              <ServiceCard key={s.slug} index={i + 2} href={s.path} kicker={s.subtitle} title={s.title} body={s.introPrimary}/>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="needs-title" className="section">
        <div className="site-wrap">
          <SectionHead id="needs-title" eyebrow="quick answers" title="Common requests" intro="Answers to the questions people ask most often before they enquire." />
          <div className="grid items-start gap-8 min-[861px]:grid-cols-3">
            {requestGroups.map((g, i) => (
              <LinkListCard key={g.title} title={g.title} fill={i} className={i === 1 ? 'rotate-[0.6deg]' : '-rotate-[0.6deg]'} links={g.pages.map((p) => ({ href: p.path, label: p.navLabel }))} />
            ))}
          </div>
        </div>
      </section>

      <EnquiryStep href="/contact?source=/service" />
    </>
  );
}
