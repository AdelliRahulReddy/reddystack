import type { NewEnquiry } from '@/types/database';
import type { QuoteTotals } from './quote';
import type { Db } from './db';
import { attributionValues } from './enquiries';

export type QuoteLine =
  | { kind: 'bundle'; bundle_id: string; name: string; price: number }
  | { kind: 'service'; service_id: string; name: string; price: number }
  | { kind: 'option'; option_id: string; name: string; price: number };

export type CreateQuoteInput = {
  lines: QuoteLine[];
  totals: QuoteTotals;
  ad_spend_estimate: number;
  enquiry: NewEnquiry;
};

export type CreateQuoteResult = {
  quote_id: string;
};

/**
 * Calculator submit path: one quotes row, one quote_items row per selected
 * service/option, and one enquiries row (status "new") linked to the quote,
 * written in one D1 batch so it all saves or none of it does.
 */
export async function createQuote(client: Db | null, input: CreateQuoteInput): Promise<CreateQuoteResult | null> {
  if (!client) return null;
  const quoteId = crypto.randomUUID();
  const e = input.enquiry;

  // quote_items has no bundle column, so a bundle line is stored price-only; its name is in items_summary.
  const items = input.lines.map((line) =>
    client
      .prepare('INSERT INTO quote_items (id, quote_id, service_id, option_id, price) VALUES (?, ?, ?, ?, ?)')
      .bind(
        crypto.randomUUID(),
        quoteId,
        line.kind === 'service' ? line.service_id : null,
        line.kind === 'option' ? line.option_id : null,
        line.price,
      ),
  );

  try {
    await client.batch([
      client
        .prepare('INSERT INTO quotes (id, total_one_time, total_monthly, ad_spend_estimate, items_summary) VALUES (?, ?, ?, ?, ?)')
        .bind(quoteId, input.totals.total_one_time, input.totals.total_monthly, input.ad_spend_estimate, input.lines.map((l) => l.name).join(', ')),
      ...items,
      client
        .prepare(
          `INSERT INTO enquiries (id, name, business_name, phone, email, service_interest, message, source, quote_id, status, landing_page, source_page, market, channel, utm_source, utm_medium, utm_campaign)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?, ?, ?, ?, ?, ?)`,
        )
        .bind(crypto.randomUUID(), e.name, e.business_name, e.phone, e.email, e.service_interest, e.message, e.source, quoteId, ...attributionValues(e.attribution)),
    ]);
  } catch (error) {
    console.error('quote_insert_failed', { reason: error instanceof Error ? error.message : String(error) });
    return null;
  }
  return { quote_id: quoteId };
}
