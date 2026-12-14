import assert from "node:assert/strict";
import test from "node:test";
import { budgetAfterMarketChange, budgetOptionsFor, contactBudgetOptions, contactBudgetTitles, hubBudgetOptions } from "./contactOptions.ts";

test("every non-India hub has its own budget brackets, all accepted by the API", () => {
  assert.deepEqual(Object.keys(hubBudgetOptions).sort(), ["ae", "ca", "sg", "uk", "us"]);
  for (const options of Object.values(hubBudgetOptions)) {
    for (const option of options) assert.ok(contactBudgetTitles.includes(option.title), option.title);
  }
  assert.equal(new Set(contactBudgetTitles).size, contactBudgetTitles.length, "no duplicate budget titles");
});

test("budget brackets follow the intended market and reset when it changes", () => {
  assert.equal(budgetOptionsFor("us"), hubBudgetOptions.us);
  assert.equal(budgetOptionsFor("in"), contactBudgetOptions, "India shows rupees");
  assert.equal(budgetOptionsFor(""), contactBudgetOptions, "no market known: the rupee fallback");
  assert.equal(budgetOptionsFor("zz"), contactBudgetOptions, "an unknown market never breaks the form");
  assert.equal(budgetAfterMarketChange("Under $1,000", "uk"), null, "a dollar bracket never travels to a pound enquiry");
  assert.equal(budgetAfterMarketChange("Under ₹25k", "in"), "Under ₹25k", "same currency keeps the choice");
  assert.equal(budgetAfterMarketChange("Under ₹25k", ""), "Under ₹25k");
  assert.equal(budgetAfterMarketChange(null, "us"), null);
});
