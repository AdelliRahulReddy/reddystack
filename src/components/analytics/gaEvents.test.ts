import assert from 'node:assert/strict';
import test from 'node:test';
import { trackLeadEvent } from './gaEvents.ts';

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
