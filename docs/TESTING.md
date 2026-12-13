# Faster testing for ReddyStack

Use this guide for local iteration. [AGENTS.md](../AGENTS.md) defines the complete release checks and [RULES.md](../RULES.md) governs release authority. Run commands in PowerShell from the repo root unless indicated.

## 1. Pick the shortest check that can catch the failure

| Change | Start here | Before handing off the feature |
| --- | --- | --- |
| Markdown only | Read the diff and check links, commands and examples, including untracked files | Run `git diff --check` and review new files separately |
| Canonical, robots, sitemap or locale | SEO group below | Check the affected HTML and headers, then the route checker on the current build |
| Enquiry or attribution | Contact group and `node scripts/check-contact.mjs` | Check preselection, edits, validation and mocked delivery with the intended market |
| Country pages and prices | Markets group | Check displayed currency, price, destination and form context |
| Quote or calculator | Quote group | Check calculated totals and mocked payload |
| Builders | Builders group | Check only the affected lesson, wall or tool flow locally |
| Menu, motion or layout | Reproduce the exact failing route and viewport in Chrome control | Check settled position, keyboard focus, Back and reduced motion on the affected journey |
| Shared utilities, unclear impact or many features | `npm test` and `npm run typecheck` | Include affected journeys across both Studio and Builders |

Run the relevant group directly. These commands use the installed Node test runner. They do not start a Worker or need a new package.

```powershell
# SEO
node --test src/lib/seoChecks.test.ts src/lib/hreflang.test.ts src/data/seoPages.test.ts

# Contact
node --test src/lib/customIntents.test.ts src/data/contactOptions.test.ts src/lib/attribution.test.ts

# Markets
node --test src/content/hubFocus.test.ts src/lib/markets.test.ts src/lib/money.test.ts src/lib/priceText.test.ts

# Quotes
node --test src/lib/quote.test.ts src/lib/quoteSelection.test.ts

# Builders
node --test src/lib/community.test.ts src/lib/wallModeration.test.ts
```

For an edit loop, run `node --test --watch src/lib/seoChecks.test.ts` with the relevant file. Stop that watcher with Ctrl+C when finished. Narrow a reproduction with `node --test --test-name-pattern="Googlebot" src/lib/seoChecks.test.ts`. Verify the expected test actually ran. Clear filters for the final run. See the [Node 24 test runner](https://nodejs.org/docs/latest-v24.x/api/test.html).

## 2. Avoid redundant builds

- Batch related edits. Reuse a verified local Worker for changes confined to a checker, test or documentation when the app and fixtures are unchanged. Run updated checkers from the working checkout.
- Rebuild the isolated Worker after changes to application code, rendered content, dependencies, build configuration or build-time data. Check uncommitted and untracked inputs as well as HEAD. Identify the isolated source snapshot, fixture version and port in the report.
- Use the approved isolated preview setup under the project. Verify local fixtures, default and build bindings, disabled remote access and absence of production env files. The preview variable alone does not isolate static generation. See [Cloudflare notes](CLOUDFLARE.md). Never run a remote migration or a deploy script for testing.
- `npm run preview` already builds. Avoid running a separate build immediately before it. Keep useful build caches unless there is evidence of stale output. Never overlap builds or previews that write to the same SQLite state. If locked, identify the owner and coordinate. Do not stop another agent's process.
- Verify the local URL, current content and redirects before starting browser checks. In the test terminal set `$env:SEO_CHECK_BASE = 'http://127.0.0.1:8787'` with the verified port. Use that same terminal for SEO, UI and browser commands. A listener on the expected port alone proves nothing about its build.
- Run independent read-only checks concurrently when resources permit. Avoid competing builds, shared output directories, TypeScript caches being written concurrently, and duplicate browser jobs using the same session. The current browser script uses a fixed session name.
- For a focused Chrome check, use a separate session and local fixtures. Keep real form submissions, emails and production writes disabled. Test a fresh entry before warming a page that may have a first-visit bug. The existing browser script runs the full suite and has no feature selector.

## 3. Finish and report

Run the complete [release checklist](../AGENTS.md) once on the final candidate. Keep all existing visual reviews, device sizes, motion settings, SEO checks and contact safeguards. Fix a failure by reproducing the smallest failing case first. If the candidate changes, obtain a clean full pass on the corrected candidate before release. Do not repeat a passing suite merely because the same candidate moves from implementation to review or from push to deployment. Verify live behavior separately after an approved deployment.

Record the source revision and working changes, preview identity, commands, exit codes, pass/fail/skip counts, elapsed time by stage, failures and retries. Explicitly label partial checks. Reviewers should use this evidence and independently check risk areas. Release approval stays with the owner.

## 4. Browser acceleration proposal — not installed

The repository currently uses Node tests and agent-browser. Keep those working. The suggested next experiment is [Playwright Test](https://playwright.dev/docs/test-cli) for the slow browser journeys. There are no new npm shortcuts in this documentation update.

1. Time the existing build, route checker and browser journeys separately on the same snapshot. Compare three runs under similar conditions and record the median. Track cold and warm builds separately.
2. Pilot one navigation flow and one mocked contact flow using isolated browser contexts. Keep the current Chrome control workflow for manual checks. Preserve request interception, local-only guards and synthetic responses before any form interaction.
3. Use [web-first assertions](https://playwright.dev/docs/best-practices) for relevant UI state. Keep bounded stability checks for delayed scroll drift. Capture traces on failure and flag retries. A passing retry still needs investigation.
4. Split by feature so developers can run one file or named test. Start with one worker and benchmark [two workers](https://playwright.dev/docs/test-parallel) only for independent read-only flows. Isolate browser storage and fixtures. Keep shared-state tests serial.
5. Compare coverage against the current release suite, including deliberately injected failures. Adopt the faster runner only after parity and measured gains. Keep first-load FAQ, mobile pricing, accessibility, no-JS, reduced motion and Builders progress checks. Do not remove scenarios to improve timing.
