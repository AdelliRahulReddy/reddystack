'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const key = 'reddystack.visited.v1';

const ordinal = new Intl.PluralRules('en-US', { type: 'ordinal' });
const suffix = { one: 'st', two: 'nd', few: 'rd', other: 'th', zero: 'th', many: 'th' };

async function readVisitors() {
  let legacy = false;
  try {
    const saved = localStorage.getItem(key);
    if (saved?.startsWith('number:')) {
      const number = Number(saved.slice(7));
      if (Number.isSafeInteger(number) && number > 0) return number;
    }
    legacy = saved === '1';
    if (!legacy && navigator.webdriver) return null;
    if (!legacy) localStorage.setItem(key, '1');
  } catch {
    return null;
  }
  const response = await fetch('/api/visitors', legacy ? {} : {
    method: 'POST', mode: 'same-origin', headers: { 'X-Visitor': 'first' }, keepalive: true,
  });
  if (!response.ok) {
    if (!legacy) localStorage.removeItem(key);
    return null;
  }
  const { total } = await response.json();
  // The old flag proves an exact position only when there was a single visitor.
  if ((legacy && total !== 1) || !Number.isSafeInteger(total) || total < 1) return null;
  localStorage.setItem(key, 'number:' + total);
  return total as number;
}

export default function VisitorWallLink() {
  const [position, setPosition] = useState<number | null>(null);
  useEffect(() => {
    let active = true;
    const listeners = new AbortController();
    function start(event?: Event) {
      if (event && !event.isTrusted) return;
      if (document.visibilityState !== 'visible') return;
      listeners.abort();
      const request = navigator.locks ? navigator.locks.request(key, readVisitors) : readVisitors();
      request.then(async result => {
        const value = await result;
        if (active) setPosition(value);
      }).catch(() => {});
    }
    // Restore known positions immediately. Count a new visitor only after input.
    let known = false;
    try {
      const saved = localStorage.getItem(key);
      known = saved === '1' || !!saved?.startsWith('number:');
    } catch {
      return;
    }
    if (known || navigator.userActivation?.hasBeenActive) {
      document.addEventListener('visibilitychange', start, { signal: listeners.signal });
      start();
    } else {
      for (const type of ['pointerdown', 'keydown', 'wheel']) {
        window.addEventListener(type, start, { passive: true, capture: true, signal: listeners.signal });
      }
    }
    return () => {
      active = false;
      listeners.abort();
    };
  }, []);

  return (
    <Link href="/community?view=wall#post" prefetch={false}
      className="visitor-link inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-dashed border-white/25 bg-surface px-3 py-1 text-xs text-text sm:gap-3 sm:pl-4">
      <span className="font-mono font-medium tabular-nums text-muted">
        {position === null ? 'Builders Wall' : <>You&rsquo;re the {position.toLocaleString('en-US')}{suffix[ordinal.select(position)]} visitor</>}
      </span>
      <span className="visitor-action inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/10 px-2.5 py-1.5 font-semibold">
        Share a post
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16.6 9.5A7 7 0 1 1 10.5 3" />
          <path className="visitor-arrow" d="M9 11l8-8m-5 0h5v5" />
        </svg>
      </span>
    </Link>
  );
}
