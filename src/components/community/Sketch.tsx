'use client';

import Link from 'next/link';
import Report from './Report';
import { useState } from 'react';
import { inks, type Entry, type Stroke } from '@/lib/community';

export function Lines({ drawing, replay = false }: { drawing: Stroke[]; replay?: boolean }) {
  return drawing.map(({ink, points}, i) => (
    <polyline key={i} points={points.length === 2 ? [...points,...points].join(' ') : points.join(' ')}
      fill="none" stroke={inks[ink]} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round"
      pathLength="1" className={replay ? 'wall-replay' : undefined}
      style={replay ? { animationDelay: i * Math.min(280, 3800 / drawing.length) + 'ms' } : undefined} />
  ));
}

export function Post({ entry, local }: { entry: Entry; local?: boolean }) {
  const [play, setPlay] = useState(0);
  const drawing: Stroke[] = JSON.parse(entry.drawing);
  return <article id={"post-" + entry.id} className="card-soft min-w-0 overflow-hidden p-5 [overflow-wrap:anywhere]">
    <div className="flex items-start justify-between gap-3 text-sm"><strong>{entry.profile ? <Link className="hover:underline" href={'/community?view=wall&by='+entry.profile}>{entry.name}</Link> : entry.name}
      {!!entry.trusted && <span title="Trusted contributor" aria-label="Trusted contributor" className="ml-1">✦</span>}</strong><span className="text-muted">{entry.topic}</span></div>
    {drawing.length > 0 && <div className="relative mt-4">
      <svg role="img" aria-label={'Sketch by ' + entry.name} viewBox="0 0 400 240" className="w-full rounded-2xl bg-[#101012]">
        <Lines key={play} drawing={drawing} replay={play > 0} />
      </svg>
      <button type="button" onClick={() => setPlay(n => n+1)} className="absolute right-2 bottom-2 min-h-10 rounded-full bg-black/75 px-3 text-xs motion-reduce:hidden">↻ Replay</button>
    </div>}
    <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed">{entry.message}</p>
    {local !== undefined && <Report id={entry.id} local={local} />}
  </article>;
}
