'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/admin';
import { getDb, now } from '@/lib/db';

export async function moderate(form: FormData) {
  await requireAdmin();
  const ids = [...new Set(form.getAll('id').filter((id): id is string => typeof id==='string' && /^[a-f0-9-]{36}$/.test(id)))];
  const action = String(form.get('action'));
  if (!ids.length || ids.length > 12 || !['approve','reject','dismiss','block','unblock','trust','untrust'].includes(action)) return;
  const db = await getDb();
  if (!db) throw new Error('Database unavailable.');
  const time = now();
  const statements = ids.flatMap(id => {
    const queries = [];
    if (action==='approve' || action==='reject') {
      const status = action==='approve' ? 'approved' : 'hidden';
      queries.push(db.prepare(`UPDATE community_posts SET status=?,reason='Studio decision',
        approved_at=CASE WHEN ?='approved' THEN coalesce(approved_at,?) ELSE approved_at END WHERE id=?`).bind(status,status,time,id));
    } else if (action!=='dismiss') {
      const column = action==='block' || action==='unblock' ? 'blocked' : 'trusted';
      queries.push(db.prepare('UPDATE community_people SET '+column+'=? WHERE author_key=(SELECT author_key FROM community_posts WHERE id=?)')
        .bind(action.startsWith('un') ? 0 : 1,id));
    }
    if (['approve','reject','dismiss','block'].includes(action))
      queries.push(db.prepare('UPDATE community_reports SET resolved=1 WHERE post_id=?').bind(id));
    queries.push(db.prepare(`INSERT INTO community_history(post_id,event,reason,created_at)
      SELECT id,?,'Studio decision',? FROM community_posts WHERE id=?`).bind(action,time,id));
    return queries;
  });
  await db.batch(statements);
  revalidatePath('/community');
  revalidatePath('/admin/community');
}
