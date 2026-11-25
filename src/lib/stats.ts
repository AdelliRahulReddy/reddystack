import type { EnquiryStatus } from '@/types/database';
import { type Db, selectAll } from './db';

const EMPTY_STATUS_COUNTS: Record<EnquiryStatus, number> = {
  new: 0,
  contacted: 0,
  quoted: 0,
  won: 0,
  lost: 0,
};

export async function countEnquiriesByStatus(client: Db | null): Promise<Record<EnquiryStatus, number> | null> {
  const rows = await selectAll<{ status: string; n: number }>(
    client,
    'enquiry_status_count',
    'SELECT status, COUNT(*) AS n FROM enquiries GROUP BY status',
  );
  if (!rows) return null;
  const counts = { ...EMPTY_STATUS_COUNTS };
  for (const row of rows) if (row.status in counts) counts[row.status as EnquiryStatus] = row.n;
  return counts;
}

export async function countEnquiriesSince(client: Db | null, sinceIso: string): Promise<number | null> {
  const rows = await selectAll<{ n: number }>(client, 'enquiry_count_since', 'SELECT COUNT(*) AS n FROM enquiries WHERE created_at >= ?', [sinceIso]);
  return rows ? (rows[0]?.n ?? 0) : null;
}

export type PickedService = { name: string; count: number };

/** Most-picked services from the calculator's quote_items (service lines). */
export async function listMostPickedServices(client: Db | null, limit = 6): Promise<PickedService[] | null> {
  return selectAll<PickedService>(
    client,
    'most_picked',
    `SELECT s.name AS name, COUNT(*) AS count FROM quote_items qi JOIN services s ON s.id = qi.service_id
     GROUP BY s.name ORDER BY count DESC LIMIT ?`,
    [limit],
  );
}
