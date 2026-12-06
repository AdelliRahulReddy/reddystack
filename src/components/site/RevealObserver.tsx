'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Section blocks rise; `.rvt` cards (design B) also tilt into place.
const SELECTOR = '.site-theme .section > .site-wrap > *, .site-theme .rvt';

/**
 * Scroll reveal (landing-page-design B7) with IntersectionObserver: each block
 * of a section rises and fades in once. Blocks already on screen are marked
 * revealed before hiding starts, so nothing flashes. Does nothing with reduced
 * motion, and without JavaScript the CSS never hides anything.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const blocks = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR));
    const fold = window.innerHeight;
    for (const el of blocks) if (el.getBoundingClientRect().top < fold) el.classList.add('is-revealed');
    document.documentElement.classList.add('reveal-on');

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('is-revealed');
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    for (const el of blocks) if (!el.classList.contains('is-revealed')) io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
