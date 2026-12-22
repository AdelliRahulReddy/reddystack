import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const base = process.env.SEO_CHECK_BASE || 'http://localhost:3187';
const get = async (path) => (await fetch(`${base}${path}`)).text();

// One public design system with no template CSS, theme toggles or loaders.
const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
for (const name of ['bootstrap', 'jquery', 'wowjs', 'react-slick', 'swiper', 'lottie-react', 'react-toastify']) {
  assert.ok(!pkg.dependencies[name], `${name} must not return: the template stack was removed`);
}

const home = await get('/');
assert.match(home, /<h1[^>]*id="home-title"/, 'The hero heading must be server-rendered');
assert.match(home, /aria-label="How we work"/, 'The hero lists the plain facts (no counters)');
assert.match(home, /<img[^>]+alt="Rahul Reddy, founder of ReddyStack"/, 'The founder photo is server-rendered with real alt text');
assert.ok(!home.includes('Real feedback from people'), 'Unverified testimonial claims must not be published');
assert.match(home, /aria-label="Open menu"/, 'Menu triggers must have an accessible name');
assert.match(home, /href="#main"/, 'Keyboard users need a skip link');
assert.match(home, /<main id="main"/, 'The skip destination must exist');
// A monthly service's delivery text (SEO: "First movement in 4-8 weeks") is an expected timeline, never a promised delivery date.
const calculator = await get('/calculator');
const timeline = calculator.replace(/<!-- -->|<[^>]+>/g, '');
assert.ok(!/Ready in: First movement/.test(timeline), 'A monthly SEO timeline is not shown as a delivery date');
if (timeline.includes('First movement')) assert.match(timeline, /Typical timeline: First movement in [^.]*\. An estimate, not a promise of results\./, 'The SEO timeline is labelled as an estimate');
assert.ok(!home.includes('id="loading"'), 'Server-rendered content must not be covered until JavaScript loads');
assert.ok(!/tp-theme|theme-toggle/.test(home), 'The light/dark toggle was removed; the site has one theme');
assert.match(home, /Our own projects/, 'Homepage work must keep our own projects in their own group');
// Global homepage and India hub (2026-12-03): "/" shows no single-country prices, "/in" keeps the rupee page.
const mainOf = (html) => html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '';
assert.match(home, /<a [^>]*href="\/community"[^>]*>Builders<\/a>/, 'Studio names the Builders destination');
assert.doesNotMatch(home, /href="\/pricing"/, 'Global pricing starts at the country selector');
assert.match(mainOf(home), /id="home-enquiry"[\s\S]*?href="\/community\?view=wall#post"/, 'The wall follows the Studio enquiry');
assert.ok(!mainOf(home).includes('₹'), 'The global homepage must not show rupee prices');
assert.match(mainOf(home), /href="\/in"/, 'The global homepage links to the India page');
assert.match(home, /href="\/contact\?source=\/"/, 'The global homepage records "/" as its source');
const india = await get('/in');
for (const html of [home, india]) {
  const faq = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1])).find(data => data['@type'] === 'FAQPage');
  const section = mainOf(html).match(/<section aria-labelledby="home-faq"[\s\S]*?<\/section>/)?.[0] || '';
  const count = (section.match(/<summary\b/g) || []).length;
  assert.ok(count > 0, 'The homepage must show real FAQ questions');
  assert.equal(faq?.mainEntity?.length, count, 'Only visible FAQs belong in structured data');
}
assert.match(india, /<h1[^>]*id="home-title"[^>]*>SEO, websites and ads that bring Indian businesses(?:<!-- -->)? <span[^>]*>enquiries<\/span>/, 'The India page has its own server-rendered heading');
assert.ok(mainOf(india).includes('₹'), 'The India page shows its rupee prices');
assert.match(india, /href="\/contact\?source=\/in"/, 'India enquiries record /in as their source');
assert.match(india, /aria-label="How we work"/, 'The India hero lists the plain facts');
// Country hubs (2026-12-04): the four packages priced in local currency, honest about being remote.
assert.ok(mainOf(india).includes('PIN code'), 'India: a domestic quote example');
const localExamples = { ae: 'car-detailing quote', us: 'ZIP-code quote form', uk: 'postcode-first request', ca: 'postal-code estimate request', sg: 'Branch and timing for a trial class' };
for (const [code, h1, landing] of [['ae', 'Website design and local SEO for UAE businesses', 'AED 899'], ['us', 'Web design and local SEO for US service businesses', '$249'], ['uk', 'Fixed-price website design and local SEO for UK businesses', '£199'], ['ca', 'Web design and local SEO for Canadian businesses', 'C$349'], ['sg', 'Mobile-first web design and local SEO for Singapore SMEs', 'S$329']]) {
  const page = await get(`/${code}`);
  const hub = mainOf(page);
  assert.match(hub, new RegExp(`<h1[^>]*>${h1}</h1>`), `/${code}: hub heading`);
  assert.ok(hub.includes(`href="/contact?source=/${code}"`), `/${code}: quote request records the hub`);
  assert.ok(hub.includes(landing) && !hub.includes('₹'), `/${code}: local prices (${landing}), never rupees`);
  const bar = page.match(/aria-label="Quick contact"[\s\S]*?<\/nav>/)?.[0] ?? '';
  assert.ok(bar.includes('Get a quote') && bar.includes(`href="/contact?source=/${code}"`) && !bar.includes('href="/calculator"'), `/${code}: phone bar asks for a quote, not the rupee calculator`);
  assert.ok(hub.includes(localExamples[code]), `/${code}: country-specific example`);
  for (const [other, example] of Object.entries(localExamples)) {
    if (other !== code) assert.ok(!hub.includes(example), `/${code}: must not copy the /${other} example`);
  }
  for (const marker of ['home-intro', 'id="services"', 'id="prices"', 'id="hub-local"', 'id="home-faq"', 'id="home-enquiry"']) {
    assert.ok(hub.includes(marker), `/${code}: missing homepage section ${marker}`);
  }
  assert.ok(page.includes('href="#prices"') && !hub.includes('href="/calculator"'), `/${code}: use local calculator`);
  const packages = hub.slice(hub.indexOf('id="prices"'), hub.indexOf('id="hub-local"'));
  assert.equal((packages.match(/<button[^>]+aria-pressed=/g) ?? []).length, 4, `/${code}: four selectable services`);
  assert.ok(packages.includes(landing), `/${code}: local landing-page price in calculator`);
  const phone = hub.match(/<input[^>]*id="home-phone"[^>]*>/)?.[0];
  const email = hub.match(/<input[^>]*id="home-email"[^>]*>/)?.[0];
  const emailFirst = ['us', 'uk', 'ca'].includes(code);
  assert.ok(phone && email && phone.includes('required') !== emailFirst && email.includes('required') === emailFirst, `/${code}: local contact requirements`);
  const hero = hub.slice(0, hub.indexOf('id="hub-prices"'));
  assert.match(hero, ['us', 'uk', 'ca'].includes(code) ? /mailto:/ : /wa\.me/, `/${code}: appropriate secondary contact choice`);
  assert.match(hub, /Hyderabad, India/, `/${code}: says where the work is done`);
  for (const service of ['Landing page', 'Business website', 'SEO', 'Meta ads', 'custom quote']) assert.ok(hub.includes(service), `/${code}: lists ${service}`);
}

