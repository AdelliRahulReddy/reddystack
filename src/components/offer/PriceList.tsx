import Link from 'next/link';

import { formatInr } from '@/lib/money';
import type { Service } from '@/types/database';

/**
 * Every service as one row: what it is, its price, and whether it is one-time
 * or monthly. Read from the services table. Rows are a tone step on the white
 * section, so they need no outline.
 */
export default function PriceList({ services }: { services: Service[] }) {
  return (
    <ul className="grid gap-2">
      {services.map((service) => (
        <li key={service.id}>
          <Link
            href={`/calculator?pick=${service.slug}`}
            className="group/price grid gap-x-8 gap-y-2 rounded-[var(--radius-card)] bg-surface px-6 py-6 shadow-card transition-colors duration-200 hover:bg-surface-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-8"
          >
            <span>
              <span className="block font-semibold text-text">{service.name}</span>
              <span className="mt-1 block text-small text-muted">{service.description}</span>
            </span>
            <span className="flex items-baseline gap-2 sm:justify-end">
              <span className="heading-5 tabular-nums text-text">{formatInr(service.base_price)}</span>
              <span className="text-small text-muted">{service.billing_type === 'monthly' ? 'per month' : 'one time'}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
