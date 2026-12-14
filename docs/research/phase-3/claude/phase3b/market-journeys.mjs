// Phase 3B: which budget currency does /contact show after real navigation journeys? Read only: nothing is submitted.
// Usage: node docs/research/phase-3/claude/phase3b/market-journeys.mjs http://127.0.0.1:8795
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { writeFileSync } from 'node:fs';
const bin = join(process.env.APPDATA, 'npm/node_modules/agent-browser/bin/agent-browser-win32-x64.exe');
const base = process.argv[2];
const S = 'phase3b-journeys';
const run = (...a) => { const r = JSON.parse(execFileSync(bin, ['--session', S, '--json', ...a], { encoding: 'utf8', timeout: 45000 })); if (!r.success) throw new Error(`${a.join(' ')}: ${r.error}`); return r.data; };
const ev = (c) => run('eval', c).result;
// Each step is a page opened in the same tab (so first-touch attribution persists), or a click on a link whose href starts with the given path.
const journeys = [
  { name: 'Direct to /contact', steps: ['/contact'] },
  { name: 'Direct to /contact?source=/', steps: ['/contact?source=/'] },
  { name: '/us hub CTA -> contact', steps: ['/us', 'click:/contact'] },
  { name: '/ -> /us -> /service/meta-ads -> its CTA', steps: ['/', '/us', '/service/meta-ads', 'click:/contact?service=meta-ads'] },
  { name: '/us first -> /service/meta-ads -> its CTA', steps: ['/us', '/service/meta-ads', 'click:/contact?service=meta-ads'] },
  { name: '/us first -> /uk -> hub CTA', steps: ['/us', '/uk', 'click:/contact'] },
  { name: '/uk first -> /in -> /website-development CTA', steps: ['/uk', '/in', '/website-development', 'click:/contact?service=website'] },
  { name: '/uk first -> header Free plan', steps: ['/uk', '/pricing', 'click:/contact'] },
  { name: '/ae first -> /calculator page', steps: ['/ae', '/calculator'] },
];
const out = [];
execFileSync(bin, ['--session', S, 'open', base], { stdio: 'ignore', timeout: 45000 });
try {
  run('network', 'route', 'https://challenges.cloudflare.com/**', '--abort');
  for (const j of journeys) {
    run('open', `${base}/`); ev('sessionStorage.clear(); localStorage.clear()');
    run('open', 'about:blank');
    let clicked = '';
    for (const s of j.steps) {
      if (s.startsWith('click:')) {
        const href = ev(`document.documentElement.style.scrollBehavior='auto'; const a=[...document.querySelectorAll('main a[href^="${s.slice(6)}"], header a[href^="${s.slice(6)}"]')][0]; a ? (a.dataset.j='1', a.scrollIntoView({block:'center',behavior:'instant'}), a.getAttribute('href')) : ''`);
        if (!href) { clicked = 'NO LINK'; break; }
        clicked = href; run('wait', '1500'); run('click', '[data-j]'); run('wait', '--fn', 'location.pathname === "/contact" || location.pathname === "/calculator"');
      } else run('open', `${base}${s}`);
      run('wait', '--load', 'networkidle');
    }
    run('wait', '800');
    const budgets = ev(`[...document.querySelectorAll('fieldset')].filter(f => /budget/i.test(f.textContent)).flatMap(f => [...f.querySelectorAll('button')].map(b => b.textContent.trim()))`);
    const row = { journey: j.name, clicked, url: ev('location.pathname + location.search'), landing: ev('sessionStorage.getItem("rs-attribution")'), budgetFirst: budgets[0] ?? '(no budget field)' };
    out.push(row); console.log(JSON.stringify(row));
  }
} finally { execFileSync(bin, ['--session', S, 'close'], { stdio: 'ignore' }); }
writeFileSync('docs/research/phase-3/claude/phase3b/market-journeys.json', JSON.stringify(out, null, 2));
