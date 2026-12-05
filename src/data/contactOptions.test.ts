import assert from "node:assert/strict";
import test from "node:test";
import { contactBudgetTitles, hubBudgetOptions } from "./contactOptions.ts";

test("every non-India hub has its own budget brackets, all accepted by the API", () => {
  assert.deepEqual(Object.keys(hubBudgetOptions).sort(), ["ae", "ca", "sg", "uk", "us"]);
  for (const options of Object.values(hubBudgetOptions)) {
    for (const option of options) assert.ok(contactBudgetTitles.includes(option.title), option.title);
  }
  assert.equal(new Set(contactBudgetTitles).size, contactBudgetTitles.length, "no duplicate budget titles");
});
