'use client';

import { builderAction } from './events';

import Link from 'next/link';
import { useState, useSyncExternalStore } from 'react';
import type { Lesson } from '@/lib/community';
import { notes, paths, quick, tools } from './library';

const key = 'rs-builders-v1';
function subscribe(refresh: () => void) {
  window.addEventListener('storage', refresh);
  window.addEventListener(key, refresh);
  return () => {
    window.removeEventListener('storage', refresh);
    window.removeEventListener(key, refresh);
  };
}
function snapshot() {
  try {return localStorage.getItem(key);} catch {return null;}
}
function parse(value:string|null):string[] {
  try {
    const data = JSON.parse(value ?? '[]');
    if (Array.isArray(data)) return data.filter(i=>typeof i==='string');
  } catch { /* A damaged list is treated as empty. */ }
  return [];
}
function useCollection() {
  return parse(useSyncExternalStore(subscribe,snapshot,()=>null));
}

function Mark({id,done=false}:{id:string;done?:boolean}) {
  const marked = useCollection().includes(id);
  const [error,setError]=useState(false);
  function toggle() {
    const current = parse(snapshot());
    try {
      localStorage.setItem(key,JSON.stringify(marked ? current.filter(x=>x!==id) : [...current,id]));
      window.dispatchEvent(new Event(key));
      setError(false);
      if (!marked) builderAction(done ? (id.startsWith('brief-')?'challenge_complete':'lesson_complete') : tools.some(t=>t[0]===id)?'save_tool':'save_note');
    } catch {setError(true);}
  }
  return <><button className="bk-mark" aria-pressed={marked} onClick={toggle}>
    {marked ? (done ? '✓ Completed' : '✓ Saved') : done ? 'Mark complete' : '+ Save'}
  </button>{error && <span role="alert" className="text-xs">Storage unavailable on this device.</span>}</>;
}

export function Tool({item,featured=false}:{item: typeof tools[number];featured?:boolean}) {
  const [name,type,description,url,access]=item;
  return <article className="bk-tile flex flex-col">
    <div className="bk-row"><span className="bk-kicker">{featured ? 'Tool of the day' : type}</span><Mark id={name}/></div>
    <h3 className="mt-3 text-xl font-semibold"><a className="hover:underline" href={url} target="_blank" rel="noreferrer">{name} ↗</a></h3>
    <p className="bk-copy grow">{description}</p>
    <p className="mt-5 border-t border-white/10 pt-3 text-xs text-muted">{access}</p>
  </article>;
}

export function Directory() {
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('All');
  const [saved,setSaved]=useState(false);
  const collection=useCollection();
  const matches=tools.filter(item=>(!saved || collection.includes(item[0])) &&
    (category==='All'||category===item[1]) && item.join(' ').toLowerCase().includes(query.toLowerCase().trim()));
  return <section id="directory" className="bk-section">
    <div className="bk-row"><h2>Tool directory</h2><button className="bk-mark" aria-pressed={saved} onClick={()=>setSaved(!saved)}>Saved · {tools.filter(t=>collection.includes(t[0])).length}</button></div>
    <p className="bk-copy">Free ways to start. Saved tools stay in this browser.</p>
    <div className="my-5 flex flex-wrap gap-2">
      <input className="bk-input min-w-0 flex-1" type="search" placeholder="Search tools…" aria-label="Search tools" value={query} onChange={e=>setQuery(e.target.value)}/>
      <select className="bk-input" aria-label="Tool category" value={category} onChange={e=>setCategory(e.target.value)}>
        {['All',...new Set(tools.map(t=>t[1]))].map(c=><option key={c} value={c}>{c==='All'?'All categories':c}</option>)}
      </select>
    </div>
    <div className="bk-grid">{matches.map(item=><Tool key={item[0]} item={item}/>)}</div>
    {!matches.length && <p role="status" className="bk-copy">{saved?'No saved tools match. Use + Save on a tool to keep it here.':'No matching tools.'} <button className="underline" onClick={()=>{setCategory('All');setQuery('');setSaved(false);}}>Show all tools</button></p>}
  </section>;
}

export function Paths() {
  const [selected,setSelected]=useState(0);
  const path=paths[selected];
  return <section className="bk-tile">
    <div className="club-filters" role="group" aria-label="Choose a path">{paths.map((p,i)=><button key={p.name} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{p.name}</button>)}</div>
    <ol className="mt-4 grid gap-5 border-t border-white/10 pt-6 md:grid-cols-3">{path.steps.map((step,i)=><li key={step}>
      <span className="bk-kicker">0{i+1}</span><p className="bk-copy">{step}</p></li>)}</ol>
    <div className="mt-5 flex flex-wrap gap-x-5">{path.tools.map(name=><a className="py-3 text-sm hover:underline" target="_blank" rel="noreferrer" key={name} href={tools.find(t=>t[0]===name)?.[3]}>{name} ↗</a>)}</div>
  </section>;
}

