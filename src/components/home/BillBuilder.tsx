'use client';

import Link from 'next/link';
import { useEffect, useState, useSyncExternalStore } from 'react';

import { formatInr } from '@/lib/money';
import { buildWhatsAppLink } from '@/lib/whatsapp';

export type BillItem = { id: string; name: string; price: number; monthly: boolean; includes: string; cta?: string };

type Props = { items: BillItem[]; source: string; currencyPrefix?: string; whatsappNumber: string };

function subscribeToHistory(notify: () => void) {
  window.addEventListener('popstate', notify);
  return () => window.removeEventListener('popstate', notify);
}

export default function BillBuilder({ items, source, currencyPrefix, whatsappNumber }: Props) {
  // Keep the static hub crawlable and honor the referring service after hydration.
  const requested = useSyncExternalStore(subscribeToHistory,
    () => new URLSearchParams(window.location.search).get('service'), () => null);
  const [selection, setSelected] = useState<string[] | null>(null);
  const selected = selection ?? [items.find(item => item.id === requested)?.id ?? 'landing-page-basic'];
  // Service shortcuts select a package before the browser follows the price anchor.
  useEffect(() => {
    function selectPackage(event: MouseEvent) {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-estimate-service]') : null;
      const id = link?.dataset.estimateService;
      if (id && items.some(item => item.id === id)) setSelected([id]);
    }
    document.addEventListener('click', selectPackage, true);
    return () => document.removeEventListener('click', selectPackage, true);
  }, [items]);
  const chosen = items.filter(item => selected.includes(item.id));
  const format = (value: number) => currencyPrefix ? currencyPrefix + value.toLocaleString('en-US') : formatInr(value);
  const total = (monthly: boolean) => format(chosen.reduce((sum, item) =>
    item.monthly === monthly ? sum + item.price : sum, 0));
  const brief = chosen.length
    ? `Please send me a quote for ${chosen.map(item => item.name).join(', ')}. One time ${total(false)}, monthly ${total(true)}.${selected.includes('meta-ads') ? ' Ad spend separate.' : ''}`
    : 'Please help me choose a service for my business.';
  const query = new URLSearchParams({ source, brief, estimate: '1' });
  for (const item of chosen) query.append('service', item.id);
  const contact = `/contact?${query}`;

  return (
    <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-[1.2fr_1fr]">
      <div className="grid gap-3">
        {items.map(item => {
          const on = selected.includes(item.id);
          return (
            <div key={item.id} className="card-soft overflow-hidden has-[button[aria-pressed=true]]:border-white/50">
              <button type="button" aria-pressed={on}
                onClick={() => setSelected(selected.includes(item.id) ? selected.filter(id => id !== item.id) : [...selected, item.id])}
                className="flex min-h-20 w-full cursor-pointer items-center gap-3 p-4 text-left sm:p-5">
                <span aria-hidden="true" className={`grid size-6 flex-none place-items-center rounded-full border border-white/30 ${on ? 'bg-white text-black' : ''}`}>{on ? '✓' : '+'}</span>
                <span className="flex flex-1 flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-sm font-medium tabular-nums text-text">{format(item.price)} {item.monthly ? '/ month' : 'once'}</span>
                </span>
              </button>
              {item.includes && <details className="px-5 pb-3 text-sm text-muted">
                <summary className="cursor-pointer py-2">What’s included</summary>
                <p className="whitespace-pre-line py-2">{item.includes}</p>
                {item.cta && <Link href={`/contact?source=${source}&service=${item.id}`} className="inline-flex min-h-11 items-center text-text underline underline-offset-4">{item.cta} ↗</Link>}
              </details>}
            </div>
          );
        })}
      </div>
      <aside className="bento-surface rounded-3xl border border-white/10 bg-surface p-5 sm:p-7 md:sticky md:top-24">
        <h3 className="text-xl font-semibold">Your estimate</h3>
        <p className="mt-2 text-sm text-muted">{chosen.map(item => item.name).join(' + ') || 'Choose a service to get started.'}</p>
        <dl aria-live="polite" aria-atomic="true" className="my-5 grid gap-3 border-y border-white/20 py-5">
          {[false, true].map(monthly => (
            <div key={String(monthly)} className="flex flex-wrap items-center justify-between gap-2">
              <dt className="text-sm text-muted">{monthly ? 'Every month' : 'One time'}</dt>
              <dd key={total(monthly)} className="quote-value text-2xl font-semibold tabular-nums">{total(monthly)}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm leading-relaxed text-muted">{selected.includes('meta-ads') ? 'Ad spend is separate and paid directly to Meta.' : 'This is an estimate. You can change your selection at any time.'}</p>
        <Link href={contact} prefetch={false} className="btn mt-5 flex min-h-12 items-center justify-center bg-action text-sm text-action-ink">
          {chosen.length ? 'Get a quote' : 'Help me choose'} ↗
        </Link>
        <a href={buildWhatsAppLink(whatsappNumber, brief)} target="_blank" rel="noreferrer" className="mt-2 flex min-h-11 items-center justify-center rounded-full border border-white/20 text-sm">
          Ask Rahul on WhatsApp ↗
        </a>
      </aside>
    </div>
  );
}
