import Link from 'next/link';

import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import PageHero from '@/components/blocks/PageHero';
import ProjectCard from '@/components/blocks/ProjectCard';
import { portfolioProjects } from '@/data/PortfolioProjectsData';

/** Portfolio notes: personal and demo builds, each badged as such, never presented as client results. */
export default function PortfolioIndexView() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Portfolio notes' }]}
        title="Personal builds and demos"
        intro="Personal and demo projects built by Rahul Reddy Adelli: what was built, the decisions behind each one and what has not been measured. They are not client case studies. For client work, see the Works page."
        actions={
          <>
            <ButtonLink href="/works">See client work</ButtonLink>
            <TextLink href="#projects">Browse the builds</TextLink>
          </>
        }
      />

      <section id="projects" aria-labelledby="projects-title" className="section pt-0 scroll-mt-[calc(var(--header-h)+16px)]">
        <h2 id="projects-title" className="sr-only">Projects</h2>
        <div className="site-wrap grid gap-10 min-[761px]:grid-cols-2">
          {portfolioProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={{ ...p, image: p.listingImage }} priority={i < 2} className={i % 2 ? 'rotate-1' : '-rotate-1'} />
          ))}
        </div>
      </section>

      <section aria-labelledby="read-title" className="section">
        <div className="site-wrap grid gap-6 min-[861px]:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="tag-box">read me first</p>
            <h2 id="read-title" className="mt-4 heading-2">How to read these builds</h2>
          </div>
          <div className="note relative grid -rotate-1 gap-4 p-7 text-text">
            <span aria-hidden="true" className="tape tape-blue -top-2.5 left-10 -rotate-3" />
            <p>Each page covers the problem, the decisions made, the working result and its limits. Client case studies are added only when the client agrees and the numbers are real.</p>
            <p>A similar project for your business needs its own brief and checks. Use an example to show the direction you want, then <Link href="/contact?source=/portfolio" className="font-semibold text-action-text underline underline-offset-4">tell us about it</Link>.</p>
          </div>
        </div>
      </section>

      <EnquiryStep href="/contact?source=/portfolio" title="Have a build in mind?" label="Get a price for this" />
    </>
  );
}