// Portfolio honesty: every project page says it is personal or demo work.
for (const slug of ['kalyamram', 'multi-format-converter', 'telegram-auto-reply-bot', 'gitwall-app', 'reelsxpress', 'bachelor-brother']) {
  assert.match(await get(`/portfolio/${slug}`), /Personal \/ demo/, `${slug}: must be labelled personal / demo`);
}

const servicesPage = mainOf(await get('/service'));
const packagesSection = servicesPage.match(/<section aria-labelledby="core-title"[\s\S]*?<\/section>/)?.[0] ?? '';
assert.deepEqual([...packagesSection.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map(m => m[1]),
  ['SEO', 'Landing page', 'Business website', 'Meta ads management'], 'Only the four standard packages lead the service directory');
assert.equal((packagesSection.match(/>One time</g) ?? []).length, 2);
assert.equal((packagesSection.match(/>Monthly</g) ?? []).length, 2);
assert.match(servicesPage, /href="\/#local-pricing"/, 'International visitors can choose their market');
assert.match(servicesPage, /href="\/service\/google-ads"/, 'Existing guides remain linked');

// Contact: rupee budgets and service choices, without JavaScript-only content.
const hubContact = mainOf(await get('/contact?source=/ae'));
assert.ok(hubContact.includes('Under AED 3,500') && hubContact.includes('In dirhams') && !hubContact.includes('₹') && !hubContact.includes('Under $1,000'), 'A UAE enquiry offers dirham budgets, never rupees or dollars');
const ukContact = mainOf(await get('/contact?source=/uk'));
assert.ok(ukContact.includes('Under £800') && ukContact.includes('£6,000+') && !ukContact.includes('₹'), 'A UK enquiry offers pound budgets');
const contact = await get('/contact');
for (const label of ['Budget range', 'Under ₹25k', '₹2.5L+', 'Not sure yet']) assert.ok(contact.includes(label), `Contact must offer "${label}"`);
assert.match(contact, /id="contact-website"/, 'Keep the honeypot field');


assert.ok(mainOf(home).includes('id="local-pricing"'), 'Local pricing has a scroll target');
const project = mainOf(home).match(/href="#(project-[^"]+)"/)?.[1];
if (project) assert.ok(mainOf(home).includes('id="'+project+'"'), 'Featured work scrolls to the project');
for (const [path, expected] of [
  ['/community', 'Build Notes by Rahul'],
  ['/community?view=learn', 'Learn in five minutes'],
  ['/community?view=stack', 'Tool directory'],
  ['/community?view=wall', 'Sketch pad'],
]) {
  const html = await get(path);
  assert.ok(html.includes(expected), path+' must render useful content on the server');
  assert.ok(html.includes('aria-label="Builders"'), path+' needs the Builders navigation');
  const footer = html.match(/<footer\b[^>]*>[\s\S]*?<\/footer>/g)?.at(-1) ?? '';
  assert.match(footer, /href="\/"[^>]*>Visit Studio</, path+' must link back to Studio');
  assert.doesNotMatch(footer, /href="\/contact|wa\.me/, path+' keeps the sales menu out of Builders');
  assert.ok(!html.includes('aria-label="Quick contact"'), path+' must not overlay the studio dock');
}

const search = await get('/blog?q=facebook+ads+audit');
assert.match(search, /name="robots" content="[^"]*noindex/, 'Internal search results must not be indexed');
assert.match(search, /href="\/blog\/meta-ads\/facebook-ads-audit-checklist"/, 'Search must find the new guides');
const empty = await get('/blog?q=zznonexistenttopiczz');
assert.match(empty, /No articles found/, 'Unmatched searches need an honest empty state');
const oldArticle = await get('/blog/how-seo-websites-help-startups-get-better-leads');
assert.ok(!oldArticle.includes('Leave a Reply'), 'Do not expose the non-persisting comment form');
assert.match(oldArticle, /href="\/blog"/, 'Articles must link back to the searchable blog index');
const guide = await get('/blog/meta-ads/facebook-ads-audit-checklist');
assert.match(guide, /On this page/, 'Guides need a table of contents');
console.log('Verified one design system, server-rendered hero, skip target, honesty labels, rupee budgets, real search, search noindex and article navigation.');
