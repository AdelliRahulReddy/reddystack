import type { Work, WorkType } from '@/types/database';
import { type Db, now, run, selectAll } from './db';

export type WorkGroups = {
  client: Work[];
  portfolio: Work[];
};

export async function listVisibleWorks(client: Db | null): Promise<Work[] | null> {
  return selectAll<Work>(client, 'works_list', 'SELECT * FROM works WHERE is_shown = 1 ORDER BY sort_order', [], ['is_shown']);
}

export async function listAllWorks(client: Db | null): Promise<Work[] | null> {
  return selectAll<Work>(client, 'works_list_all', 'SELECT * FROM works ORDER BY sort_order', [], ['is_shown']);
}

/** Splits works into the two labels that must never be mixed on the site. */
export function groupWorksByType(works: Work[]): WorkGroups {
  return works.reduce<WorkGroups>(
    (groups, work) => {
      const type: WorkType = work.work_type === 'client' ? 'client' : 'portfolio';
      groups[type].push(work);
      return groups;
    },
    { client: [], portfolio: [] },
  );
}

export type WorkInput = Partial<Work>;

export async function saveWork(client: Db | null, work: WorkInput): Promise<boolean> {
  if (!work.title?.trim() || !work.work_type) return false;
  const values = [
    work.title,
    work.work_type,
    work.client_name ?? '',
    work.description ?? '',
    work.image_url ?? '',
    work.link ?? '',
    work.is_shown === false ? 0 : 1,
    work.sort_order ?? 0,
  ];
  const changed = work.id
    ? await run(
        client,
        'work_save',
        `UPDATE works SET title = ?, work_type = ?, client_name = ?, description = ?, image_url = ?, link = ?,
         is_shown = ?, sort_order = ?, updated_at = ? WHERE id = ?`,
        [...values, now(), work.id],
      )
    : await run(
        client,
        'work_save',
        `INSERT INTO works (id, title, work_type, client_name, description, image_url, link, is_shown, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [crypto.randomUUID(), ...values],
      );
  return changed === 1;
}

export async function setWorkShown(client: Db | null, id: string, isShown: boolean): Promise<boolean> {
  return (await run(client, 'work_toggle', 'UPDATE works SET is_shown = ?, updated_at = ? WHERE id = ?', [isShown ? 1 : 0, now(), id])) === 1;
}
