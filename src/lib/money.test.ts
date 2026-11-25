import { test } from 'node:test';
import assert from 'node:assert/strict';

import { formatInr } from './money.ts';

test('formats whole INR with Indian grouping', () => {
  assert.equal(formatInr(14999), '₹14,999');
  assert.equal(formatInr(4999), '₹4,999');
  assert.equal(formatInr(24999), '₹24,999');
});

test('formats zero and large values without decimals', () => {
  assert.equal(formatInr(0), '₹0');
  assert.equal(formatInr(100000), '₹1,00,000');
});

import { approxLocal, formatMoney, parseFxRates } from './money.ts';

test('formats USD unambiguously', () => {
  assert.equal(formatMoney(750, 'USD'), 'US$750');
  assert.equal(formatMoney(14999, 'INR'), '₹14,999');
});

test('parses fx rates and shows rounded local figures', () => {
  const rates = parseFxRates('SGD=1.30, AED=3.67,bad,GBP=0.75,XXX=-1');
  assert.deepEqual(rates, { SGD: 1.3, AED: 3.67, GBP: 0.75 });
  assert.equal(approxLocal(750, 'SGD', rates), 'S$975');
  assert.equal(approxLocal(800, 'AED', rates), 'AED 2,940');
  assert.equal(approxLocal(500, 'GBP', rates), '£375');
  assert.equal(approxLocal(500, 'NZD', rates), null);
});
