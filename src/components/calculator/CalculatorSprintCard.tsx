import type { Bundle } from '@/types/database';
import { formatInr } from '@/lib/money';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { offerHeadline, offerSentence, planLabel } from '@/content/plainOffer';

/** The lead offer as a tickable calculator item, read from the bundles row. */
export default function CalculatorSprintCard({ bundle, on, onToggle }: { bundle: Bundle; on: boolean; onToggle: () => void }) {
  return (
    <article
      id={`pick-${bundle.slug}`}
      className={cn('relative scroll-mt-[calc(var(--header-h)+16px)] border-2 border-text p-6 shadow-card transition-colors sm:p-8', on ? 'bg-note' : 'bg-surface')}
    >
      <button type="button" aria-pressed={on} onClick={onToggle} className="flex w-full items-start gap-4 text-left">
        <span
          aria-hidden="true"
          className={cn(
            'grid size-7 flex-none place-items-center border-2 border-text text-sm font-bold leading-none transition-colors',
            on ? 'bg-yellow text-text' : 'bg-surface text-transparent',
          )}
        >
          ✓
        </span>
        <span>
          <span className="pill-label">{planLabel}</span>
          <span className="mt-3 block font-display text-[24px] font-bold leading-tight">{offerHeadline}</span>
          <span className="mt-1 block text-muted-foreground">{offerSentence}</span>
        </span>
      </button>
      <div className="mt-6 flex items-center justify-between gap-4">
        <span className="heading-5">{formatInr(bundle.fixed_price)}</span>
        <Badge>One time</Badge>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Ad spend is extra and paid directly to Meta, not to us.</p>
      {bundle.guarantee_text && (
        <p className="rule-dash mt-4 pt-4 text-sm text-ivory">
          <strong className="text-action-text">Guarantee:</strong> {bundle.guarantee_text}
        </p>
      )}
    </article>
  );
}
