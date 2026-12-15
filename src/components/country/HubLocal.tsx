import Link from 'next/link';

import { buttonOutline } from '@/components/blocks/ButtonLink';
import { hubCopy } from '@/content/countryHubs';
import type { HubFocus } from '@/content/hubFocus';
import { getMarketPlan } from '@/data/MarketConfig';

/** A hub's market answer (one buyer question with a priced example) and its local notes. */
export default function HubLocal({ code, focus, source }: { code: string; focus?: HubFocus; source: string }) {
  const copy = hubCopy[code];
  const contact = focus && `/contact?source=${source}&service=${focus.service}`;
  return (
    <>
      {focus && (
        <section aria-labelledby="hub-focus" className="section">
          <div className="site-wrap grid gap-4 lg:grid-cols-[1.25fr_1fr] lg:items-start">
            <div className="bento-surface rounded-[26px] border border-white/[0.09] bg-surface p-6 shadow-card sm:p-8">
              <span className="pill-label">{focus.label}</span>
              <h2 id="hub-focus" className="mt-3 heading-2">{focus.heading}</h2>
              <p className="mt-3 max-w-prose text-sm text-muted">{focus.intro}</p>
              <ul className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {focus.points.map((point) => (
                  <li key={point.title} className="border-t border-dashed border-white/[0.09] pt-3">
                    <h3 className="text-sm font-semibold text-text">{point.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{point.body}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <Link href={contact!} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-action px-5 text-sm font-semibold text-action-ink transition-colors hover:bg-action-hover">
                  {focus.cta} <span aria-hidden="true">↗</span>
                </Link>
                {focus.alt && <Link href={`/contact?source=${source}&service=${focus.alt.service}`} className={buttonOutline}>{focus.alt.cta}</Link>}
                <Link href={focus.link.href} className="inline-flex min-h-11 items-center text-sm text-muted underline underline-offset-4 hover:text-text">{focus.link.label}</Link>
              </div>
              <p className="mt-5 border-t border-dashed border-white/[0.09] pt-4 text-xs text-muted">
                {code === 'in' ? 'Related pages:' : 'More on this, from the main site (prices on these pages are in rupees):'}{' '}
                {focus.related.map((page, i) => (
                  <span key={page.href}>
                    {i > 0 && ' · '}
                    <Link href={page.href} className="underline underline-offset-4 hover:text-text">{page.label}</Link>
                  </span>
                ))}
              </p>
            </div>
            <figure className="bento-surface rounded-[26px] border border-white/[0.09] bg-surface p-6 shadow-card sm:p-8">
              <figcaption className="mono-label text-micro text-muted">{focus.example.caption}</figcaption>
              <dl className="mt-4 divide-y divide-dashed divide-white/[0.09]">
                {focus.example.rows.map(([term, value]) => (
                  <div key={term} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="text-sm text-muted">{term}</dt>
                    <dd className="text-right text-sm font-semibold text-text">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-muted">{focus.example.note}</p>
            </figure>
          </div>
        </section>
      )}

      {copy?.localNotes.length > 0 && (
        <section aria-labelledby="hub-local" className="section">
          <div className="site-wrap">
            <span className="pill-label">{getMarketPlan(code)?.countryName}</span>
            <h2 id="hub-local" className="mt-3 heading-2">{copy.localHeading}</h2>
            <p className="mt-3 max-w-prose text-muted">{copy.facts}</p>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {copy.localNotes.map((note, i) => (
                <li key={note.title} className="bento-surface rounded-3xl border border-white/10 p-6">
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  <h3 className="mt-5 text-xl font-semibold">{note.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{note.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
