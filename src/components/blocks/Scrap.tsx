import Link from 'next/link';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

/**
 * Dark monochrome bento pieces shared by inner pages so every route reads
 * as one cohesive surface system (inspired by aashuu.me).
 */
export const FILLS = [
  { bg: '#1A1A1E', fg: '#F5F5F7', tint: '#161619' },
  { bg: '#1D1D22', fg: '#F5F5F7', tint: '#161619' },
  { bg: '#18181C', fg: '#F5F5F7', tint: '#141418' },
  { bg: '#1C1C21', fg: '#F5F5F7', tint: '#151519' },
  { bg: '#1A1A1F', fg: '#F5F5F7', tint: '#161619' },
] as const;
export const fillAt = (i: number) => FILLS[i % FILLS.length];

const TILTS = ['0deg', '0deg', '0deg', '0deg'];
export const tiltAt = (i: number) => TILTS[i % TILTS.length];

/** Minimal check icon inside a hairline ring. */
export function Tick({ ring = 'rgb(255 255 255 / 0.25)', className }: { ring?: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={cn('size-6 flex-none', className)}>
      <circle cx="20" cy="20" r="17" fill="none" stroke={ring} strokeWidth="2" />
      <path d="M13 20.5l5 5 10-12" fill="none" stroke="#F5F5F7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Bullet list with ringed checks. */
export function TickList({ items, className, itemClassName }: { items: ReactNode[]; className?: string; itemClassName?: string }) {
  return (
    <ul className={cn('grid gap-3', className)}>
      {items.map((item, i) => (
        <li key={i} className={cn('flex gap-3 text-text', itemClassName)}>
          <Tick className="mt-0.5" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Bento card with a subtle pill label header and specular top hairline. */
export function AccentCard({
  label,
  fill = 0,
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
    <Tag className={cn('flex flex-col rounded-2xl border border-white/10 bg-surface shadow-[inset_0_1px_0_rgb(255_255_255/0.07)]', className)}>
      <div className="px-6 pt-5 sm:px-7">
        <span aria-hidden="true" className="inline-flex rounded-full border border-white/12 px-3 py-1 mono-label text-micro" style={{ background: f.bg, color: f.fg }}>
          ✦ {label}
        </span>
      </div>
      <div className={cn('flex flex-1 flex-col p-6 pt-4 sm:p-7 sm:pt-4', bodyClassName)}>
        {children}
      </div>
    </Tag>
  );
}

/** Elevated dark bento card. */
export function TapedCard({ className, children, as: Tag = 'div' }: { className?: string; children: ReactNode; as?: 'div' | 'li' | 'aside' | 'section' }) {
  return (
    <Tag className={cn('relative rounded-2xl border border-white/10 bg-surface shadow-[inset_0_1px_0_rgb(255_255_255/0.07)]', className)}>
      {children}
    </Tag>
  );
}

const NOTE_COLOURS = ['#121214', '#151518', '#121214', '#151518'];

/** Numbered step cards in clean dark monochrome. */
export function StepNotes({ steps, className }: { steps: { title: string; body: ReactNode }[]; className?: string }) {
  return (
    <ol className={cn('grid gap-4 sm:grid-cols-2 lg:grid-cols-4', className)}>
      {steps.map((step, i) => (
        <li
          key={step.title}
          className="lift relative min-w-0 rounded-2xl border border-white/10 p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.07)]"
          style={{ background: NOTE_COLOURS[i % NOTE_COLOURS.length] }}
        >
          <p aria-hidden="true" className="mono-label text-xs text-muted">{String(i + 1).padStart(2, '0')}</p>
          <h3 className="mt-3 font-display text-title font-bold leading-tight tracking-[-0.015em] text-text">{step.title}</h3>
          <div className="mt-2.5 text-sm leading-relaxed text-muted">{step.body}</div>
        </li>
      ))}
    </ol>
  );
}

/** A dark bento card listing links on hairline rows. */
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
    <TapedCard as="section" className={cn('px-6 pb-3 pt-6', className)}>
      {title && <h3 className="mb-3 inline-flex rounded-full border border-white/12 px-3 py-1 mono-label text-label" style={{ background: f.bg, color: f.fg }}>{title}</h3>}
      <ul>
        {links.map((l) => (
          <li key={l.href} className="rule-soft first:border-t-0">
            <Link href={l.href} className="group flex min-h-11 items-center justify-between gap-3 py-3 font-semibold text-text hover:text-white">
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

/** Subtle muted script aside (decorative, never a fact). */
export function HandNote({ children, className }: { children: ReactNode; className?: string }) {
  return <p aria-hidden="true" className={cn('hand text-xl text-muted', className)}>{children}</p>;
}
