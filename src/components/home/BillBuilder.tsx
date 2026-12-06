'use client';

import Link from 'next/link';
import { useState } from 'react';

import { Wordmark } from '@/components/site/Wordmark';

export type BillItem = { id: string; name: string; price: number; monthly: boolean };

// Sticker fills with the text colour that passes 4.5:1 on each (design B).
const FILLS = [
  ['#F2C230', '#141414'],
  ['#1FA76A', '#141414'],
  ['#F2508F', '#141414'],
  ['#2D5BE3', '#FFFFFF'],
];
const TILTS = ['-2deg', '1deg', '-1deg', '2deg'];

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

/**
 * "Build your bill" (India page): tap a service sticker and the receipt adds
 * it, with one time and monthly totals kept apart. Prices come from the
 * services table. Automation is free with a website; bigger ones are quoted.
 * Without JavaScript the stickers and receipt still show the starting choice.
 */
export default function BillBuilder({ items, source }: { items: BillItem[]; source: string }) {
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(items.map((it, i) => [it.id, i === 1 || i === 3])));
  const chosen = items.filter((it) => on[it.id]);
  const total = (monthly: boolean) => chosen.filter((it) => it.monthly === monthly).reduce((sum, it) => sum + it.price, 0);
  const label = (it: BillItem) => `${inr(it.price)}${it.monthly ? ' a month' : ''}`;

  return (
    <div className="flex flex-wrap items-start justify-center gap-14">
      <div className="flex max-w-[520px] flex-[1_1_380px] flex-col items-start gap-3.5">
        {items.map((it, i) => {
          const pressed = !!on[it.id];
          const [bg, fg] = FILLS[i % FILLS.length];
          return (
            <button
              key={it.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setOn((s) => ({ ...s, [it.id]: !s[it.id] }))}
              className="zig lift flex min-h-14 cursor-pointer flex-wrap items-center gap-x-3.5 gap-y-1 px-8 py-4 text-left text-lg font-bold sm:text-xl"
              style={{ background: pressed ? bg : '#EDEAE3', color: pressed ? fg : '#141414', rotate: TILTS[i % TILTS.length] }}
            >
              <span aria-hidden="true" className="grid size-5 place-items-center border-2 border-current text-[13px]">{pressed ? '✓' : ''}</span>
              {it.name}
              <span className="mono-label text-xs">{label(it)}</span>
            </button>
          );
        })}
        <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted">
          Meta ad spend is paid to Meta, never part of our fee. Basic WhatsApp, call and form alerts are free with every website; bigger automations get a fixed quote.
        </p>
      </div>

      <div className="relative w-full max-w-[340px] flex-[0_1_340px] -rotate-[1.5deg] bg-surface px-6 pb-6 pt-7 shadow-[0_16px_34px_rgb(0_0_0/0.14)]">
        <span aria-hidden="true" className="tape tape-green -top-2.5 left-1/2 -ml-10 w-20" />
        <p className="text-center text-xl"><Wordmark /></p>
        <p className="mt-1 text-center mono-label text-[10px] font-normal text-muted">your bill, prices in INR</p>
        <div className="rule-dash my-4" />
        <ul aria-live="polite">
          {chosen.map((it) => (
            <li key={it.id} className="flex justify-between gap-4 py-1.5 font-mono text-xs uppercase tracking-[0.04em]">
              <span>{it.name}</span><span className="font-bold">{label(it)}</span>
            </li>
          ))}
          {chosen.length === 0 && <li className="hand py-2.5 text-center text-lg text-muted">tap a sticker to add it</li>}
        </ul>
        <div className="rule-dash my-4" />
        {[['One time', inr(total(false))], ['Every month', inr(total(true))], ['Hidden fees', '₹0']].map(([k, v]) => (
          <p key={k} className="flex justify-between py-1 font-mono text-xs uppercase tracking-[0.04em]"><span>{k}</span><span className="font-bold">{v}</span></p>
        ))}
        <Link href={`/contact?source=${source}`} className="btn mt-5 flex min-h-12 items-center justify-center gap-3 bg-action mono-label text-xs text-action-ink">
          Send me this as a plan <span aria-hidden="true">↗</span>
        </Link>
        <p aria-hidden="true" className="hand mt-3 text-center text-[17px]">thank you, come again ♥</p>
      </div>
    </div>
  );
}
