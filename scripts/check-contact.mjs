import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import { DatabaseSync } from 'node:sqlite';
import ts from 'typescript';

// Run the real route with a local in-memory database and a fake email sender.
const require = createRequire(import.meta.url);
// The real attribution checks (pure TypeScript, loaded the same way the unit tests load it).
const attribution = await import('../src/lib/attribution.ts');
const contactDetails = await import('../src/lib/contactDetails.ts');
const { verifyEnquiryTurnstile } = await import('../src/lib/enquiryTurnstile.ts');
const source = await readFile(new URL('../src/app/api/contact/route.ts', import.meta.url), 'utf8');
const transpile = (source) => ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const db = new DatabaseSync(':memory:');
for (const migration of ['0001_init.sql', '0003_enquiry_attribution.sql', '0005_enquiry_receipt_quota.sql']) {
  db.exec(await readFile(new URL(`../d1/migrations/${migration}`, import.meta.url), 'utf8'));
}
const enquiryModule = {
  exports: {}, crypto,
  require: (name) => name === './db'
    ? { run: async (_client, _label, sql, params) => db.prepare(sql).run(...params).changes }
    : require(name),
};
vm.runInNewContext(transpile(await readFile(new URL('../src/lib/enquiries.ts', import.meta.url), 'utf8')), enquiryModule);
const receipts = [];
let receiptFailure = false;
const receiptModule = {
  exports: {},
  require: (name) => name === '@opennextjs/cloudflare' ? {
    getCloudflareContext: async () => ({
      env: { ENQUIRY_EMAIL: { send: async (message) => {
        if (receiptFailure) throw new Error('private receipt error');
        receipts.push(message);
        return { messageId: 'mock-receipt' };
      } } },
    }),
  } : require(name),
};
vm.runInNewContext(transpile(await readFile(new URL('../src/lib/enquiryReceipt.ts', import.meta.url), 'utf8')), receiptModule);
const fakeDb = {
  prepare(sql) {
    return { bind: (...params) => ({ run: async () => ({ meta: db.prepare(sql).run(...params) }) }) };
  },
};
let sent = [], dbInserts = [], logs = [], providerError = null, providerThrows = false, emailConfigured = true, limited = false, now = Date.now();
const env = { TURNSTILE_SECRET: 'test-only', TURNSTILE_HOSTNAMES: 'www.reddystack.com' };
const redeemed = new Set();
let nonce = 0;
const siteverify = async (_url, { body }) => {
  const [hostname, action] = body.get('response').split('|');
  const token = body.get('response');
  const success = !redeemed.has(token) && Boolean(action);
  redeemed.add(token);
  return Response.json({ success, hostname, action });
};
const context = vm.createContext({
  exports: {}, process: { env }, Request, Response, URL, TextDecoder, Uint8Array,
  Date: class extends Date { static now() { return now; } },
  console: { error: (...args) => logs.push(args) },
  require: (name) => name === '@opennextjs/cloudflare' ? {
    getCloudflareContext: async () => ({
      env: { ENQUIRY_EMAIL: emailConfigured ? { send: async (message) => {
        sent.push(message);
        if (providerThrows) throw new Error('private provider detail');
        if (providerError) throw providerError;
        return { messageId: 'mock-owner-alert' };
      } } : undefined },
    }),
  } : name === '@/data/siteConfig' ? { siteConfig: { email: 'hello@example.test' } }
    : name === '@/data/contactOptions' ? { contactBudgetTitles: ['Under ₹25k', '₹25k–₹50k', '₹50k–₹1L', '₹1L–₹2.5L', '₹2.5L+', 'Under $1,000', '$1,000–$3,000', '$3,000–$7,500', '$7,500+', 'Under AED 3,500', 'AED 3,500–11,000', 'Under £800', '£6,000+'] }
    : name === '@/lib/enquiryChoices' ? { listEnquiryChoices: async () => [{ slug: 'enquiry-sprint', title: 'Enquiry Sprint' }, { slug: 'website', title: 'Website (multi-page)' }, { slug: 'not-sure', title: 'Not sure yet' }] }
    : name === '@/lib/db' ? { getDb: async () => fakeDb }
    // Cloudflare's rate limiter decides; the route must honour its answer.
    : name === '@/lib/rateLimit' ? { allowFormPost: async () => !limited }
    : name === '@/lib/attribution' ? attribution
    : name === '@/lib/contactDetails' ? contactDetails
    : name === '@/lib/enquiryTurnstile' ? { verifyEnquiryTurnstile: (...args) => verifyEnquiryTurnstile(...args, siteverify) }
    : name === '@/lib/enquiryReceipt' ? receiptModule.exports
    : name === '@/lib/enquiries' ? { insertEnquiry: async (_client, payload) => { dbInserts.push(payload); return enquiryModule.exports.insertEnquiry(_client, payload); } }
    : require(name),
});
vm.runInContext(transpile(source), context);
const valid = { name: 'Test <person>', phone: '+91 98765 43210', email: 'test@example.test', company: 'Example', message: 'Please discuss a website.', budget: '₹25k–₹50k', services: ['Website (multi-page)'] };
const post = (body, headers = {}) => context.exports.POST(new Request('https://www.reddystack.com/api/contact', {
  method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://www.reddystack.com', 'x-vercel-forwarded-for': '192.0.2.1', ...headers },
  body: typeof body === 'string' ? body : JSON.stringify({ challengeToken: 'www.reddystack.com|enquiry_contact|' + (++nonce), formAction: 'enquiry_contact', ...body }),
}));

