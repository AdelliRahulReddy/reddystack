import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import PageHero from '@/components/blocks/PageHero';
import SectionHead from '@/components/blocks/SectionHead';
import ServiceCard from '@/components/blocks/ServiceCard';
import { LinkListCard } from '@/components/blocks/Scrap';
import { intentLandingPages } from '@/data/IntentLandingPagesData';
import { primaryServices, primaryServiceSlugs, serviceDetailData } from '@/data/ServiceDetailData';

// Request pages sorted into three cards by what the visitor is after (place and trade pages first, as they also mention SEO).
const groupOf = (label: string) =>
  /hyderabad|dentist|contractor|seo|google|ppc/i.test(label) ? 1 : /app|mvp|application/i.test(label) ? 2 : 0;
const requestGroups = ['Websites', 'Google, ads and local', 'Apps and software'].map((title, i) => ({
  title,
  pages: intentLandingPages.filter((p) => groupOf(p.navLabel) === i),
}));

/** Every service page and common request page, in one place, so none is reachable only by guessing. */
export default function ServicesIndexView() {
  const extended = serviceDetailData.filter((s) => !primaryServiceSlugs.includes(s.slug));

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'All service pages' }]}
        title="Every service, explained"
        intro="Each page says what the work is, what is included, and how it runs. For prices, see the pricing page."
        actions={
          <>
            <ButtonLink href="/pricing">See prices</ButtonLink>
            <TextLink href="/contact?source=/service">Not sure what you need? Ask us</TextLink>
          </>
        }
      />

      <section aria-labelledby="core-title" className="section pt-0">
        <div className="site-wrap">
          <SectionHead id="core-title" title="Getting more customers" intro="Pages, ads, ad images and getting found on Google." />
          <div className="grid gap-7 min-[761px]:grid-cols-2 min-[1181px]:grid-cols-3">
            {primaryServices.map((s, i) => (
              <ServiceCard key={s.slug} index={i} href={s.path} kicker={s.subtitle} title={s.title} body={s.introPrimary} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="ext-title" className="section">
        <div className="site-wrap">
          <SectionHead id="ext-title" title="When you need software" intro="Apps, first versions of a product, and automations." />
          <div className="grid gap-7 min-[961px]:grid-cols-3">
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
