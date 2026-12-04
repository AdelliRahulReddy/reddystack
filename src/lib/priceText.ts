import type { Service } from '../types/database.ts';
import { formatMoney } from './money.ts';

type PriceSource = Pick<Service, 'slug' | 'base_price' | 'currency'>;

/**
 * Swap {price:<slug>} in every string of plain data for the live price from
 * the admin price list. Without the database the words "our listed price"
 * stand in, so a placeholder never reaches the page. Imported assets (objects
 * with src) and class instances are left as they are.
 */
export function fillPriceText<T>(value: T, services: PriceSource[] | null): T {
  const fill = (v: unknown): unknown => {
    if (typeof v === 'string') {
      return v.replace(/\{price:([\w-]+)\}/g, (_, slug: string) => {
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
