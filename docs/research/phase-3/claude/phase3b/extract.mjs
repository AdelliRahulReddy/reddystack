// Dump rendered title, meta, h1, headings, contact links and main text of commercial pages (read only).
import { writeFileSync, mkdirSync } from 'node:fs';
const base = process.argv[2] || 'http://127.0.0.1:8795';
const outDir = process.argv[3] || '.wrangler/phase3b/pages-before';
mkdirSync(outDir, { recursive: true });
const pages = ['/', '/website-development', '/seo-services', '/service/seo-local-seo', '/service/meta-ads', '/landing-page-development-for-lead-generation', '/pricing', '/affordable-website-development', '/how-much-does-a-website-cost-in-india', '/website-development-under-10000', '/contact', '/in', '/ae', '/us', '/uk', '/ca', '/sg', '/service', '/calculator', '/works', '/about'];
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const strip = (h) => decode(h.replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
for (const p of pages) {
  const html = await (await fetch(base + p)).text();
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? html;
  const title = decode(html.match(/<title>([^<]*)/)?.[1] ?? '');
  const meta = decode(html.match(/name="description" content="([^"]*)/)?.[1] ?? '');
  const heads = [...main.matchAll(/<(h[1-3])[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => `${m[1]}: ${strip(m[2])}`);
  const links = [...main.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => `${decode(m[1])} :: ${strip(m[2])}`);
  const text = strip(main);
  const name = p === '/' ? 'home' : p.slice(1).replace(/\//g, '_');
  writeFileSync(`${outDir}/${name}.txt`, [`URL ${p}`, `TITLE ${title}`, `META ${meta}`, '', ...heads, '', 'LINKS', ...links, '', 'TEXT', text].join('\n'));
  console.log(p, title.length, meta.length, heads.length, links.length, text.split(' ').length + ' words');
}
