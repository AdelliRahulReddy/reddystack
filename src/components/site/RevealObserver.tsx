'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const surfaces = '.bento-surface, .card-soft, .hero-links > a, .btn, .border-sweep';
const tracks = '.marq-wrap, .marq, .step-spin, .shimmer-chip, .border-sweep, .lead-flow, .profile-picture, .role-cycle';
const cards = '.bento-surface, .card-soft, .hero-links > a';

export default function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.site-theme');
    if (!root || !('IntersectionObserver' in window)) return;
    const signature = root.querySelector('.studio-signature');
    const signatureWatch = signature && new IntersectionObserver(([entry], watch) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('signature-near');
        watch.disconnect();
      }
    }, { rootMargin: '900px' });
    if (signature) signatureWatch?.observe(signature);
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const el = entry.target;
        el.classList.toggle('offscreen', !entry.isIntersecting);
        if (entry.isIntersecting && el.classList.contains('awaiting-entry')) {
          el.classList.replace('awaiting-entry', 'is-revealed');
        }
      }
    });
    // Observe the actual cards, including those below the fold in a stacked mobile hero.
    // An already visible opening card keeps its CSS animation through hydration.
    const candidates = motion.matches && pathname !== '/community' ? root.querySelectorAll<HTMLElement>(
      '.section > .site-wrap > *, .service-art, ' + cards,
    ) : [];
    const fold = window.innerHeight;
    // Measure before changing styles. Don't replay a reveal over already painted content.
    const pending = Array.from(candidates).filter(el => {
      // Community panels stream independently and may still be hydrating.
      if (el.closest('.club')) return false;
      if (el.matches(cards) && el.parentElement?.closest('.bento-surface, .card-soft')) return false;
      // Querying geometry in a skipped subtree forces the browser to lay it out.
      if (el.checkVisibility?.({ contentVisibilityAuto: true }) === false) return true;
      const rect = el.getBoundingClientRect();
      return rect.top >= fold || rect.bottom <= 0;
    });
    for (const el of pending) {
      if (el.matches(cards)) el.classList.add('scroll-card');
      el.classList.add('awaiting-entry');
      observer.observe(el);
    }
    root.querySelectorAll(tracks).forEach(el => observer.observe(el));

    let frame = 0;
    let active: HTMLElement | null = null;
    function reset() {
      cancelAnimationFrame(frame);
      active?.removeAttribute('data-lit');
      active = null;
    }
    function pointer(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      const el = event.target instanceof Element ? event.target.closest<HTMLElement>(surfaces) : null;
      if (el !== active) reset();
      if (!el) return;
      active = el;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        el.style.setProperty('--px', (x + .5) * 100 + '%');
        el.style.setProperty('--py', (y + .5) * 100 + '%');
        el.style.setProperty('--dx', String(x));
        el.style.setProperty('--dy', String(y));
        el.dataset.lit = '';
      });
    }
    const toggle = root.querySelector('.motion-toggle');
    function sync() {
      reset();
      root?.classList.toggle('motion-paused', document.hidden);
      root?.removeEventListener('pointermove', pointer);
      if (!document.hidden && motion.matches && fine.matches && toggle?.getAttribute('data-paused') !== 'true') {
        root?.addEventListener('pointermove', pointer, { passive: true });
      }
    }
    const changes = new MutationObserver(sync);
    if (toggle) changes.observe(toggle, {attributes:true, attributeFilter:['data-paused']});
    sync();
    motion.addEventListener('change', sync);
    fine.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    root.addEventListener('pointerleave', reset);
    return () => {
      reset();
      signatureWatch?.disconnect();
      observer.disconnect();
      changes.disconnect();
      root.removeEventListener('pointermove', pointer);
      root.removeEventListener('pointerleave', reset);
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', sync);
      fine.removeEventListener('change', sync);
    };
  }, [pathname]);
  return null;
}
