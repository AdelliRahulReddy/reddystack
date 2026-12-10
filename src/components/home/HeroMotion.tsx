'use client';

import { useEffect, useRef, useState } from 'react';

const ROLES = [
  'Founder · India & Global',
  'Websites · Next.js',
  'Local SEO · Google Maps',
  'Meta Ads · WhatsApp',
] as const;

const STEPS = ['Ad Click', 'WhatsApp', 'Booked', 'Report'] as const;

/**
 * Subtle cycling role/service label matching aashuu.me's hero morph.
 * Starts immediately on SSR text so first paint never flashes or hides content.
 */
export function RoleMorph() {
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let swapTimer = 0;
    const id = window.setInterval(() => {
      setFading(true);
      swapTimer = window.setTimeout(() => {
        setIndex((i) => (i + 1) % ROLES.length);
        setFading(false);
      }, 220);
    }, 2800);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(swapTimer);
    };
  }, []);

  return (
    <p
      className="mono-label text-[10px] tracking-[0.12em] text-muted transition-[opacity,filter,transform] duration-200"
      style={fading ? { opacity: 0.25, filter: 'blur(3px)', transform: 'translateY(-2px)' } : undefined}
    >
      {ROLES[index]}
    </p>
  );
}

/**
 * Live 3-step vertical ticker inside Enquiry Stack with faded top/bottom masks
 * and an active monochrome spinner dot (aashuu.me RepoXray motif).
 */
export function EnquiryTicker() {
  const [active, setActive] = useState(1);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % STEPS.length), 1900);
    return () => window.clearInterval(id);
  }, []);

  const prev = STEPS[(active - 1 + STEPS.length) % STEPS.length];
  const curr = STEPS[active];
  const next = STEPS[(active + 1) % STEPS.length];

  return (
    <div aria-hidden="true" className="relative flex w-[76px] flex-none flex-col gap-[2px] overflow-hidden sm:w-[86px]">
      <span className="flex h-[15px] items-center gap-1 px-1.5 text-[8.5px] text-muted/45 transition-all duration-300">
        <span className="size-1 flex-none rounded-full bg-white/35" />
        <span className="truncate">{prev}</span>
      </span>
      <span className="flex h-[17px] items-center gap-1 rounded-full border border-white/25 bg-surface-2 px-1.5 text-[9px] font-medium text-text shadow-[0_0_10px_rgb(255_255_255/0.06)] transition-all duration-300">
        <span className="step-spin size-1.5 flex-none rounded-full border border-white/35 border-t-white" />
        <span className="truncate">{curr}</span>
      </span>
      <span className="flex h-[15px] items-center gap-1 px-1.5 text-[8.5px] text-muted/45 transition-all duration-300">
        <span className="size-1 flex-none rounded-full border border-white/25" />
        <span className="truncate">{next}</span>
      </span>
    </div>
  );
}

/**
 * Draggable (or tap-activated) slide-to-WhatsApp pill inspired by aashuu.me's
 * interactive contact slider. Uses touch-none + pointer refs + native anchor
 * click fallback so both mobile drag and tap always launch WhatsApp cleanly.
 */
export function SlideToWhatsApp({ href }: { href: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const startX = useRef(0);
  const dragRef = useRef(0);
  const movedRef = useRef(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [done, setDone] = useState(false);

  const maxSlide = () => {
    const w = trackRef.current?.clientWidth ?? 220;
    return Math.max(80, w - 44);
  };

  const launchWhatsApp = () => {
    const limit = maxSlide();
    dragRef.current = limit;
    setDragX(limit);
    setDone(true);
    const opened = window.open(href, '_blank', 'noopener,noreferrer');
    if (!opened) {
      linkRef.current?.click();
      window.setTimeout(() => {
        window.location.assign(href);
      }, 60);
    }
    window.setTimeout(() => {
      setDone(false);
      dragRef.current = 0;
      setDragX(0);
    }, 1600);
  };

  return (
    <div
      ref={trackRef}
      role="button"
      tabIndex={0}
      aria-label="Slide or tap to chat on WhatsApp"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          launchWhatsApp();
        }
      }}
      onClick={() => {
        if (movedRef.current < 8 && !done) {
          launchWhatsApp();
        }
      }}
      onPointerDown={(e) => {
        setDragging(true);
        movedRef.current = 0;
        startX.current = e.clientX - dragRef.current;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if synthetic event lacks pointer capture.
        }
      }}
      onPointerMove={(e) => {
        if (!dragging) return;
        const limit = maxSlide();
        const delta = e.clientX - startX.current;
        movedRef.current = Math.max(movedRef.current, Math.abs(delta - dragRef.current));
        const next = Math.max(0, Math.min(limit, delta));
        dragRef.current = next;
        setDragX(next);
      }}
      onPointerUp={(e) => {
        if (!dragging) return;
        setDragging(false);
        try {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
        } catch {
          // Ignore release failures.
        }
        const limit = maxSlide();
        if (dragRef.current >= limit * 0.48) {
          launchWhatsApp();
        } else if (movedRef.current >= 8) {
          dragRef.current = 0;
          setDragX(0);
        }
      }}
      onPointerCancel={() => {
        setDragging(false);
        dragRef.current = 0;
        setDragX(0);
      }}
      className="relative flex h-11 w-full touch-none cursor-pointer select-none items-center justify-center overflow-hidden rounded-full border border-dashed border-white/25 bg-[#18181c] px-12 text-xs font-medium transition-colors hover:border-white/50 focus-visible:outline-2 focus-visible:outline-white"
    >
      <a ref={linkRef} href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" className="sr-only">
        WhatsApp
      </a>
      <span
        aria-hidden="true"
        style={{ width: `${dragX + 40}px` }}
        className={`pointer-events-none absolute inset-y-0 left-0 rounded-full bg-white/[0.08] ${dragging ? '' : 'transition-[width] duration-200'}`}
      />
      <span
        aria-hidden="true"
        style={{ transform: `translate3d(${dragX}px, 0, 0)` }}
        className={`pointer-events-none absolute left-1 grid size-9 place-items-center rounded-full bg-action text-sm font-bold text-action-ink shadow-sm ${dragging ? '' : 'transition-transform duration-200'}`}
      >
        {done ? '✓' : '→'}
      </span>
      <span className="shimmer-chip pointer-events-none relative z-10 text-xs font-medium tracking-wide">
        {done ? 'Opening WhatsApp...' : 'slide to WhatsApp'}
      </span>
    </div>
  );
}
