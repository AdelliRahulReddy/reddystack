import type { Enquiry, EnquiryStatus, NewEnquiry } from '@/types/database';
import type { Attribution } from './attribution';
import { type Db, now, run, selectAll } from './db';

/** Attribution columns in INSERT order (migration 0003). */
export const attributionValues = (a: Attribution) =>
  [a.landing_page, a.source_page, a.market, a.channel, a.utm_source, a.utm_medium, a.utm_campaign];

/** Inserts an enquiry and returns its UUID (made in the app). */
export async function insertEnquiry(
  client: Db | null,
  payload: NewEnquiry & { quote_id?: string | null },
): Promise<string | null> {
  const id = crypto.randomUUID();
  const changed = await run(
    client,
    'enquiry_insert',
    `INSERT INTO enquiries (id, name, business_name, phone, email, service_interest, message, source, quote_id, status, landing_page, source_page, market, channel, utm_source, utm_medium, utm_campaign)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?, ?, ?, ?, ?, ?)`,
    [id, payload.name, payload.business_name, payload.phone, payload.email, payload.service_interest, payload.message, payload.source, payload.quote_id ?? null, ...attributionValues(payload.attribution)],
  );
  return changed === 1 ? id : null;
}

export type EnquiryFilter = { status?: EnquiryStatus };

export async function listEnquiries(client: Db | null, filter: EnquiryFilter = {}): Promise<Enquiry[] | null> {
  return filter.status
    ? selectAll<Enquiry>(client, 'enquiries_list', 'SELECT * FROM enquiries WHERE status = ? ORDER BY created_at DESC', [filter.status])
    : selectAll<Enquiry>(client, 'enquiries_list', 'SELECT * FROM enquiries ORDER BY created_at DESC');
}

export type EnquiryUpdate = {
  status?: EnquiryStatus;
  notes?: string;
  follow_up_date?: string | null;
};

export async function updateEnquiry(client: Db | null, id: string, patch: EnquiryUpdate): Promise<boolean> {
  // COALESCE keeps a field unchanged when it is not sent; follow_up_date may be cleared to NULL.
  const changed = await run(
    client,
    'enquiry_update',
    `UPDATE enquiries SET status = COALESCE(?, status), notes = COALESCE(?, notes),
     follow_up_date = CASE WHEN ? THEN ? ELSE follow_up_date END, updated_at = ? WHERE id = ?`,
    [patch.status ?? null, patch.notes ?? null, 'follow_up_date' in patch ? 1 : 0, patch.follow_up_date ?? null, now(), id],
  );
  return changed === 1;
}
