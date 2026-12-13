import assert from 'node:assert/strict';
import test from 'node:test';
import { trackLeadEvent } from './gaEvents.ts';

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
