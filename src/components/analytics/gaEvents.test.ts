import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { trackFormStart, trackLeadEvent } from './gaEvents.ts';

test('a confirmed lead arriving before tag initialization is sent once on readiness', () => {
  const calls: unknown[][] = [];
  const browser = Object.assign(new EventTarget(), { gtag: undefined as undefined | ((...args: unknown[]) => void) });
  Object.defineProperty(globalThis, 'window', { configurable: true, value: browser });
  try {
    const params = { lead_id: 'delayed', market: 'uk' };
    trackLeadEvent('contact_form_submit', params);
    trackLeadEvent('contact_form_submit', params);
    trackLeadEvent('contact_phone_click');
    browser.gtag = (...args) => { calls.push(args); };
    browser.dispatchEvent(new Event('reddystack:analytics-ready'));
    browser.dispatchEvent(new Event('reddystack:analytics-ready'));
    assert.deepEqual(calls, [['event', 'contact_form_submit', { event_category: 'lead', ...params }]]);
  } finally {
    Reflect.deleteProperty(globalThis, 'window');
  }
});

test('only confirmed, distinct references count and analytics cannot fail the form', () => {
  const calls: unknown[][] = [];
  const browser = { gtag: (...args: unknown[]) => { calls.push(args); } };
  Object.defineProperty(globalThis, 'window', { configurable: true, value: browser });
  try {
    trackLeadEvent('contact_form_submit');
    trackLeadEvent('quote_form_submit', { lead_id: ' ' });
    trackLeadEvent('contact_form_submit', { lead_id: 'contact-a' });
    trackLeadEvent('contact_form_submit', { lead_id: 'contact-a' });
    trackLeadEvent('quote_form_submit', { lead_id: 'quote-a' });
    trackLeadEvent('contact_whatsapp_click');
    assert.deepEqual(calls.map(([, name, params]) => [name, (params as { event_category: string }).event_category]), [
      ['contact_form_submit', 'lead'], ['quote_form_submit', 'lead'], ['contact_whatsapp_click', 'contact_click'],
    ]);
    browser.gtag = () => { throw new Error('blocked'); };
    assert.doesNotThrow(() => trackLeadEvent('contact_form_submit', { lead_id: 'contact-b' }));
  } finally {
    Reflect.deleteProperty(globalThis, 'window');
  }
});

test('first focus before analytics loads is counted once when the tag becomes ready', () => {
  const calls: unknown[][] = [];
  const browser = Object.assign(new EventTarget(), { gtag: undefined as undefined | ((...args: unknown[]) => void) });
  Object.defineProperty(globalThis, 'window', { configurable: true, value: browser });
  try {
    const started = { current: false };
    trackFormStart(started, 'home');
    browser.gtag = (...args) => { calls.push(args); };
    browser.dispatchEvent(new Event('reddystack:analytics-ready'));
    trackFormStart(started, 'home');
    assert.deepEqual(calls, [['event', 'enquiry_form_start', { event_category: 'engagement', form_location: 'home' }]]);
  } finally {
    Reflect.deleteProperty(globalThis, 'window');
  }
});

test('params drop unknown keys, long values, invalid paths and email-like values', () => {
  const calls: unknown[][] = [];
  Object.defineProperty(globalThis, 'window', { configurable: true, value: { gtag: (...a: unknown[]) => { calls.push(a); } } });
  try {
    const params = { source_page: '/contact?email=a@b.com', landing_page: '/us', selected_services: 'SEO, a@b.com', market: 'us', lead_id: 'pii-1', message: 'private', phone: '1234567890', selected_budget: 'a'.repeat(201) };
    const before = JSON.stringify(params);
    trackLeadEvent('contact_form_submit', params);
    assert.deepEqual(calls[0][2], { event_category: 'lead', landing_page: '/us', market: 'us', lead_id: 'pii-1' });
    assert.equal(JSON.stringify(params), before, 'caller data and first-touch attribution are not rewritten');
  } finally {
    Reflect.deleteProperty(globalThis, 'window');
  }
});

test('form start fires once per form and is not a lead; cta click is engagement', () => {
  const calls: unknown[][] = [];
  Object.defineProperty(globalThis, 'window', { configurable: true, value: { gtag: (...a: unknown[]) => { calls.push(a); } } });
  try {
    const started = { current: false };
    trackFormStart(started, 'home');
    trackFormStart(started, 'home');
    trackLeadEvent('cta_click', { cta_target: '/calculator', source_page: '/in' });
    trackLeadEvent('cta_click', { cta_target: '/contact?services=x' });
    assert.deepEqual(calls.map(([, n, p]) => [n, (p as { event_category: string }).event_category]), [
      ['enquiry_form_start', 'engagement'], ['cta_click', 'engagement'], ['cta_click', 'engagement'],
    ]);
    assert.equal((calls[2][2] as Record<string, string>).cta_target, undefined, 'a query string is dropped');
  } finally {
    Reflect.deleteProperty(globalThis, 'window');
  }
});

test('each form reports a lead only after a confirmed success, never in the catch path', () => {
  for (const file of ['../contact/ContactForm.tsx', '../views/HomeEnquiryForm.tsx', '../calculator/CalculatorQuoteForm.tsx']) {
    const src = readFileSync(new URL(file, import.meta.url), 'utf8');
    const track = src.search(/trackLeadEvent\('(contact|quote)_form_submit'/);
    const guard = src.search(/throw new Error\(/);
    const catchAt = src.indexOf('} catch');
    assert.ok(guard > 0 && track > guard && track < catchAt, file + ': lead fires after the success check and before catch');
    assert.equal(src.match(/trackLeadEvent\('(contact|quote)_form_submit'/g)?.length, 1, file);
  }
});
