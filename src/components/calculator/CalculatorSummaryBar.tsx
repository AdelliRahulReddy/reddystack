import { formatInr } from '@/lib/money';
import type { QuoteTotals } from '@/lib/quote';

/**
 * Phone-only running total, fixed to the bottom of the screen so the price
 * stays visible while services are ticked. Hidden from 961px, where the quote
 * panel is sticky beside the list.
 */
export default function CalculatorSummaryBar({ totals, count }: { totals: QuoteTotals; count: number }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-[95] border-t border-white/15 bg-surface shadow-[0_-6px_24px_#0003] pb-[env(safe-area-inset-bottom,0px)] min-[961px]:hidden">
      <div className="site-wrap flex items-center justify-between gap-2 py-3">
        <dl className="grid grid-cols-2 gap-x-3 text-xs text-muted-foreground" aria-live="polite">
          <div>
            <dt>One time</dt>
            <dd className="font-display text-sm sm:text-lg font-semibold text-ivory">{formatInr(totals.total_one_time)}</dd>
          </div>
          <div>
            <dt>Monthly</dt>
            <dd className="font-display text-sm sm:text-lg font-semibold text-ivory">{formatInr(totals.total_monthly)}</dd>
          </div>
        </dl>
        <a href="#calc-quote" className="inline-flex min-h-11 items-center rounded-full bg-action shrink-0 px-3 text-xs font-semibold text-action-ink">
          {count > 0 ? `See quote (${count})` : 'See quote'}
        </a>
      </div>
    </div>
  );
}
