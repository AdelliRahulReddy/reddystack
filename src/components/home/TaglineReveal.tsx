'use client';

import { useEffect, useRef } from 'react';

/**
 * Large tagline (landing-page-design B11): words start at about 30% of the
 * text colour and turn full colour one at a time as they cross a line 60% down
 * the screen. Server-rendered at full colour, so it reads without JavaScript;
 * with reduced motion it simply stays full colour.
 */
export default function TaglineReveal({ lines, id }: { lines: readonly string[]; id: string }) {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>('[data-word]'));
    el.classList.add('is-armed');
    const io = new IntersectionObserver(
      (entries) => {
        // Words crossing together (one line) still light in reading order.
        entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => words.indexOf(a.target as HTMLElement) - words.indexOf(b.target as HTMLElement))
          .forEach((e, i) => {
            const w = e.target as HTMLElement;
            w.style.transitionDelay = `${i * 60}ms`;
            w.classList.add('is-lit');
            io.unobserve(w);
          });
      },
      { rootMargin: '0px 0px -40% 0px' },
    );
    words.forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, []);

  return (
    <h2 id={id} ref={root} className="tagline-reveal mx-auto max-w-[680px] heading-1">
      {lines.map((line, l) => (
        <span key={l} className="block">
          {line.split(' ').map((word, i) => (
            <span key={i} data-word>{word}{' '}</span>
          ))}
        </span>
      ))}
    </h2>
  );
}
