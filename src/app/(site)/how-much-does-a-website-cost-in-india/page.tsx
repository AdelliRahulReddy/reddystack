import PageHero from "@/components/blocks/PageHero";
import { ButtonLink, TextLink } from "@/components/blocks/ButtonLink";
import { TickList } from "@/components/blocks/Scrap";
import EnquiryStep from "@/components/blocks/EnquiryStep";
import Faq from "@/components/blocks/Faq";
import ServicesPricingView from "@/components/views/ServicesPricingView";
import ProjectCard from "@/components/blocks/ProjectCard";
import { CompareTable, RoleColumns } from "@/components/intent-pages/CostCompare";
import { getPortfolioProject } from "@/data/PortfolioProjectsData";
import { buildIntentLandingPageMetadata, buildIntentLandingPageSchema } from "@/data/IntentLandingPagesData";
import { buildFAQPageSchema } from "@/data/siteConfig";
import { loadPricedIntentPage } from "@/lib/pricedIntentPage";

const slug = "how-much-does-a-website-cost-in-india";

export async function generateMetadata() {
  return buildIntentLandingPageMetadata((await loadPricedIntentPage(slug)).page);
}

const WebsiteCostInIndiaPage = async () => {
  const { page, prices } = await loadPricedIntentPage(slug);
  const contact = `/contact?${new URLSearchParams({ source: page.path })}`;
  const example = getPortfolioProject(page.relatedProjectSlug);
  const json = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(buildIntentLandingPageSchema(page, prices)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(buildFAQPageSchema(page.faqItems, page.path)) }} />
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/service" }, { name: page.navLabel }]}
        title={page.headline}
        intro={page.intro}
        actions={<>
          <ButtonLink href={contact}>Get a written quote</ButtonLink>
          <TextLink href="/works">See our work</TextLink>
        </>}
      />
      {prices.length > 0 && (
        <section className="section pt-0" aria-labelledby="website-packages">
          <div className="site-wrap mb-6">
            <h2 id="website-packages" className="heading-3">{page.pricingTitle}</h2>
            <p className="mt-3 text-muted">{page.pricingText}</p>
          </div>
          <ServicesPricingView services={prices} enquirySource={page.path} />
        </section>
      )}
      {page.compare && <CompareTable compare={page.compare} />}
      <section className="section pt-0" aria-labelledby="page-choice">
        <div className="site-wrap grid items-start gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="page-choice" className="heading-2">{page.fitTitle}</h2>
            <p className="mt-4 text-lead text-muted">{page.fitIntro}</p>
            {page.fitBullets.map((example) => <p className="mt-5" key={example}>{example}</p>)}
            <TextLink className="mt-5 inline-block" href="/blog/landing-pages-vs-seo-websites-what-should-you-launch-first">Read the landing page and website comparison</TextLink>
            {page.links && <div className="mt-3 flex flex-col items-start gap-3">
              {page.links.map((link) => <TextLink key={link.path} href={link.path}>{link.title}</TextLink>)}
            </div>}
          </div>
          <div className="card-soft p-6 sm:p-8">
            <h2 className="heading-3">{page.includedTitle}</h2>
            <TickList items={page.includedBullets} className="my-6" />
            <TextLink href="/blog/website-development/website-development-brief-template">Use the website brief template</TextLink>
          </div>
        </div>
      </section>
      <section className="section pt-0" aria-labelledby="first-year">
        <div className="site-wrap grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="first-year" className="heading-3">{page.whyTitle}</h2>
            {page.whyParagraphs.map((text) => <p key={text} className="mt-5">{text}</p>)}
            {page.costRows && <dl className="mt-5 divide-y divide-dashed divide-white/[0.09]">
              {page.costRows.map(({ label, text }) => (
                <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-semibold">{text}</dd>
                </div>
              ))}
            </dl>}
            <div className="mt-5 flex flex-col items-start gap-3">
              <TextLink href="/calculator?pick=website">Add pages and extras in the calculator</TextLink>
              <TextLink href="/pricing">See all Studio prices</TextLink>
            </div>
          </div>
          <div>
            <h2 className="heading-3">{page.processTitle}</h2>
            <dl className="mt-5 grid gap-4">
              {page.processSteps.map(({ label, text }) => (
                <div key={label}>
                  <dt className="font-semibold">{label}</dt>
                  <dd className="mt-1 text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      {page.roles && <RoleColumns roles={page.roles} />}
      {example && (
        <section className="section pt-0" aria-labelledby="cost-example">
          <div className="site-wrap grid items-center gap-8 min-[861px]:grid-cols-2">
            <div>
              <h2 id="cost-example" className="heading-3">A multi-page example from the portfolio</h2>
              <p className="mt-4 text-muted">{example.title} is a personal portfolio website that introduces a person, shows selected work and leads to contact. It is labelled personal and demo work, not a client job, and no result is claimed for it.</p>
            </div>
            <ProjectCard project={{ ...example, image: example.listingImage }} />
          </div>
        </section>
      )}
      <Faq title="Website pricing questions" items={page.faqItems} />
      <EnquiryStep title={page.finalCtaTitle} body={page.finalCtaText} href={contact} label="Get a written quote" />
    </>
  );
};

export default WebsiteCostInIndiaPage;
