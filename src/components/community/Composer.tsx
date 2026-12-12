'use client';

import { builderAction } from './events';

import { useRouter } from 'next/navigation';
import { useRef, useState, type FormEvent, type PointerEvent } from 'react';
import { EnquiryTurnstile } from '@/components/contact/EnquiryTurnstile';
import { inks, maxPoints, topics, type Stroke, type Topic } from '@/lib/community';
import { Lines } from './Sketch';

export default function Composer({ local, topic, screening }: { local: boolean; topic: Topic; screening: boolean }) {
  const router = useRouter();
  const [published,setPublished] = useState('');
  const [drawing, setDrawing] = useState<Stroke[]>([]);
  const [ink, setInk] = useState(0);
  const [token, setToken] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'sent'>('idle');
  const active = useRef<number | null>(null);
  const count = drawing.reduce((n, line) => n + line.points.length / 2, 0);

  function draw(event: PointerEvent<SVGSVGElement>, start = false) {
    if (!event.isPrimary || state !== 'idle') return;
    const svg = event.currentTarget;
    if (start) {
      if (event.button !== 0 || drawing.length >= 60 || count >= maxPoints) return;
      svg.setPointerCapture(event.pointerId);
      active.current = event.pointerId;
    }
    if (event.pointerId !== active.current) return;
    const rect = svg.getBoundingClientRect();
    const x = Math.round(400 * (event.clientX - rect.left) / rect.width);
    const y = Math.round(240 * (event.clientY - rect.top) / rect.height);
    if (x < 0 || x > 400 || y < 0 || y > 240) return;
    setDrawing(prev => {
      if (prev.reduce((n,s) => n + s.points.length/2, 0) >= maxPoints) return prev;
      if (start) return [...prev, { ink, points:[x,y] }];
      const last = prev.at(-1);
      if (!last || Math.hypot(x-last.points.at(-2)!,y-last.points.at(-1)!) < 2) return prev;
      return [...prev.slice(0,-1), { ...last, points:[...last.points,x,y] }];
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (state !== 'idle') return;
    if (!local && !token) { setError('Please complete the security check.'); return; }
    setState('busy');
    setError('');
    try {
      const result = await fetch('/api/community', {
        method:'POST', headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ name:data.get('name'), message:data.get('message'), topic:data.get('topic'), drawing, token }),
      });
      if (result.ok) {
        const post = await result.json();
        setPublished(post.pending ? '' : post.id);
        setState('sent');
        builderAction('wall_post');
        router.refresh();
        return;
      }
      setError((await result.json()).error || 'Please try again.');
    } catch { setError('Could not send. Your draft is still here.'); }
    setToken('');
    setAttempt(n => n + 1);
    setState('idle');
  }

  if (state === 'sent') return <div role="status" className="card-soft p-8">
    <h2 className="text-2xl font-semibold">{published ? 'Posted to the wall' : 'Saved privately'}</h2>
    <p className="mt-2 text-muted">{published ? <a className="underline underline-offset-4" href={'#post-'+published}>See your post ↓</a> : 'This post needs an extra check. It will appear once approved.'}</p>
    <button className="mt-5 min-h-11 underline" onClick={() => { setDrawing([]); setToken(''); setState('idle'); }}>Create another</button>
  </div>;

  return <form method="post" action="/api/community" onSubmit={submit} className="card-soft grid gap-6 p-4 sm:p-7 md:grid-cols-2">
    <div className="min-w-0">
      <noscript>Enable JavaScript to draw and submit a post.</noscript>
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">Sketch pad</h2>
        <span className="text-xs text-muted">Optional · {drawing.length} {drawing.length === 1 ? 'stroke' : 'strokes'}</span>
      </div>
      <svg className="wall-pad mt-4 w-full touch-none select-none rounded-2xl" viewBox="0 0 400 240"
        aria-label="Optional sketch area. Draw with a finger or pointer, or just write a note."
        onPointerDown={e => draw(e,true)} onPointerMove={e => draw(e)} onLostPointerCapture={() => {active.current = null;}}>
        {!drawing.length && <text x="200" y="125" textAnchor="middle" fill="#aaaab2" className="hand text-2xl">Draw here</text>}
        <Lines drawing={drawing} />
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-1">
        {inks.map((color,i) => <button type="button" key={color} className="grid size-10 place-items-center" aria-pressed={ink === i}
          aria-label={['Chalk','Lilac','Mint','Butter'][i]} onClick={() => setInk(i)}>
          <span className={'size-5 rounded-full ' + (ink === i ? 'outline outline-offset-4 outline-white' : '')} style={{backgroundColor:color}} />
        </button>)}
        <button type="button" className="ml-auto min-h-11 px-2 text-sm disabled:opacity-50" disabled={!drawing.length} onClick={() => setDrawing(d => d.slice(0,-1))}>Undo</button>
        <button type="button" className="min-h-11 px-2 text-sm disabled:opacity-50" disabled={!drawing.length} onClick={() => setDrawing([])}>Clear</button>
      </div>
      {(count >= maxPoints || drawing.length >= 60) && <p role="status" className="text-sm">Canvas full. Undo a stroke to keep drawing.</p>}
    </div>
    <fieldset className="grid min-w-0 gap-4 text-sm" disabled={state === 'busy'}>
      <div className="grid gap-3 sm:grid-cols-2">
        <label>Display name<input required name="name" maxLength={32} autoComplete="nickname" placeholder="Your alias" /></label>
        <label>Topic<select name="topic" defaultValue={topic}>{topics.map(t => <option key={t}>{t}</option>)}</select></label>
      </div>
      <label>Your note<textarea required name="message" rows={4} maxLength={240} placeholder="What did you build, discover or fix? Share one detail that helped." /></label>
      <p className="text-xs leading-relaxed text-muted">Share your own work under a public alias. A cookie keeps your score. {screening ? 'We send submissions to OpenAI for safety checks.' : 'Sketches need a manual check before they appear.'}</p>
      {!local && <EnquiryTurnstile key={attempt} action="wall_post" onToken={setToken} />}
      {error && <p role="alert">{error}</p>}
      <button className="club-button" type="submit">{state === 'busy' ? 'Sending…' : 'Post to wall ↗'}</button>
    </fieldset>
  </form>;
}
