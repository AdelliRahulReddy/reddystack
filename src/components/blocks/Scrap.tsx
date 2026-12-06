import Link from 'next/link';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/**
 * Design B ("scrapbook") pieces shared by the inner pages, so every page
 * draws them the same way as the homepage: accent fills with the text colour
 * that passes 4.5:1 on each (ink on yellow, green, pink and orange; white on
 * blue), tick lists with a hand-drawn ring, cards with a slanted tab, taped
 * cards and sticky-note steps.
 */
export const FILLS = [
  { bg: '#F2C230', fg: '#141414', tint: '#FFF6B8' },
  { bg: '#2D5BE3', fg: '#FFFFFF', tint: '#D6E0FF' },
  { bg: '#F2508F', fg: '#141414', tint: '#FBD3E3' },
  { bg: '#1FA76A', fg: '#141414', tint: '#BFE8D2' },
  { bg: '#F06A3A', fg: '#141414', tint: '#F6E3A8' },
] as const;
export const fillAt = (i: number) => FILLS[i % FILLS.length];

const TILTS = ['-1deg', '0.8deg', '-0.6deg', '1.2deg'];
export const tiltAt = (i: number) => TILTS[i % TILTS.length];

/** A tick drawn inside a loose ring in an accent colour (the homepage promises style). */
export function Tick({ ring = '#1FA76A', className }: { ring?: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={cn('size-6 flex-none', className)}>
      <path d="M20 3C9 3 3 10 3 20s7 17 17 17 17-6 17-17S30 4 19 4" fill="none" stroke={ring} strokeWidth="3" strokeLinecap="round" />
      <path d="M12 21l6 6 11-14" fill="none" stroke="#141414" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Bullet list with ringed ticks; the ring colour walks through the accents. */
export function TickList({ items, className, itemClassName }: { items: ReactNode[]; className?: string; itemClassName?: string }) {
  return (
    <ul className={cn('grid gap-3', className)}>
      {items.map((item, i) => (
        <li key={i} className={cn('flex gap-3 text-text', itemClassName)}>
          <Tick ring={fillAt(i).bg} className="mt-0.5" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Card with a slanted tab on top in its accent colour and a 4px top border to match. */
export function AccentCard({
  label,
  fill = 0,
  tilt,
  as: Tag = 'div',
  className,
  bodyClassName,
  children,
}: {
  label: ReactNode;
  fill?: number;
  tilt?: string;
  as?: 'div' | 'li' | 'article' | 'aside';
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}) {
  const f = fillAt(fill);
  return (
    <Tag className={cn('flex flex-col', className)} style={tilt ? { rotate: tilt } : undefined}>
      <span aria-hidden="true" className="angle inline-block self-start py-2.5 pl-3.5 pr-11 mono-label text-[10px]" style={{ background: f.bg, color: f.fg }}>
        ✦ {label}
      </span>
      <div className={cn('flex flex-1 flex-col bg-surface p-6 shadow-card sm:p-7', bodyClassName)} style={{ borderTop: `4px solid ${f.bg}` }}>
        {children}
      </div>
    </Tag>
  );
}

/** White card held on by two strips of tape. */
export function TapedCard({ className, children, as: Tag = 'div' }: { className?: string; children: ReactNode; as?: 'div' | 'li' | 'aside' | 'section' }) {
  return (
    <Tag className={cn('relative bg-surface shadow-card', className)}>
      <span aria-hidden="true" className="tape -top-2.5 left-8 -rotate-3" />
      <span aria-hidden="true" className="tape tape-blue -top-2.5 right-8 rotate-3" />
      {children}
    </Tag>
  );
}

const NOTE_COLOURS = ['#FFF1A8', '#CDEFD9', '#FBD3E3', '#D6E0FF'];
const NOTE_TILTS = ['-1.5deg', '1.2deg', '-0.8deg', '1.5deg'];

/**
 * Numbered steps as taped sticky notes (the homepage "how it works").
 * Body text stays in Inter: steps are facts a reader relies on.
 */
export function StepNotes({ steps, className }: { steps: { title: string; body: ReactNode }[]; className?: string }) {
  return (
    <ol className={cn('flex flex-wrap justify-center gap-7', className)}>
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="lift relative min-w-0 flex-[1_1_240px] px-6 pb-7 pt-6 shadow-[0_12px_22px_rgb(0_0_0/0.12)] sm:max-w-[320px]"
          style={{ background: NOTE_COLOURS[i % NOTE_COLOURS.length], rotate: NOTE_TILTS[i % NOTE_TILTS.length] }}
        >
          <span aria-hidden="true" className="tape tape-clear -top-2.5 left-[40%] h-5 w-[60px]" />
          <p aria-hidden="true" className="font-display text-[40px] font-bold leading-none tracking-[-0.02em]">{String(i + 1).padStart(2, '0')}</p>
          <h3 className="mt-3 font-display text-[22px] font-bold leading-tight tracking-[-0.015em]">{step.title}</h3>
          <div className="mt-2.5 text-[15px] leading-relaxed text-text">{step.body}</div>
        </li>
      ))}
    </ol>
  );
}

/**
 * A taped index card listing links on dashed rows, each with an arrow
 * (Common requests, guide links, related reading). `title` is an optional
 * coloured tab; give it a heading level that fits the page.
 */
export function LinkListCard({
  title,
  links,
  fill = 0,
  className,
}: {
  title?: ReactNode;
  links: { href: string; label: ReactNode; note?: ReactNode }[];
  fill?: number;
  className?: string;
}) {
  const f = fillAt(fill);
  return (
    <TapedCard as="section" className={cn('px-6 pb-3 pt-8', className)}>
      {title && <h3 className="mb-3 inline-block px-3 py-1.5 mono-label text-[11px]" style={{ background: f.bg, color: f.fg }}>{title}</h3>}
      <ul>
        {links.map((l) => (
          <li key={l.href} className="rule-soft first:border-t-0">
            <Link href={l.href} className="group flex min-h-11 items-center justify-between gap-3 py-3 font-semibold text-text hover:text-action-text">
              <span>
                {l.label}
                {l.note && <span className="mt-1 block text-sm font-normal text-muted">{l.note}</span>}
              </span>
              <span aria-hidden="true" className="font-mono text-muted transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </TapedCard>
  );
}

/** A handwritten aside in the dark orange that passes on paper (decorative, never a fact). */
export function HandNote({ children, className }: { children: ReactNode; className?: string }) {
  return <p aria-hidden="true" className={cn('hand text-xl text-[#C9481A]', className)}>{children}</p>;
}
