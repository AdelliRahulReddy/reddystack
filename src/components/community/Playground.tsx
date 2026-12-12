'use client';

import { builderAction } from './events';

import { useState } from 'react';

function luminance(hex:string) {
  const [r,g,b]=[1,3,5].map(i=>{
    const x=parseInt(hex.slice(i,i+2),16)/255;
    return x<=0.04045?x/12.92:Math.pow((x+0.055)/1.055,2.4);
  });
  return 0.2126*r+0.7152*g+0.0722*b;
}

export default function Playground() {
  const [mode,setMode]=useState('Contrast');
  const [a,setA]=useState('#f4f4f5');
  const [b,setB]=useState('#27272a');
  const [angle,setAngle]=useState(135);
  const [copied,setCopied]=useState('');
  const [title,setTitle]=useState('ReddyStack Builders');
  const [description,setDescription]=useState('Explore developer tools, learn a practical skill and share what you built.');
  const x=luminance(a), y=luminance(b);
  const ratio=(Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);
  const gradient='linear-gradient('+angle+'deg, '+a+', '+b+')';
  const contrast=mode==='Contrast';
  const css=contrast?'color: '+a+'; background: '+b+';':'background: '+gradient+';';
  return <section id="playground" className="bk-section">
    <h2>Playground</h2>
    <div className="bk-tile mt-5">
      <div className="club-filters" role="group" aria-label="Choose a utility">{['Contrast','Gradient','Search preview'].map(m=><button key={m} aria-pressed={mode===m} onClick={()=>{setMode(m);setCopied('');builderAction('use_utility');}}>{m}</button>)}</div>
      <div className="mt-6 grid items-center gap-5 md:grid-cols-2">
        {mode==='Search preview'?<>
          <div className="grid gap-3 text-sm">
            <label>Page title · {title.length} characters<input className="bk-input mt-1 w-full" value={title} maxLength={150} onChange={e=>setTitle(e.target.value)}/></label>
            <label>Description · {description.length} characters<textarea className="bk-input mt-1 w-full" rows={3} value={description} maxLength={350} onChange={e=>setDescription(e.target.value)}/></label>
          </div>
          <div className="rounded-2xl bg-white p-5 text-black [overflow-wrap:anywhere]"><p className="text-xs">example.com</p><p className="my-1 truncate text-xl text-[#1a0dab]">{title}</p><p className="line-clamp-2 text-sm">{description}</p><p className="mt-4 text-xs text-neutral-600">Illustration only. Search engines may change the wording.</p></div>
        </>:<>
          <div className="grid min-w-0 gap-4 text-sm">
            {([a,b]).map((v,i)=><label key={i} className="bk-row">
              {contrast?(i?'Background':'Text'):(i?'End':'Start')}
              <span className="flex items-center gap-3 font-mono">{v}<input className="h-11 w-14 cursor-pointer" type="color" value={v} onChange={e=>{setCopied('');(i?setB:setA)(e.target.value);}}/></span>
            </label>)}
            {!contrast&&<label>Angle · {angle}°<input type="range" className="block w-full accent-white" min="0" max="360" value={angle} onChange={e=>{setCopied('');setAngle(+e.target.value);}}/></label>}
            <div className="bk-row"><code className="text-xs [overflow-wrap:anywhere]">{css}</code>
              <button className="bk-mark" onClick={async()=>{try{await navigator.clipboard.writeText(css);setCopied(css);}catch{setCopied('error');}}}>{copied===css?'Copied':'Copy CSS'}</button></div>
            {copied==='error'&&<span role="status">Select the CSS above to copy manually.</span>}
          </div>
          <div>
            <div className="grid min-h-36 place-items-center rounded-2xl border border-white/15 text-xl font-semibold" style={{color:a,background:contrast?b:gradient}}>{contrast?'Stay curious.':''}</div>
            {contrast&&<p aria-live="polite" className="mt-3 text-sm">{ratio.toFixed(2)}:1 · {ratio>=4.5?'Passes':'Below'} AA for normal text (4.5:1)</p>}
          </div>
        </>}
      </div>
    </div>
  </section>;
}
