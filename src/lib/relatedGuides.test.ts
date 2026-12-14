import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import { relatedGuides } from './relatedGuides.ts';

type Page = { path: string; parent: string; kind: string; sections: { links?: { path: string }[] }[] };
const pages = JSON.parse(readFileSync(new URL('../data/seo-pages.json', import.meta.url), 'utf8')) as Page[];

test('every guide is suggested by at least one sibling guide', () => {
  const suggested = new Set<string>();
  for (const page of pages.filter((p) => p.kind === 'guide')) {
    const skip = new Set(page.sections.flatMap((s) => (s.links ?? []).map((l) => l.path)));
    const related = relatedGuides(pages, page.path, skip);
    assert.ok(related.length <= 2, `${page.path}: at most two related guides`);
    assert.ok(related.every((r) => r.parent === page.parent && r.path !== page.path), `${page.path}: siblings only, never itself`);
    for (const r of related) suggested.add(r.path);
    for (const s of page.sections) for (const l of s.links ?? []) suggested.add(l.path);
  }
  const orphans = pages.filter((p) => p.kind === 'guide' && pages.filter((q) => q.kind === 'guide' && q.parent === p.parent).length > 1 && !suggested.has(p.path)).map((p) => p.path);
  assert.deepEqual(orphans, [], 'no guide is reachable only from its category page');
});

test('the ring wraps and skips links the page already has', () => {
  const ring = ['a', 'b', 'c', 'd'].map((x) => ({ path: `/g/${x}`, parent: '/g', kind: 'guide' }));
  assert.deepEqual(relatedGuides(ring, '/g/d', new Set()).map((p) => p.path), ['/g/a', '/g/b']);
  assert.deepEqual(relatedGuides(ring, '/g/a', new Set(['/g/b'])).map((p) => p.path), ['/g/c', '/g/d']);
  assert.deepEqual(relatedGuides(ring, '/g/zz', new Set()), []);
});
