import Link from 'next/link';

import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import { fillAt, tiltAt } from '@/components/blocks/Scrap';

const destinations = [
  { title: 'Pricing', body: 'Every public price, in rupees.', href: '/pricing' },
  { title: 'Services', body: 'Pages, ads and getting found on Google.', href: '/service' },
  { title: 'Works', body: 'Client work and our own projects.', href: '/works' },
  { title: 'Guides', body: 'Plain guides on ads, pages and search.', href: '/blog' },
];

/**
 * The 404 content. The root not-found wraps it in SiteChrome; the (site)
 * not-found renders it bare because the (site) layout already draws the
 * header and footer (rendering SiteChrome there doubled them).
 */
export default function NotFoundBody() {
  return (
    <>
      <section className="pb-10 pt-8 lg:pb-24 lg:pt-20">
        <div className="site-wrap">
          <p className="pill-label">Page not found</p>
          <h1 className="mt-4 max-w-[18ch] text-4xl leading-[1.04] lg:text-6xl">This page moved, or never existed.</h1>
          <svg aria-hidden="true" viewBox="0 0 220 14" className="draw mt-3 block h-3.5 w-[180px] sm:w-[220px]"><path d="M3 9 Q50 2 105 8 T217 5" fill="none" stroke="#F06A3A" strokeWidth="3" strokeLinecap="round" /></svg>
          <p className="mt-5 max-w-[48ch] text-muted">Start from the homepage, or pick one of the pages below.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="/">Back to the homepage</ButtonLink>
            <TextLink href="/contact">Ask Rahul directly</TextLink>
          </div>
        </div>
      </section>
      <section aria-labelledby="nf-dest" className="section pt-0">
        <div className="site-wrap">
          <h2 id="nf-dest" className="sr-only">Popular pages</h2>
          <ul className="grid gap-7 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
            {destinations.map((d, i) => (
              <li key={d.href} className="lift" style={{ rotate: tiltAt(i) }}>
                <Link href={d.href} className="block h-full bg-surface p-6 shadow-card transition-colors hover:bg-note" style={{ borderTop: `4px solid ${fillAt(i).bg}` }}>
                  <span className="block font-display text-[24px] font-bold text-text">{d.title}</span>
                  <span className="mt-1 block text-sm text-muted">{d.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <EnquiryStep id="nf-enquiry" />
    </>
  );
}
