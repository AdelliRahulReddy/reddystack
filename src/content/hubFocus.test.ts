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

test("each hub keeps its main package and offers a distinct second one only where buyers need it", () => {
  const main = { in: "seo", ae: "seo", us: "meta-ads", uk: "website", ca: "seo", sg: "seo" };
  const inr = { landing: "₹1", website: "₹2", seo: "₹3", ads: "₹4" };
  for (const [code, service] of Object.entries(main)) {
    const focus = hubFocus(code, hubPrices[code] ?? inr)!;
    assert.equal(focus.service, service, code);
    if (focus.alt) assert.notEqual(focus.alt.service, focus.service, code);
  }
  assert.equal(hubFocus("ae", hubPrices.ae)!.alt?.service, "website");
  assert.match(hubFocus("ae", hubPrices.ae)!.alt!.cta, new RegExp(hubPrices.ae.website));
  assert.match(hubFocus("ae", hubPrices.ae)!.cta, /SEO/);
  assert.equal(hubFocus("uk", hubPrices.uk)!.alt?.service, "landing-page-basic");
  assert.ok(hubFocus("uk", hubPrices.uk)!.alt!.cta.includes(hubPrices.uk.landing));
  for (const code of ["in", "us", "ca", "sg"]) assert.equal(hubFocus(code, hubPrices[code] ?? inr)!.alt, undefined, code);
});

test("hubs never call SEO the only monthly charge while Meta ads management is also sold monthly", () => {
  const inr = { landing: "₹1", website: "₹2", seo: "₹3", ads: "₹4" };
  for (const [code, prices] of [...Object.entries(hubPrices), ["in", inr] as const]) {
    const text = JSON.stringify(hubFocus(code, prices));
    assert.doesNotMatch(text, /nothing monthly|only monthly|bill nothing/i, code);
  }
  for (const [code, prices, title] of [["uk", hubPrices.uk, "Renewals and extras"], ["in", inr, "One-time or recurring"]] as const) {
    const point = hubFocus(code, prices)!.points.find((x) => x.title === title)!;
    assert.ok(point.body.includes(prices.seo), `${code} names SEO`);
    assert.ok(point.body.includes(prices.ads) && /Meta ads management/.test(point.body), `${code} names both monthly plans`);
    assert.match(point.body, /optional/, `${code} says monthly plans are optional`);
  }
  const uk = hubFocus("uk", hubPrices.uk)!.points.find((x) => x.title === "Renewals and extras")!.body;
  assert.match(uk, /one-time/);
  assert.match(uk, /Domain and hosting renew/);
  assert.match(uk, /ad spend paid to Meta/);
  assert.match(uk, /quoted first/);
});

test("the Canada report separates enquiries from taps without promising perfect counts", () => {
  const ca = hubFocus("ca", hubPrices.ca)!;
  const text = JSON.stringify(ca);
  assert.doesNotMatch(text, /\bnever overstate|\bguarantee|\bexact(ly)? count/i);
  assert.match(text, /does not confirm/);
  assert.match(text, /taps/);
  assert.equal(ca.service, "seo");
  assert.equal(ca.cta, "Request my Canadian SEO plan");
  assert.match(ca.heading, new RegExp(hubPrices.ca.seo.replace("$", "\\$")));
});
