type Guide = { path: string; parent: string; kind: string };

/**
 * The next `count` guides after `path` in its category, wrapping round, skipping any the page already links.
 * Taking the first siblings instead left every later guide linked only from its category page.
 */
export function relatedGuides<T extends Guide>(pages: T[], path: string, skip: Set<string>, count = 2): T[] {
  const page = pages.find((p) => p.path === path);
  if (!page || page.kind !== 'guide') return [];
  const ring = pages.filter((p) => p.kind === 'guide' && p.parent === page.parent);
  const at = ring.indexOf(page);
  const picked: T[] = [];
  for (let step = 1; step < ring.length && picked.length < count; step++) {
    const next = ring[(at + step) % ring.length];
    if (!skip.has(next.path)) picked.push(next);
  }
  return picked;
}