assert.equal((await post({ ...valid, message: 'x'.repeat(4001) })).status, 400, 'Reject overlong fields before email');
assert.equal((await post('{')).status, 400, 'Malformed JSON is a client error');
assert.equal((await post(valid, { origin: 'https://spam.example' })).status, 403, 'Reject foreign browser origins');
assert.equal((await post(valid, { 'content-type': 'text/plain' })).status, 415, 'Require JSON');
assert.equal((await post({ ...valid, services: ['invented service'] })).status, 400, 'Validate service choices');
assert.equal((await post({ ...valid, budget: '€1,000–€2,000' })).status, 400, 'Validate budget choices');
assert.equal((await post({ ...valid, budget: 'Under $500' })).status, 400, 'Only the listed INR and USD brackets are accepted');
assert.equal((await post({ ...valid, phone: '  ', email: '' })).status, 400, 'One reply method is required');
assert.equal((await post({ ...valid, phone: '', email: 'not-an-email' })).status, 400, 'Email-only enquiries require a valid address');
assert.equal((await post({ ...valid, phone: 'call me' })).status, 400, 'Phone must look like a number');
for (const sourcePage of ['https://spam.example', '//spam.example', '/contact?email=private@example.test', '/service/../contact', '/service\nInjected: value', '/service\n', `/${'a'.repeat(180)}!`]) {
  assert.equal((await post({ ...valid, sourcePage })).status, 400, 'Reject external URLs, query data and malformed source paths');
}
assert.equal((await post({ ...valid, website: 'spam.example' })).status, 400, 'Reject filled honeypot');
assert.equal((await post({ ...valid, padding: 'x'.repeat(25000) })).status, 413, 'Bound actual body bytes, even without Content-Length');
assert.equal((await post({ ...valid, challengeToken: undefined })).status, 403, 'Block requests without Turnstile');
assert.equal((await post({ ...valid, formAction: 'enquiry_home' })).status, 403, 'Reject a token for the other form');
assert.equal((await post({ ...valid, challengeToken: 'localhost|enquiry_contact|1' })).status, 403, 'Reject a local token on production');
assert.equal(sent.length, 0, 'Invalid requests must never send email');
assert.equal(dbInserts.length, 0, 'Failed checks must not write to D1');
now += 600001;
const accepted = await post({ ...valid, sourcePage: '/service/seo-websites', attribution: { landing_page: '/ae', channel: 'google-ads', utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'ae-website' } });
assert.equal(accepted.status, 200);
const receipt = await accepted.json();
assert.match(receipt.requestId, /^[a-f0-9-]{36}$/, 'Return an enquiry reference after provider acceptance');
assert.equal(sent[0].from.email, 'hello@reddystack.com');
assert.equal(sent[0].to, 'hello@example.test');
assert.equal(sent[0].subject, 'New ReddyStack enquiry from Test <person>');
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
providerError = { code: 'E_INVALID_MESSAGE', message: 'private email detail' };
assert.equal((await post(valid)).status, 502, 'Report provider failure');
assert.ok(logs.some((entry) => JSON.stringify(entry).includes('E_INVALID_MESSAGE')), 'Log provider failure type');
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
assert.equal((await post({ ...valid, phone: undefined, budget: undefined, sourcePage: '/uk' })).status, 200, 'Email-only enquiries do not need a budget');
assert.equal(dbInserts.at(-1).email, valid.email);
assert.equal(dbInserts.at(-1).phone, '', 'Store a blank phone when none was supplied');
assert.equal(dbInserts.at(-1).attribution.market, 'uk');
assert.deepEqual(
  { ...db.prepare('SELECT email, phone, source_page, market FROM enquiries ORDER BY rowid DESC LIMIT 1').get() },
  { email: valid.email, phone: '', source_page: '/uk', market: 'uk' },
  'The real insert stores an email-only enquiry and its market in an isolated database',
);
assert.equal(sent.at(-1).replyTo, valid.email);
assert.match(sent.at(-1).text, /Budget: Not specified/);
assert.equal(sent[before].replyTo, undefined, 'No reply-to address without an email');
const hostileAt = dbInserts.length;
assert.equal((await post({ ...valid, phone: '+971 50 123 4567', attribution: { landing_page: 'https://spam.example', channel: 'bought', utm_source: '<script>', market: 'zz' } })).status, 200, 'Bad tracking values never block a real enquiry');
assert.deepEqual(dbInserts[hostileAt].attribution, { landing_page: '', source_page: '/contact', market: '', channel: '', utm_source: '', utm_medium: '', utm_campaign: '' }, 'Drop bad tracking values; never infer the intended market from the phone country');
assert.equal((await post({ ...valid, budget: '$1,000–$3,000', sourcePage: '/ae' })).status, 200, 'USD budget brackets are accepted for hub enquiries');
assert.equal((await post({ ...valid, budget: 'AED 3,500–11,000', sourcePage: '/ae' })).status, 200, 'Local-currency budget brackets are accepted for hub enquiries');
assert.equal(dbInserts.at(-1).attribution.market, 'ae', 'A hub enquiry records its intended market');
assert.equal((await post({ ...valid, attribution: { utm_campaign: 'x'.repeat(201) } })).status, 400, 'Bound tracking field sizes');
assert.equal((await post({ ...valid, attribution: 'not an object' })).status, 400, 'Tracking must be an object');
const home = { ...valid, formAction: 'enquiry_home', challengeToken: 'www.reddystack.com|enquiry_home|one', sourcePage: '/' };
assert.equal((await post(home)).status, 200, 'Send a homepage enquiry with the right action');
const afterHome = sent.length;
const afterHomeRows = dbInserts.length;
assert.equal((await post(home)).status, 403, 'Reject a reused Turnstile token');
assert.equal(sent.length, afterHome, 'Replay sends no email');
assert.equal(dbInserts.length, afterHomeRows, 'Replay creates no enquiry');
assert.equal(receipts.length, 0, 'Receipts are opt-in');
env.ENQUIRY_RECEIPTS = 'on';
env.CONTACT_TO_EMAIL = 'owner@example.test';
assert.equal((await post({ ...valid, challengeToken: undefined })).status, 403);
assert.equal((await post({ ...valid, email: '' })).status, 200);
assert.equal(receipts.length, 0, 'No receipt without Turnstile and an email');
assert.equal((await post({ ...valid, email: 'Rahul@example.test' })).status, 200);
assert.equal(receipts.length, 1);
assert.equal(receipts[0].to, 'Rahul@example.test');
assert.equal(receipts[0].replyTo, 'owner@example.test');
assert.equal(receipts[0].from.email, 'hello@reddystack.com');
assert.equal(receipts[0].headers['Auto-Submitted'], 'auto-replied');
assert.equal(receipts[0].attachments[0].contentId, 'rs-paper-rule');
assert.equal(receipts[0].attachments[0].disposition, 'inline');
assert.match(receipts[0].html, /cid:rs-paper-rule/);
assert.match(receipts[0].text, /Your note is on my desk/);
assert.match(receipts[0].text, /Hi Test,/);
assert.match(receipts[0].html, /wa.me\/917032784208/);
assert.doesNotMatch(receipts[0].html, /Please discuss a website/, 'Never reflect visitor messages into a receipt');
assert.equal((await post({ ...valid, email: 'rahul@example.test', formAction: 'enquiry_home', challengeToken: 'www.reddystack.com|enquiry_home|receipt', sourcePage: '/' })).status, 200);
assert.equal(receipts.length, 1, 'Both forms share the case-insensitive daily receipt limit');
receiptFailure = true;
const beforeReceiptFailure = dbInserts.length;
assert.equal((await post({ ...valid, email: 'failed@example.test' })).status, 200, 'Receipt failure does not fail the enquiry');
assert.equal(dbInserts.length, beforeReceiptFailure + 1);
assert.match(JSON.stringify(logs), /contact_receipt_failed/);
assert.doesNotMatch(JSON.stringify(logs), /private receipt error/);
receiptFailure = false;
for (let i = 0; i < 42; i++) {
  await receiptModule.exports.sendEnquiryReceipt(fakeDb, '<unsafe>', `person${i}@example.test`, 'owner@example.test');
}
assert.equal(receipts.length, 39, 'At most 40 attempts/day, including a provider failure');
assert.match(receipts.at(-1).text, /Hi there,/);
env.TURNSTILE_SECRET = '';
assert.equal((await post(valid)).status, 503, 'Missing Turnstile secret does not open the form');
emailConfigured = false;
assert.equal((await post(valid)).status, 503, 'Report unavailable email configuration');
assert.ok(logs.some((entry) => JSON.stringify(entry).includes('not_configured')));
console.log('Verified contact validation, Turnstile, attribution, receipt quota and failure isolation; no email sent.');
