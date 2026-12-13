import assert from "node:assert/strict";
import test from "node:test";
import { analyticsPage } from "./analyticsPage.ts";

test("Builders navigation distinguishes actual views and excludes profile and filter values", () => {
  for (const view of ["learn", "stack", "wall", "leaders"]) {
    const url = "/community?view=" + view;
    assert.deepEqual(analyticsPage("/community", new URLSearchParams({ view, by: "private", page: "2" })), { path: url, location: url });
  }
  assert.equal(analyticsPage("/community", new URLSearchParams("view=other")).path, "/community");
});

test("Analytics preserves campaign attribution without copying contact briefs or searches", () => {
  const query = new URLSearchParams({ brief: "private", q: "private", view: "wall", utm_source: "google", utm_medium: "email@example.test", gclid: "abc-123" });
  assert.deepEqual(analyticsPage("/contact", query), { path: "/contact", location: "/contact?utm_source=google&gclid=abc-123" });
  assert.equal(analyticsPage("/unknown%40example.com", query).path, "/404");
});
