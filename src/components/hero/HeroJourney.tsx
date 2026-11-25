'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

import { cn } from '@/lib/utils';
import s from './HeroJourney.module.css';

const AUTO_STEP_MS = 2800;

type Step = { title: string; body: string };

/**
 * Tap-through journey for the homepage hero: three steps beside a phone that
 * changes with each tap. It plays through once on its own and stops for good
 * the moment the visitor touches, clicks or focuses it. The steps follow the
 * ARIA tabs pattern (one tab stop, arrow keys, Home and End). Screens arrive
 * server-rendered, so only the tapping logic ships to the browser; the caption
 * and the reduced-motion still picture live in HomeJourney (server).
 */
export default function HeroJourney({ steps, screens }: { steps: readonly Step[]; screens: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const touched = useRef(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers = [1, 2].map((step) =>
      window.setTimeout(() => { if (!touched.current) setActive(step); }, AUTO_STEP_MS * step),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const stop = () => { touched.current = true; };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = steps.length - 1;
    const next = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const to = (next + steps.length) % steps.length;
    setActive(to);
    tabs.current[to]?.focus();
  };

  return (
    <div className={cn(s.interactive, 'grid items-center gap-6 min-[600px]:grid-cols-[minmax(0,1fr)_300px]')} onPointerDown={stop} onFocusCapture={stop}>
      <div role="tablist" aria-label="Steps of an enquiry" aria-orientation="vertical" className="grid gap-2 max-[599px]:order-2">
        {steps.map((step, i) => (
          <button
            key={step.title}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`hero-step-${i}`}
            tabIndex={active === i ? 0 : -1}
            aria-selected={active === i}
            aria-controls="hero-phone"
            onClick={() => { stop(); setActive(i); }}
            onKeyDown={onKeyDown}
            className={cn(
              'flex min-h-12 items-start gap-4 rounded-[var(--radius-card)] px-6 py-4 text-left transition-colors duration-200',
              active === i ? 'band-dark' : 'text-text hover:bg-surface',
            )}
          >
            <span className="font-display text-xl font-semibold leading-6 tabular-nums text-action-text">{i + 1}</span>
            <span>
              <span className="block font-semibold leading-6">{step.title}</span>
              <span className="mt-0.5 block text-small text-muted">{step.body}</span>
            </span>
          </button>
        ))}
      </div>

      <div id="hero-phone" role="tabpanel" aria-labelledby={`hero-step-${active}`} className={s.phone}>
        <div className={s.screen}>
          {screens.map((screen, i) => (
            <div key={i} className={s.slide} data-active={active === i ? '' : undefined} aria-hidden={active !== i}>
              {screen}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