export function Brief({item,weekly=false}:{item:Lesson;weekly?:boolean}) {
  const complete = useCollection().includes('brief-'+item.slug);
  return <details className="bk-details" id={'brief-'+item.slug}>
    <summary><span className="bk-kicker">{weekly?'This week’s challenge':item.topic}{complete && ' / Completed'}</span><strong>{item.title}</strong><span className="bk-copy">{item.prompt}</span></summary>
    <p className="bk-copy">{item.exercise}</p>
    <a href={item.url} target="_blank" rel="noreferrer" className="inline-block py-4 text-sm underline underline-offset-4">{item.resource} ↗</a>
    <div className="bk-row"><Mark id={'brief-'+item.slug} done/><Link className="text-sm font-semibold" href={'/community?view=wall&topic='+item.topic+'#post'}>Share your result ↗</Link></div>
  </details>;
}

export function Learn({lessons,day,week}:{lessons:Lesson[];day:number;week:number}) {
  const collection=useCollection();
  const [saved,setSaved]=useState(false);
  const tasks=[...quick.map(t=>t[0]),...lessons.map(l=>'brief-'+l.slug)];
  const count=tasks.filter(t=>collection.includes(t)).length;
  const featured=week%lessons.length;
  return <>
    <div className="bk-row"><h2>Your progress</h2><span className="text-sm text-muted" aria-live="polite">{count} of {tasks.length} completed</span></div>
    <progress className="mt-3 h-1 w-full accent-white" max={tasks.length} value={count}/>
    <p className="bk-copy">Lessons and challenges are tracked on this device. Start anywhere.</p>
    <nav aria-label="Jump to a learning section" className="mt-4 grid grid-cols-2 gap-2 text-sm sm:flex sm:flex-wrap [&>a]:rounded-xl [&>a]:border [&>a]:border-edge [&>a]:bg-surface [&>a]:px-2 [&>a]:text-center sm:[&>a]:px-4">
      <a className="py-3 hover:underline" href="#lessons">Lessons ({quick.length})</a>
      <a className="py-3 hover:underline" href="#paths">Paths ({paths.length})</a>
      <a className="py-3 hover:underline" href="#challenges">Challenges ({lessons.length})</a>
      <a className="py-3 hover:underline" href="#notes">Build Notes ({notes.length})</a>
    </nav>
    <section className="bk-section" id="lessons"><h2>Learn in five minutes</h2>
      {quick.map((_,offset)=>{
        const [title,body,url]=quick[(day+offset)%quick.length];
        return <details key={title} className="bk-details"><summary>{!offset&&<span className="bk-kicker">Today’s lesson</span>}<strong>{title}{collection.includes(title) && <span className="ml-2 text-xs text-muted">Completed</span>}</strong></summary>
          <p className="bk-copy">{body}</p><div className="bk-row mt-4"><a className="text-sm underline" href={url} target="_blank" rel="noreferrer">Further reading ↗</a><Mark id={title} done/></div>
        </details>;
      })}
    </section>
    <section className="bk-section" id="paths"><h2 className="mb-5">Step-by-step paths</h2><Paths/></section>
    <section className="bk-section" id="challenges"><h2>Build challenges</h2>
      {lessons.map((_,i)=><Brief key={lessons[(featured+i)%lessons.length].slug} item={lessons[(featured+i)%lessons.length]} weekly={!i}/>)}
    </section>
    <section className="bk-section" id="notes"><div className="bk-row"><h2>Build Notes by Rahul</h2><button className="bk-mark" aria-pressed={saved} onClick={()=>setSaved(!saved)}>Saved notes</button></div>
      {notes.filter(([title])=>!saved||collection.includes(title)).map(([title,intro,body,exercise])=><details className="bk-details" key={title}>
        <summary><strong>{title}</strong><span className="bk-copy">{intro}</span></summary>
        <p className="bk-copy">{body}</p><p className="my-5 border-l border-white/30 pl-4 text-sm leading-relaxed">{exercise}</p><Mark id={title}/>
      </details>)}
      {saved&&!notes.some(([name])=>collection.includes(name))&&<p className="bk-copy">Open a note and select + Save to keep it here.</p>}
    </section>
  </>;
}
