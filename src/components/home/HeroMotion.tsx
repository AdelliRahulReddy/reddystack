'use client';

import { useEffect, useRef, useState } from 'react';

const ROLES = [
  'Founder · India & Global',
  'Local SEO · Google Maps',
  'Websites · Next.js',
  'Meta Ads · WhatsApp',
] as const;

export function RoleMorph() {
  return (
    <div className="role-cycle mono-label text-micro text-muted" aria-hidden="true">
      {ROLES.map(role => <span key={role}>{role}</span>)}
    </div>
  );
}

const journey = [
  ['Search', 'A customer finds your business on Google or in an ad.'],
  ['Website', 'They view your services and prices on their phone.'],
  ['Enquiry', 'They send their name and what they need.'],
  ['WhatsApp', 'You receive the details and can reply directly.'],
];

export function EnquiryTicker({ india }: { india: boolean }) {
  const stages = journey.map((stage, i) => india && i === 2
    ? ['Enquiry', 'They send their PIN code and request a quote.']
    : stage);
  const [step, setStep] = useState<number | null>(null);
  return (
    <div className="lead-flow" data-manual={step !== null || undefined}>
      <div className="flow-caption">
        {stages.map(([name, line], i) => (
          <span key={name} aria-hidden={step === null || step !== i} data-active={i === step}>{line}</span>
        ))}
      </div>
      <div className="flow-steps" aria-label="How we work" role="group">
        {stages.map(([name], i) => (
          <button type="button" key={name} onClick={() => setStep(step === i ? null : i)}
            aria-pressed={i === step} aria-label={name + '. ' + stages[i][1]}>
            <span aria-hidden="true" />{name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SlideToWhatsApp({ href }: { href: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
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
    window.open(href, '_blank', 'noopener,noreferrer');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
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
      aria-label={done ? "Opening WhatsApp..." : "Tap or slide to chat on WhatsApp"}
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
        movedRef.current = Math.max(movedRef.current, Math.abs(delta));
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
      className="relative flex h-11 w-full touch-pan-y touch-pinch-zoom cursor-pointer select-none items-center justify-center overflow-hidden rounded-full border border-dashed border-white/25 bg-[#18181c] px-12 text-xs font-medium transition-colors hover:border-white/50 focus-visible:outline-2 focus-visible:outline-white"
    >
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
        {done ? 'Opening WhatsApp...' : 'Tap or slide to chat'}
      </span>
    </div>
  );
}
