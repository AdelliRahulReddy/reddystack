import Image from 'next/image';
import Link from 'next/link';

import { ButtonLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import PageHero from '@/components/blocks/PageHero';
import { projectBadge } from '@/components/blocks/projectBadge';
import SectionHead from '@/components/blocks/SectionHead';
import { relatedService, type PortfolioProject } from '@/data/PortfolioProjectsData';
import { AccentCard, fillAt, TickList, tiltAt } from '@/components/blocks/Scrap';

type Props = { project: PortfolioProject; previous: PortfolioProject; next: PortfolioProject };

/** One portfolio build: badge, picture, the story, how to review it, and an enquiry step. */
export default function PortfolioDetailView({ project, previous, next }: Props) {
  const contactHref = `/contact?source=${project.path}`;
  const service = relatedService[project.slug];
  const facts = [
    ['Project type', project.client],
    ['Category', project.category],
    ['Role', project.role],
    ['Year', String(project.year)],
  ];

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Portfolio notes', href: '/portfolio' }, { name: project.title }]}
        title={project.title}
        intro={<><span className="mb-3 inline-flex bg-text px-3 py-1 mono-label text-micro text-ground">{projectBadge(project)}</span><p>{project.heroDescription}</p></>}
        meta={
          <dl className="grid grid-cols-2 gap-2 min-[861px]:grid-cols-4">
            {facts.map(([k, v], i) => (
              <div key={k} className="p-4 shadow-card" style={{ background: fillAt(i).tint, rotate: tiltAt(i) }}>
                <dt className="mono-label text-micro text-text">{k}</dt>
                <dd className="mt-1 text-sm text-text">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      <div className="site-wrap">
        <figure className="relative bg-surface p-3 shadow-card sm:p-4">
          <span aria-hidden="true" className="tape -top-3 left-12 -rotate-6" />
          <span aria-hidden="true" className="tape tape-blue -top-3 right-12 rotate-6" />
          <Image src={project.listingImage} alt={`${project.title} project overview`} priority sizes="(max-width: 1240px) 100vw, 1240px" className="aspect-[3/2] w-full object-cover" />
        </figure>
        <ol className="mt-8 grid gap-4 min-[761px]:grid-cols-3">
          {project.heroStats.map((st, i) => (
            <li key={st.label} className="zig flex items-center gap-4 px-8 py-4" style={{ background: fillAt(i).bg, color: fillAt(i).fg }}>
              <span className="font-display text-2xl font-bold">{i + 1}</span>
              <span className="font-semibold">{st.label}</span>
            </li>
          ))}
        </ol>
      </div>

      <section aria-labelledby="about-title" className="section">
        <div className="site-wrap grid gap-8 lg:gap-20 min-[1025px]:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="h-fit min-[1025px]:sticky min-[1025px]:top-[calc(var(--header-h)+24px)]" aria-label="Project details">
            <AccentCard label="Services" fill={1} tilt="-1deg">
              <ul className="flex flex-wrap gap-1.5">
                {project.services.map((sv) => <li key={sv} className="bg-sky px-2 py-1 mono-label text-micro">{sv}</li>)}
              </ul>
              <p className="mt-6 text-small text-muted">Personal or demo work: this page describes design intent and decisions, not client results.</p>
              <ButtonLink href={contactHref} className="mt-6 w-full">{project.ctaLabel}</ButtonLink>
            </AccentCard>
          </aside>
          <div className="max-w-[760px]">
            <h2 id="about-title" className="heading-2">{project.aboutTitle}</h2>
            <div className="prose-studio mt-6">{project.aboutDescription.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
        </div>
      </section>

      <section aria-labelledby="overview-title" className="section">
        <div className="site-wrap">
          <SectionHead id="overview-title" title="How to review this build" intro={project.overviewLead} />
          <ol className="grid gap-8 min-[961px]:grid-cols-3">
            {project.overviewPoints.map((pt, i) => {
              const [lead, ...rest] = pt.split(':');
              return (
                <li key={pt} className="relative p-6 pt-7 shadow-card" style={{ background: fillAt(i).tint, rotate: tiltAt(i) }}>
                  <span aria-hidden="true" className="tape tape-clear -top-2.5 left-[40%] h-5 w-[60px]" />
                  <span className="font-display text-4xl font-bold leading-none">{String(i + 1).padStart(2, '0')}</span>
                  {rest.length ? (
                    <>
                      <h3 className="mt-3 font-display text-title font-bold leading-tight">{lead}</h3>
                      <p className="mt-2 text-text">{rest.join(':').trim()}</p>
                    </>
                  ) : (
                    <p className="mt-2 text-text/90">{pt}</p>
                  )}
                </li>
              );
            })}
          </ol>
          <h3 className="mt-14 font-display text-3xl font-bold">Design priorities</h3>
          <p className="mt-1 text-muted">What the build set out to get right. These are intentions, not measured outcomes.</p>
          <TickList items={project.results.map((r) => r.label)} className="mt-5" />
          <div className="note relative mt-10 grid max-w-[760px] gap-3 p-6 text-text">
            <h3 className="font-display text-title font-bold leading-tight">What this page shows, and what it does not</h3>
            <p>It shows the problem the build set out to solve, the decisions behind it and what it demonstrates: {project.overviewLead.charAt(0).toLowerCase() + project.overviewLead.slice(1)}</p>
            <p>It does not show a paying client, live traffic, rankings, bookings or revenue, and none is claimed. Paid client work is on the <Link href="/works" className="font-semibold text-action-text underline underline-offset-4">Works page</Link>.</p>
            {service && <p>Related service: <Link href={service.href} className="font-semibold text-action-text underline underline-offset-4">{service.label}</Link> ({service.priced ? 'a priced package' : 'a custom quote'}).</p>}
          </div>
        </div>
      </section>

      <nav aria-label="More projects" className="section-tight">
        <div className="site-wrap grid gap-3 min-[761px]:grid-cols-2">
          {[{ p: previous, dir: 'Previous project' }, { p: next, dir: 'Next project' }].map(({ p, dir }) => (
            <Link key={dir} href={p.path} className="group/nx block border-l-4 border-yellow bg-surface p-6 shadow-card transition-colors hover:bg-note">
              <span className="mono-label text-micro text-muted">{dir === 'Previous project' ? '← ' : ''}{dir}{dir === 'Next project' ? ' →' : ''}</span>
              <span className="mt-1 block font-display text-title font-bold tracking-[-0.015em]">{p.title}</span>
              <span className="mt-1 block text-sm text-muted">{p.category}, {projectBadge(p)}</span>
            </Link>
          ))}
        </div>
      </nav>

      <EnquiryStep href={contactHref} label={project.ctaLabel} title="Want something like this for your business?" body="Use this project to show the direction you want. The real scope, content and checks come from your brief." />
    </>
  );
}
