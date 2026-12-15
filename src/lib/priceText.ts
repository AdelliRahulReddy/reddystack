import type { Service } from '../types/database.ts';
import { formatMoney } from './money.ts';

type PriceSource = Pick<Service, 'slug' | 'base_price' | 'currency'> & { delivery_time?: string | null };

const DELIVERY = /\{delivery:([\w-]+)\}/g;

/**
 * Swap {price:<slug>} in every string of plain data for the live price from
 * the admin price list. Without the database the words "our listed price"
 * stand in, so a placeholder never reaches the page. {delivery:<slug>} becomes
 * the service's delivery_time; a sentence whose delivery time is missing is
 * dropped, so no timeline is ever invented. Imported assets (objects with src)
 * and class instances are left as they are.
 */
export function fillPriceText<T>(value: T, services: PriceSource[] | null): T {
  const fill = (v: unknown): unknown => {
    if (typeof v === 'string') {
      const delivery = (slug: string) => services?.find((s) => s.slug === slug)?.delivery_time?.trim() ?? '';
      if (v.includes('{delivery:')) {
        v = v.split(/(?<=[.!?])\s+/)
          .filter((sentence) => [...sentence.matchAll(DELIVERY)].every((m) => delivery(m[1])))
          .join(' ')
          .replace(DELIVERY, (_, slug: string) => delivery(slug));
      }
      return (v as string).replace(/\{price:([\w-]+)\}/g, (_, slug: string) => {
        const service = services?.find((s) => s.slug === slug);
        return service ? formatMoney(service.base_price, service.currency) : 'our listed price';
      });
    }
    if (Array.isArray(v)) return v.map(fill);
    if (v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype && !('src' in v)) {
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]));
    }
    return v;
  };
  return fill(value) as T;
}

const usable = (s: PriceSource & { is_active?: unknown }) =>
  Number.isFinite(s.base_price) && s.base_price > 0 && s.is_active !== 0 && s.is_active !== false;

/** The India comparison promises two INR packages. Show it only when both fees are available. */
export function pricedComparison<T extends { rows: { a: string; b: string }[] }>(
  comparison: T | undefined, services: (PriceSource & { is_active?: unknown })[] | null,
): T | undefined {
  if (!comparison || !services) return undefined;
  const fees = comparison.rows.flatMap(({ a, b }) =>
    [...(a + ' ' + b).matchAll(/\{price:([\w-]+)\}/g)].map(match => match[1]));
  return new Set(fees).size === 2 && fees.every(slug =>
    services.some(s => s.slug === slug && s.currency === 'INR' && usable(s))) ? comparison : undefined;
}

/**
 * Cost rows that can be filled with real prices. A row whose {price:<slug>} has no usable price
 * (missing, inactive, zero, negative or no database) is dropped rather than shown as "our listed price".
 * Rows without a price (renewals) stay only while at least one priced row remains.
 */
export function pricedRows<R extends { text: string }>(rows: R[], services: (PriceSource & { is_active?: unknown })[] | null): R[] {
  const slugs = (text: string) => [...text.matchAll(/\{price:([\w-]+)\}/g)].map((m) => m[1]);
  const kept = rows.filter((row) => slugs(row.text).every((slug) => services?.some((s) => s.slug === slug && usable(s))));
  return kept.some((row) => slugs(row.text).length > 0) ? kept : [];
}
