import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';

// Run the real route with only the external email boundary replaced: never send test enquiries.
const require = createRequire(import.meta.url);
// The real attribution checks (pure TypeScript, loaded the same way the unit tests load it).
const attribution = await import('../src/lib/attribution.ts');
const source = await readFile(new URL('../src/app/api/contact/route.ts', import.meta.url), 'utf8');
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
let sent = [], dbInserts = [], logs = [], providerError = null, providerThrows = false, limited = false, now = Date.now();
const env = { RESEND_API_KEY: 'test-only' };
const context = vm.createContext({
  exports: {}, process: { env }, Request, Response, URL, TextDecoder, Uint8Array,
  Date: class extends Date { static now() { return now; } },
  console: { error: (...args) => logs.push(args) },
  require: (name) => name === 'resend' ? { Resend: class {
    emails = { send: async (message) => { sent.push(message); if (providerThrows) throw new Error('private provider detail'); return { error: providerError }; } };
  } } : name === '@/data/siteConfig' ? { siteConfig: { email: 'hello@example.test' } }
    : name === '@/data/contactOptions' ? { contactBudgetTitles: ['Under ₹25k', '₹25k–₹50k', '₹50k–₹1L', '₹1L–₹2.5L', '₹2.5L+', 'Under $1,000', '$1,000–$3,000', '$3,000–$7,500', '$7,500+', 'Under AED 3,500', 'AED 3,500–11,000', 'Under £800', '£6,000+'] }
    : name === '@/lib/enquiryChoices' ? { listEnquiryChoices: async () => [{ slug: 'enquiry-sprint', title: 'Enquiry Sprint' }, { slug: 'website', title: 'Website (multi-page)' }, { slug: 'not-sure', title: 'Not sure yet' }] }
    : name === '@/lib/db' ? { getDb: async () => ({ __fakeDb: true }) }
    // Cloudflare's rate limiter decides; the route must honour its answer.
    : name === '@/lib/rateLimit' ? { allowFormPost: async () => !limited }
    : name === '@/lib/attribution' ? attribution
    : name === '@/lib/enquiries' ? { insertEnquiry: async (_client, payload) => { dbInserts.push(payload); return 'test-enquiry-uuid'; } }
    : require(name),
});
vm.runInContext(code, context);
const valid = { name: 'Test <person>', phone: '+91 98765 43210', email: 'test@example.test', company: 'Example', message: 'Please discuss a website.', budget: '₹25k–₹50k', services: ['Website (multi-page)'] };
const post = (body, headers = {}) => context.exports.POST(new Request('https://www.reddystack.com/api/contact', {
  method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://www.reddystack.com', 'x-vercel-forwarded-for': '192.0.2.1', ...headers },
  body: typeof body === 'string' ? body : JSON.stringify(body),
}));

