import assert from "node:assert/strict";
import test from "node:test";
import { hubPrices } from "./countryHubs.ts";
import { addToPrice, hubFocus } from "./hubFocus.ts";

test("each hub answer quotes its own prices, never another market's", () => {
  for (const [code, prices] of Object.entries(hubPrices)) {
    const focus = hubFocus(code, prices)!;
    const text = JSON.stringify(focus);
    const price = { "meta-ads": prices.ads, seo: prices.seo, website: prices.website, "landing-page-basic": prices.landing }[focus.service];
    assert.ok(text.includes(price), `${code} shows ${price}`);
    for (const [other, otherPrices] of Object.entries(hubPrices)) {
      if (other !== code && otherPrices.website !== prices.website) assert.ok(!text.includes(otherPrices.website), `${code} has no ${other} price`);
    }
    assert.doesNotMatch(text, /\bAI\b/);
  }
});

test("the US ad example adds a labelled hypothetical budget to the live fee", () => {
  assert.equal(addToPrice("$249", 750), "$999");
  assert.equal(addToPrice("AED 919", 1200), "AED 2,119");
  const rows = hubFocus("us", hubPrices.us)!.example.rows;
  assert.deepEqual(rows.map((r) => r[1]), [hubPrices.us.ads, "$750", addToPrice(hubPrices.us.ads, 750)]);
});

test("India uses the prices it is given and markets without an answer get none", () => {
  const inr = { landing: "₹1", website: "₹2", seo: "₹3", ads: "₹4" };
  assert.match(hubFocus("in", inr)!.heading, /₹3/);
  assert.equal(hubFocus("xx", inr), undefined);
});
