'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

export default function ProjectPreview() {
  const [phone, setPhone] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-muted">reelsxpress.com</span>
        <div role="group" aria-label="Preview size" className="flex rounded-full border border-white/15 p-1">
          {['Desktop', 'Phone'].map((label, i) => (
            <button key={label} type="button" aria-pressed={phone === Boolean(i)}
              className="min-h-10 cursor-pointer rounded-full px-3 text-xs aria-pressed:bg-white aria-pressed:text-black"
              onClick={() => setPhone(Boolean(i))}>{label}</button>
          ))}
        </div>
      </div>
      <div className="project-screen mt-3 touch-pan-y touch-pinch-zoom overflow-auto rounded-xl border border-white/10 bg-black/40"
        onTouchStart={event => {
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchEnd={event => {
          const start = touch.current;
          touch.current = null;
          if (!start) return;
          const point = event.changedTouches[0];
          const dx = point.clientX - start.x;
          if (Math.abs(dx) > Math.max(48, 2 * Math.abs(point.clientY - start.y))) setPhone(dx < 0);
        }}
        tabIndex={0} role="region" aria-label="ReelsXpress screenshot. Scroll to explore.">
        <Image key={String(phone)} loading={phone ? 'eager' : 'lazy'} src={phone ? '/assets/img/reelsxpress-phone.webp' : '/assets/img/reelsxpress-desktop.webp'}
          width={phone ? 390 : 1280} height={phone ? 844 : 880}
          alt={`ReelsXpress ${phone ? 'phone' : 'desktop'} homepage with occasion selection and booking app previews`}
          className={phone ? 'mx-auto h-auto w-full max-w-72' : 'h-auto w-full'} />
      </div>
      <p className="mt-2 text-xs text-muted sm:hidden">Swipe sideways to switch views.</p>
    </div>
  );
}
