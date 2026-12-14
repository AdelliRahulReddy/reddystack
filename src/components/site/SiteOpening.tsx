'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import { Wordmark } from './Wordmark';
import { buildersLink } from './navigation';

const destinations = [
  { name: 'Studio', href: '/', description: 'Hire us for websites, SEO and ads.' },
  { name: 'Builders', href: buildersLink.href, description: 'Learn, try tools and share your work.' },
] as const;

const subscribe = () => () => {};
const client = () => false;
const server = () => true;

const openingMs = 3000;

// On a direct visit the browser can paint the links well before React starts.
// Run this fixed script inside the nav before its contents are parsed. Only
// the development build accepts the replay query for comparing the two routes.
const firstPaint = `(() => {
  const el = document.currentScript.parentElement;
  el.dataset.initial = 'true';
  const key = 'reddystack-opening-' + el.dataset.section;
  try {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash || scrollY > 0) return;
    if (sessionStorage.getItem(key) && !(${process.env.NODE_ENV === 'development'} && new URLSearchParams(location.search).get('intro') === 'replay')) return;
    sessionStorage.setItem(key, 'seen');
  } catch { return; }
  el.dataset.play = 'true';
  const finish = () => {
    delete el.dataset.play;
    removeEventListener('scroll', finish);
    removeEventListener('pointerdown', finish, true);
    el.removeEventListener('focusin', finish);
  };
  addEventListener('scroll', finish, { once: true, passive: true });
  addEventListener('pointerdown', finish, { once: true, capture: true });
  el.addEventListener('focusin', finish);
  setTimeout(finish, ${openingMs});
})();`;

/** The intro uses the space of the section links. No page or navigation waits for it. */
export default function SiteOpening({ current }: { current: 'Studio' | 'Builders' }) {
  const panel = useRef<HTMLElement>(null);
  const initialHTML = useSyncExternalStore(subscribe, client, server);

  useLayoutEffect(() => {
    const node = panel.current;
    // Client navigation inserts the nav without executing its inline script.
    if (!node || node.dataset.initial || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const replay = process.env.NODE_ENV === 'development' && new URLSearchParams(location.search).get('intro') === 'replay';
    const key = 'reddystack-opening-' + current;
    try {
      if (!replay && (sessionStorage.getItem(key) || location.hash || window.scrollY > 0)) return;
      sessionStorage.setItem(key, 'seen');
    } catch {
      // Storage blocked. Keep the two routes available without replaying the animation.
      return;
    }
    node.dataset.play = 'true';
    const finish = () => { delete node.dataset.play; };
    const timer = window.setTimeout(finish, openingMs);
    window.addEventListener('scroll', finish, { once: true, passive: true });
    window.addEventListener('pointerdown', finish, { once: true, capture: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', finish);
      window.removeEventListener('pointerdown', finish, true);
    };
  }, [current]);

  return (
    <nav ref={panel} suppressHydrationWarning aria-label="Explore ReddyStack" data-section={current}
      className="site-opening relative mx-auto mb-4 grid w-full max-w-64 grid-cols-2 rounded-full border border-transparent lg:mb-6"
      onFocus={e => { delete e.currentTarget.dataset.play; }}>
      {initialHTML && <script dangerouslySetInnerHTML={{ __html: firstPaint }} />}
      <div className="opening-signature" aria-hidden="true">
        <Wordmark /><span>{current}</span>
      </div>
      {destinations.map(({ name, href, description }) => (
        <Link key={name} href={href} aria-current={name === current ? 'page' : undefined}
          title={description}
          className="opening-path flex min-h-11 min-w-0 items-center justify-center rounded-full px-3 text-muted aria-[current=page]:text-white hover:text-white">
          <span className="flex items-center gap-2 text-sm font-medium tracking-tight">
            {name}
            <span aria-hidden="true" className="opening-indicator">{name === current ? '✦' : '↗'}</span>
          </span>
          <span className="sr-only">{description}</span>
        </Link>
      ))}
    </nav>
  );
}
