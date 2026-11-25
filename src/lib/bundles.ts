import type { Bundle } from '@/types/database';
import { type Db, now, run, selectAll } from './db';

export async function listBundles(client: Db | null): Promise<Bundle[] | null> {
  return selectAll<Bundle>(client, 'bundles_list', 'SELECT * FROM bundles ORDER BY id', [], ['is_active']);
}

export type BundleUpdate = Pick<Bundle, 'name' | 'description' | 'fixed_price' | 'guarantee_text' | 'is_active'>;

/** Admin only: edits an existing bundle (the lead offer). */
export async function updateBundle(client: Db | null, id: string, patch: BundleUpdate): Promise<boolean> {
  const changed = await run(
    client,
    'bundle_save',
    'UPDATE bundles SET name = ?, description = ?, fixed_price = ?, guarantee_text = ?, is_active = ?, updated_at = ? WHERE id = ?',
    [patch.name, patch.description, patch.fixed_price, patch.guarantee_text, patch.is_active ? 1 : 0, now(), id],
  );
  return changed === 1;
}
