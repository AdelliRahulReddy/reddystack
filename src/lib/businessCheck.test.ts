import assert from 'node:assert/strict';
import test from 'node:test';
import { findingsFromPageSpeed, homepageFromInput, sampleWebsiteCheck } from './businessCheck.ts';

test('normalizes public homepages without retaining paths or query data', () => {
  assert.equal(homepageFromInput('Example.com/prices?utm_source=hello')?.href, 'https://example.com/');
  for (const value of ['localhost', '127.0.0.1', 'http://[::1]', 'a.internal', 'https://user@example.com', 'https://example.com:8080', 'file:///test', 'https://examp le.com']) {
    assert.equal(homepageFromInput(value), null, value);
  }
});

test('returns measured status without turning sample findings into live results', () => {
  const audit = { categories: { performance: { score: .61 } }, audits: {
    'is-crawlable': { score: 0 }, 'document-title': { score: 0 }, 'meta-description': { score: 1 },
    'largest-contentful-paint': { numericValue: 3300 },
  } };
  const report = findingsFromPageSpeed('example.com', { lighthouseResult: audit });
  assert.equal(report?.mobileScore, 61);
  assert.equal(report?.findings.length, 3);
  assert.match(report?.findings[2]?.label ?? '', /3.3 seconds/);
  assert.equal(report?.sample, undefined);
  assert.equal(sampleWebsiteCheck.sample, true);
  assert.equal(findingsFromPageSpeed('example.com', { lighthouseResult: { ...audit, runtimeError: {} } }), null);
});
