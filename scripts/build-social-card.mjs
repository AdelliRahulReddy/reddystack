import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Use the same three paths as the monochrome site header.
const folder = new URL('../public/assets/img/', import.meta.url);
const symbol = await readFile(new URL('logo/reddystack-symbol.svg', folder), 'utf8');
const paths = [...symbol.matchAll(/<path [^>]*d="([^"]+)"/g)].map(match => match[1]);
assert.equal(paths.length, 3);

function mark(x, y, size, fills) {
  return `<g transform="translate(${x} ${y}) scale(${size / 1000}) translate(-125 -125)">
    ${paths.map((d, i) => `<path fill="${fills[i]}" d="${d}"/>`).join('')}
  </g>`;
}

const cards = [
  ['studio', 'Studio', 'Websites, SEO', 'and Meta ads', 'For businesses that want more enquiries.', 'reddystack.com'],
  ['builders', 'Builders', 'Learn by building.', 'Share your work.', 'Free lessons, tools and weekly challenges.', 'reddystack.com/community'],
];

for (const [slug, section, headline, second, detail, url] of cards) {
  const art = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#0a0a0b"/>
    <rect x="734" y="52" width="414" height="526" rx="48" stroke="#39393d" fill="#19191c"/>
    ${mark(60, 59, 58, ['white','#999','#ddd'])}
    <g font-family="Arial, sans-serif" fill="white">
      <text x="130" y="102" font-size="38" font-weight="bold" letter-spacing="-1">ReddyStack <tspan fill="#babac0">${section}</tspan></text>
      <g font-size="76" letter-spacing="-3" font-weight="bold">
        <text x="62" y="268">${headline}</text>
        <text x="62" y="352" fill="#c3c3c8">${second}</text>
      </g>
      <text x="65" y="423" font-size="29" fill="#dfdfe3">${detail}</text>
      <text x="65" y="554" font-family="monospace" font-size="24" fill="#b5b5be">${url}</text>
    </g>
    ${slug === 'studio' ? mark(752,126,378,['white','#8b8b94','#c5c5cb']) :
      Array.from({ length: 32 }, (_,i) => `<ellipse cx="941" cy="315" rx="163" ry="71" transform="rotate(${i*5.625} 941 315)" fill="none" stroke="#fafafa" stroke-opacity="${0.24 + i/48}" stroke-width="1.7"/>`).join('')}
  </svg>`;
  const file = fileURLToPath(new URL(`social/reddystack-${slug}.png`, folder));
  const info = await sharp(Buffer.from(art)).png().toFile(file);
  assert.deepEqual([info.width,info.height,info.format], [1200,630,'png']);
  console.log('Verified', slug, info.size, 'bytes');
}
