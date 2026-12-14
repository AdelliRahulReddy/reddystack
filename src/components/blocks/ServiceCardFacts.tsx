import LineIcon from './LineIcon';
import { Tick } from './Scrap';

import type { Service } from '@/types/database';
import { formatInr } from '@/lib/money';

/**
 * Read-only facts for one service: price, billing label, includes/excludes
 * (each a single TEXT line) and delivery time. Used by the services cards and
 * the calculator so both read the same DB row the same way.
 */
export default function ServiceCardFacts({ service, showPrice = true }: { service: Service; showPrice?: boolean }) {
  return (
    <>
      {showPrice && <p className="flex items-baseline gap-2">
        <span className="font-display text-4xl font-bold leading-none tracking-[-0.02em] tabular-nums text-text">{formatInr(service.base_price)}</span>
        <span className="mono-label text-label text-muted">{service.billing_type === 'monthly' ? 'per month' : 'one time'}</span>
      </p>}

      {(service.includes || service.excludes) && (
        <ul className="mt-4 grid gap-2 text-sm">
          {service.includes && (
            <li className="flex gap-3"><Tick className="-mt-0.5" /><span><span className="sr-only">Includes: </span>{service.includes}</span></li>
          )}
          {service.excludes && (
            <li className="flex gap-3 text-muted"><LineIcon name="close" className="mx-1 mt-0.5 size-4 flex-none" /><span><span className="sr-only">Not included: </span>{service.excludes}</span></li>
          )}
        </ul>
      )}

      {/* One-time work has a delivery date; a monthly service (SEO, ads) only has an expected timeline, never a promised result. */}
      {service.delivery_time && (
        <p className="rule-soft mt-5 pt-3 mono-label text-label text-muted">
          {service.billing_type === 'monthly' ? 'Typical timeline: ' : 'Ready in: '}
          <span className="inline-block max-w-full align-bottom whitespace-normal [overflow-wrap:anywhere]">{service.delivery_time}</span>
          {service.billing_type === 'monthly' && '. An estimate, not a promise of results.'}
        </p>
      )}
    </>
  );
}