assert.equal((await post({ ...valid, message: 'x'.repeat(4001) })).status, 400, 'Reject overlong fields before email');
assert.equal((await post('{')).status, 400, 'Malformed JSON is a client error');
assert.equal((await post(valid, { origin: 'https://spam.example' })).status, 403, 'Reject foreign browser origins');
assert.equal((await post(valid, { 'content-type': 'text/plain' })).status, 415, 'Require JSON');
assert.equal((await post({ ...valid, services: ['invented service'] })).status, 400, 'Validate service choices');
assert.equal((await post({ ...valid, budget: '€1,000–€2,000' })).status, 400, 'Validate budget choices');
assert.equal((await post({ ...valid, budget: 'Under $500' })).status, 400, 'Only the listed INR and USD brackets are accepted');
assert.equal((await post({ ...valid, phone: '' })).status, 400, 'Phone is required');
assert.equal((await post({ ...valid, phone: 'call me' })).status, 400, 'Phone must look like a number');
for (const sourcePage of ['https://spam.example', '//spam.example', '/contact?email=private@example.test', '/service/../contact', '/service\nInjected: value', '/service\n', `/${'a'.repeat(180)}!`]) {
  assert.equal((await post({ ...valid, sourcePage })).status, 400, 'Reject external URLs, query data and malformed source paths');
}
assert.equal((await post({ ...valid, website: 'spam.example' })).status, 400, 'Reject filled honeypot');
assert.equal((await post({ ...valid, padding: 'x'.repeat(25000) })).status, 413, 'Bound actual body bytes, even without Content-Length');
assert.equal(sent.length, 0, 'Invalid requests must never send email');
now += 600001;
const accepted = await post({ ...valid, sourcePage: '/service/seo-websites', attribution: { landing_page: '/ae', channel: 'google-ads', utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'ae-website' } });
assert.equal(accepted.status, 200);
const receipt = await accepted.json();
assert.match(receipt.requestId, /^[a-f0-9-]{36}$/, 'Return an enquiry reference after provider acceptance');
assert.ok(sent[0].text.includes(receipt.requestId), 'Use the same reference in the enquiry email');
assert.match(sent[0].text, /Source page: \/service\/seo-websites/);
assert.equal(dbInserts.length, 1, 'Record the enquiry in the database alongside the email');
assert.deepEqual(
  { source: dbInserts[0].source, business_name: dbInserts[0].business_name, service_interest: dbInserts[0].service_interest, email: dbInserts[0].email, phone: dbInserts[0].phone },
  { source: 'website', business_name: 'Example', service_interest: 'Website (multi-page)', email: 'test@example.test', phone: '+91 98765 43210' },
  'Map the form fields onto the enquiries row (status new, source website)',
);
assert.deepEqual(dbInserts[0].attribution, {
  landing_page: '/ae', source_page: '/service/seo-websites', market: 'ae', channel: 'google-ads',
  utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'ae-website',
}, 'Store where the enquiry came from');
assert.match(sent[0].text, /Market: ae · Channel: google-ads · Landing page: \/ae/, 'Show where it came from in the email');
assert.match(sent[0].html, /Test &lt;person&gt;/, 'Escape email HTML');
providerError = { name: 'validation_error', message: 'private email detail', statusCode: 422 };
assert.equal((await post(valid)).status, 502, 'Report provider failure');
assert.ok(logs.some((entry) => JSON.stringify(entry).includes('validation_error')), 'Log provider failure type');
assert.ok(!JSON.stringify(logs).includes('private email detail'), 'Do not log provider messages or enquiry content');
providerError = null;
providerThrows = true;
assert.equal((await post(valid)).status, 502, 'Handle transport failure');
assert.ok(!JSON.stringify(logs).includes('private provider detail'));
providerThrows = false;
limited = true;
const throttled = await post(valid);
assert.equal(throttled.status, 429, 'A post the rate limiter refuses must be throttled');
assert.ok(Number(throttled.headers.get('retry-after')) > 0);
assert.equal(sent.length, 3, 'A throttled post sends no email');
limited = false;
assert.equal((await post(valid)).status, 200, 'Allow requests once the limiter allows them');
const before = sent.length;
assert.equal((await post({ ...valid, email: '' })).status, 200, 'Email is optional when phone is given');
assert.equal(sent[before].replyTo, undefined, 'No reply-to address without an email');
const hostileAt = dbInserts.length;
assert.equal((await post({ ...valid, phone: '+971 50 123 4567', attribution: { landing_page: 'https://spam.example', channel: 'bought', utm_source: '<script>', market: 'zz' } })).status, 200, 'Bad tracking values never block a real enquiry');
assert.deepEqual(dbInserts[hostileAt].attribution, { landing_page: '', source_page: '/contact', market: '', channel: '', utm_source: '', utm_medium: '', utm_campaign: '' }, 'Drop bad tracking values; never infer the intended market from the phone country');
assert.equal((await post({ ...valid, budget: '$1,000–$3,000', sourcePage: '/ae' })).status, 200, 'USD budget brackets are accepted for hub enquiries');
assert.equal((await post({ ...valid, budget: 'AED 3,500–11,000', sourcePage: '/ae' })).status, 200, 'Local-currency budget brackets are accepted for hub enquiries');
assert.equal(dbInserts.at(-1).attribution.market, 'ae', 'A hub enquiry records its intended market');
assert.equal((await post({ ...valid, attribution: { utm_campaign: 'x'.repeat(201) } })).status, 400, 'Bound tracking field sizes');
assert.equal((await post({ ...valid, attribution: 'not an object' })).status, 400, 'Tracking must be an object');
env.RESEND_API_KEY = '';
assert.equal((await post(valid)).status, 503, 'Report unavailable email configuration');
assert.ok(logs.some((entry) => JSON.stringify(entry).includes('not_configured')));
console.log('Verified contact validation, body limits, origin, honeypot, escaping, throttling, enquiry attribution and safe failure logs; no email sent.');
