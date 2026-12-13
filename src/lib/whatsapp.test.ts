import { test } from 'node:test';
import assert from 'node:assert/strict';

import { buildWhatsAppLink, formatPhone } from './whatsapp.ts';

test('builds a wa.me link with an encoded message', () => {
  const link = buildWhatsAppLink('917032784208', 'Hello world');
  assert.equal(link, 'https://wa.me/917032784208?text=Hello%20world');
});

test('strips formatting characters from the number', () => {
  assert.equal(buildWhatsAppLink('+91 70327 84208', ''), 'https://wa.me/917032784208');
});

test('omits the query when the message is empty', () => {
  assert.equal(buildWhatsAppLink('917032784208', ''), 'https://wa.me/917032784208');
});

test('formatPhone spaces Indian mobiles and leaves others readable', () => {
  assert.equal(formatPhone('917032784208'), '+91 70327 84208');
  assert.equal(formatPhone('+91 70327 84208'), '+91 70327 84208');
  assert.equal(formatPhone('6591234567'), '+6591234567');
});
