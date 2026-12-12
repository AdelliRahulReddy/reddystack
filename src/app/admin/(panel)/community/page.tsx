import Link from 'next/link';
import { requireAdmin } from '@/lib/admin';
import { getDb, selectAll } from '@/lib/db';
import type { Entry } from '@/lib/community';
import { Post } from '@/components/community/Sketch';
import { moderate } from './actions';

export const dynamic = 'force-dynamic';
type Item = Entry & { blocked:number; status:string; reason:string; reports:string };
const tabs = ['pending','reported','approved','hidden','blocked','history'];
const control = 'rounded-full border border-white/30 px-4 py-2 text-sm hover:bg-white/10';

export default async function Review({searchParams}: {searchParams: Promise<{status?:string;page?:string}>}) {
  await requireAdmin();
  const params = await searchParams;
  const tab = tabs.find(item => item===params.status) ?? 'pending';
  const page = /^\d{1,4}$/.test(params.page ?? '') ? Number(params.page) : 0;
  const db = await getDb();
  const url = '/admin/community?status='+tab;
  const filter = tab==='reported' ? 'r.post_id IS NOT NULL' : tab==='blocked' ? 'a.blocked=1' : 'p.status=?';
  const logs = tab === 'history' ? await selectAll<{seq:number;event:string;reason:string;created_at:string;name:string;id:string}>(
    db,'wall_log',`SELECT h.seq,h.event,h.reason,h.created_at,p.name,p.id FROM community_history h
    JOIN community_posts p ON p.id=h.post_id ORDER BY h.seq DESC LIMIT 13 OFFSET ?`,[page*12]) : [];
  const rows = tab === 'history' ? [] : await selectAll<Item>(db,'wall_review',`
    SELECT p.id,p.name,p.message,p.drawing,p.topic,p.status,p.reason,a.blocked,a.trusted,
      group_concat(r.reason, ', ') AS reports FROM community_posts p
    JOIN community_people a ON a.author_key=p.author_key
    LEFT JOIN community_reports r ON r.post_id=p.id AND r.resolved=0
    WHERE ${filter} GROUP BY p.id ORDER BY p.created_at DESC,p.id LIMIT 13 OFFSET ?`,
    filter.includes('?') ? [tab,page*12] : [page*12]);
  const count = (rows?.length ?? 0) + (logs?.length ?? 0);
  return <>
    <h1 className="text-3xl font-semibold">Community reviews</h1>
    <nav className="my-6 flex flex-wrap gap-5">{tabs.map(s =>
      <Link aria-current={s===tab?'page':undefined} href={'/admin/community?status='+s} key={s} className="capitalize aria-[current]:underline">{s}</Link>)}</nav>
    {!rows || !logs ? <p>Database unavailable</p> : !count && <p>Nothing here yet.</p>}
    {logs?.slice(0,12).map(log => <p key={log.seq} className="border-b border-white/10 py-4 text-sm">
      {log.created_at.slice(0,16).replace('T',' ')} UTC · {log.name} · {log.id.slice(0,8)} · <strong>{log.event}</strong> · {log.reason}
    </p>)}
    {!!rows?.length && <>
      <form id="batch" action={moderate} className="mb-6 flex flex-wrap gap-3">
        <button className={control} name="action" value="approve">Approve selected</button>
        <button className={control} name="action" value="reject">Hide selected</button>
        {tab==='reported' && <button className={control} name="action" value="dismiss">Dismiss selected reports</button>}
      </form>
      <div className="grid items-start gap-8 md:grid-cols-2">
        {rows.slice(0,12).map(row => <section key={row.id} className="min-w-0">
          <label className="mb-2 flex items-center gap-3 text-sm"><input type="checkbox" form="batch" name="id" value={row.id} />
            {row.id.slice(0,8)} · {row.status} · {row.reason}</label>
          {row.reports && <p className="mb-2 text-sm">Reported for {row.reports}</p>}
          <Post entry={row} />
          <form action={moderate} className="mt-3 flex flex-wrap gap-2">
            <input type="hidden" name="id" value={row.id} />
            {row.status!=='approved' && <button name="action" value="approve" className={control}>Approve</button>}
            {row.status!=='hidden' && <button name="action" value="reject" className={control}>Hide</button>}
            <button name="action" value={row.blocked?'unblock':'block'} className={control}>{row.blocked?'Unblock':'Block'} contributor</button>
            <button name="action" value={row.trusted?'untrust':'trust'} className={control}>{row.trusted?'Remove badge':'Award trusted badge'}</button>
          </form>
        </section>)}
      </div>
    </>}
    <div className="mt-6 flex gap-4">
      {page>0 && <Link href={url+'&page='+(page-1)}>Previous</Link>}
      {count>12 && <Link href={url+'&page='+(page+1)}>Next</Link>}
    </div>
  </>;
}
