'use client';

import { builderAction } from './events';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useSyncExternalStore, useMemo, useState } from 'react';
import { digest, readable, recommended, subject, type Update } from '@/lib/community';


const practice = {
  Models: ['Compare two model responses on the same brief', 'learn#challenges'],
  Tools: ['Find a free tool for your next build', 'stack#directory'],
  Development: ['Try a small development challenge', 'learn#challenges'],
  Design: ['Test a colour pair in the playground', 'stack#playground'],
};

function subscribe(refresh: () => void) {
  window.addEventListener('storage', refresh);
  window.addEventListener('reading-list', refresh);
  return () => {
    window.removeEventListener('storage', refresh);
    window.removeEventListener('reading-list', refresh);
  };
}
function snapshot() {
  try { return localStorage.getItem('rs-reading'); } catch { return null; }
}

export default function Feed({ news, asOf }: { news: Update[]; asOf: number }) {
  const router = useRouter();
  const [category,setCategory] = useState('All topics');
  const [limit,setLimit] = useState(6);
  useEffect(() => {
    const refresh = () => { if (!document.hidden) router.refresh(); };
    const timer = setInterval(refresh, 1800000);
    return () => clearInterval(timer);
  },[router]);
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  const [filter,setFilter] = useState(digest(news,asOf).length >= 4 ? 'Daily' : 'Latest');
  const [error,setError] = useState('');
  const saved = useMemo<Update[]>(() => {
    try {
      const data = JSON.parse(raw ?? '[]');
      if (Array.isArray(data)) return data.filter(readable);
    } catch { /* Bookmarks are optional. */ }
    return [];
  },[raw]);
  function save(item: Update, marked: boolean) {
    const next = marked ? saved.filter(x => x.link !== item.link) : [item,...saved];
    try { localStorage.setItem('rs-reading', JSON.stringify(next)); window.dispatchEvent(new Event('reading-list')); setError(''); if(!marked) builderAction('save_story'); }
    catch { setError('This browser could not save the link. Enable site storage and try again.'); }
  }
  const byTopic = news.filter(item => category === 'All topics' || subject(item) === category);
  const list = filter === 'Saved' ? saved : filter === 'Daily' ? digest(byTopic,asOf) :
    filter === 'For you' ? recommended(byTopic,saved) : byTopic;
  const rows = list.filter(item => category === 'All topics' || subject(item) === category);
  const next = rows[0] && practice[subject(rows[0])];
  return <section className="min-w-0" id="briefing">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold tracking-tight">Builder briefing</h2>
          <select className="min-h-11 rounded-full border border-white/15 bg-surface px-3 text-xs" aria-label="Topic"
            value={category} onChange={e => {setCategory(e.target.value); setLimit(6);}}>
            {['All topics','Models','Tools','Design','Development'].map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="club-filters mt-3" aria-label="Filter updates" role="group">
          {['Daily','Latest','For you','Saved'].map(f => <button key={f} aria-pressed={filter===f} onClick={() => {setFilter(f); setLimit(6);}}>{f}</button>)}
        </div>
        {filter==='For you' && <p className="mt-4 text-sm text-muted">{saved.length ? 'Ordered by the topics and sources you save on this device.' : 'Save updates to personalise this list.'}</p>}
        {filter==='Daily' && <p className="mt-4 text-sm text-muted">Up to five stories from the past 24 hours.</p>}
        {error && <p role="alert">{error}</p>}
        <ul className="mt-4 divide-y divide-white/10">
          {rows.slice(0,limit).map(item => {
            const marked = saved.some(x => x.link === item.link);
            return <li key={item.link} className="flex items-center gap-2 py-4">
              <a href={item.link} target="_blank" rel="noreferrer" className="group min-w-0 flex-1">
                <span className="text-xs text-muted">{item.source} · {subject(item)} · {new Date(item.date).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})}</span>
                <h3 className="mt-1 text-base font-semibold leading-snug group-hover:underline sm:text-lg">{item.title} <span className="text-muted">↗</span></h3>
              </a>
              <button aria-label={'Save ' + item.title} aria-pressed={marked} onClick={() => save(item,marked)}
                className="grid size-11 shrink-0 place-items-center rounded-full text-muted hover:bg-white/10 aria-pressed:text-white">
                <svg width="19" height="19" viewBox="0 0 24 24" fill={marked ? 'currentColor' : 'none'} stroke="currentColor" strokeLinejoin="round" strokeWidth="1.7" aria-hidden="true"><path d="M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5Z"/></svg>
              </button>
            </li>;
          })}
        </ul>
        {next && filter !== 'Saved' && <Link href={'/community?view='+next[1]} className="block border-t border-white/10 py-4 text-sm hover:underline">
          <span className="bk-kicker mr-2">Try it</span>{next[0]} ↗
        </Link>}
        {rows.length > limit && <button className="mt-3 min-h-11 rounded-full border border-white/15 px-5 text-sm hover:bg-white/10" onClick={() => setLimit(limit+6)}>Show more ↓</button>}
        {!rows.length && <p className="py-4 text-sm text-muted" role="status">{category !== 'All topics' ? 'Nothing in this topic yet. Try All topics.' : filter === 'Daily' ? 'No updates in the last 24 hours.' : filter === 'Saved' ? 'Bookmark an update to find it here on this device.' : 'Updates are unavailable right now. Explore a lesson or tool while you wait.'}</p>}
  </section>;
}
