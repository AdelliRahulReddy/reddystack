import { headers } from 'next/headers';
import { getAdminEmail } from '@/lib/admin';
import { getDb } from '@/lib/db';

export async function GET() {
  if (!await getAdminEmail(await headers())) return new Response(null,{status:403});
  const db = await getDb();
  if (!db) return new Response(null,{status:503});
  const data = await db.prepare(`SELECT
    (SELECT count(*) FROM community_posts WHERE status='pending') AS pending,
    (SELECT count(DISTINCT post_id) FROM community_reports WHERE resolved=0) AS reports,
    (SELECT count(*) FROM community_posts WHERE created_at>=?) AS today,
    (SELECT max(seq) FROM community_history) AS version`).bind(new Date().toISOString().slice(0,10)).first();
  return Response.json(data,{headers:{'Cache-Control':'private, no-store'}});
}
