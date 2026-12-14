# Claude final launch review: Studio launch candidate

Prepared 14 December 2026 by Claude (Lead Implementation Engineer) for Codex's independent review. Nothing is committed, pushed or deployed. No external action was taken.

**Updated 15 December 2026 after Codex's final review** ([CODEX-FINAL-LAUNCH-REVIEW.md](CODEX-FINAL-LAUNCH-REVIEW.md)): both P1 findings and the SEO timeline wording are corrected. See §39. Sections 4, 12, 28, 31, 32, 33, 34, 37 and 38 are revised to match. §39.6 supersedes the counts and timings in §29 and §30 (95 tests, 1,077 s browser run).

Related evidence (not repeated here):
- A: [STUDIO-PHASE-3B-KEYWORD-OWNERSHIP.md](STUDIO-PHASE-3B-KEYWORD-OWNERSHIP.md)
- B: [STUDIO-PHASE-3B-CONVERSION-AUDIT.md](STUDIO-PHASE-3B-CONVERSION-AUDIT.md)
- C: [STUDIO-CONTENT-AND-AUTHORITY-PLAN.md](STUDIO-CONTENT-AND-AUTHORITY-PLAN.md)
- D: [STUDIO-SEARCH-AND-AI-VISIBILITY.md](STUDIO-SEARCH-AND-AI-VISIBILITY.md)
- E: [STUDIO-LAUNCH-MEASUREMENT.md](STUDIO-LAUNCH-MEASUREMENT.md)
- F: [STUDIO-PRODUCTION-LAUNCH-CHECKLIST.md](STUDIO-PRODUCTION-LAUNCH-CHECKLIST.md)
- Marketing drafts: [STUDIO-LAUNCH-MARKETING-PLAN.md](STUDIO-LAUNCH-MARKETING-PLAN.md)
- Scripts: `docs/research/phase-3/claude/phase3b/`

## 1. Executive summary

- Phase 3A, 3A.1 and 3B are in one working-tree candidate on `dev`, on top of `0490b61`.
- The commercial copy now matches Codex decisions A to G:
  - Meta ads scope is clarified.
  - "Written Scope & Pricing" replaces "Zero Retainer Lock-in".
  - Timelines come from D1.
  - There are no country-service routes.
- The contact form has an explicit "Show budgets for" market select. The reproduced failing journey `/ → /us → /service/meta-ads → contact` now opens on USD.
- Keyword measurement: 39 of 48 frozen phrases appear on their owner pages (2 before). Measurement is not a quota:
  - Nine hub phrases were left out after a read-aloud review, because the sentences carrying them read forced or made claims about competitors.
  - "local seo expert" was dropped rather than written as a self-claim.
- Every check passes on the isolated build (see §29). Readiness verdict: §37.

## 2. Baseline branch and commit

| | |
|---|---|
| Branch | `dev` |
| HEAD | `0490b61` "Share six-market Phase 3 SEO research and Studio implementation handoff" (14 Dec 2026) |
| Previous | `caf7fb7` |
| Working tree | Uncommitted: 37 tracked files changed (+502 / −139 lines), 11 untracked paths (§5) |

## 3. Preserved Phase 3A.1 changes

The pending 3A.1 files were confirmed before editing, and their content is kept:

- `PROGRESS.md`, `TASKS.md`
- `how-much-does-a-website-cost-in-india/page.tsx`
- `HubLocal.tsx`
- `hubFocus.ts` and `hubFocus.test.ts`
- `IntentLandingPagesData.ts`, `websitePlanning.ts`
- `priceText.ts` and `priceText.test.ts`
- The untracked 3A docs and `phase3a-filter.mjs`

This sprint edited `hubFocus.ts`, `priceText.ts`, `priceText.test.ts`, `websitePlanning.ts`, `TASKS.md` and `PROGRESS.md` on top of them. Those edits were additive: one UAE body sentence, the `{delivery:}` token, one new test, and copy additions. The 3A.1 tests in `hubFocus.test.ts` (6) still pass.

## 4. Complete changed-file inventory

| Area | Files |
|---|---|
| Attribution and contact | `src/lib/attribution.ts` (+test), `src/components/site/AttributionCapture.tsx`, `src/components/site/PhoneActionBar.tsx`, `src/components/contact/ContactForm.tsx`, `src/data/contactOptions.ts` (+test), `src/components/views/HomeEnquiryForm.tsx` |
| Price and delivery tokens | `src/lib/priceText.ts` (+test) |
| Homepage and hubs | `src/components/views/HomeView.tsx`, `src/components/home/HomeHero.tsx`, `src/content/homeSections.ts`, `src/content/plainOffer.ts`, `src/content/countryHubs.ts`, `src/content/hubFocus.ts` (+test, 3A.1), `src/components/country/CountryHubPage.tsx`, `src/components/country/HubLocal.tsx` (3A.1) |
| Service and intent pages | `src/data/serviceDetailData/adManagement.ts`, `src/data/serviceDetailData/searchServices.ts`, `src/data/intentLandingPages/websiteBudgets.ts`, `startupWebsites.ts`, `websitePlanning.ts`, `src/data/IntentLandingPagesData.ts` (3A.1) |
| Pricing, calculator, FAQ, India | `src/components/views/PricingView.tsx`, `src/app/(site)/calculator/page.tsx`, `src/app/(site)/faq/page.tsx`, `src/app/(site)/in/page.tsx`, `src/app/(site)/how-much-does-a-website-cost-in-india/page.tsx` (3A.1) |
| Metadata and schema | `src/data/siteMetadata.ts`, `src/data/siteConfig.ts` (founder name in BlogPosting author), `src/data/MarketSeo.ts` (comment only) |
| Trust | `src/components/views/FounderView.tsx` ("Works with" names the six markets) |
| Motion and pricing cards (§39) | `src/styles/studio.css`, `src/components/blocks/ServiceCardFacts.tsx` |
| Tests | `scripts/check-browser.mjs` (stationary CTAs, early clicks, intended-market journeys), `scripts/check-ui-contracts.mjs` (SEO timeline label) |
| Logs | `TASKS.md`, `PROGRESS.md` |

## 5. New files

- Docs A to G and the marketing plan (links above).
- `docs/CLAUDE-PHASE-3A-REVIEW.md` and `docs/STUDIO-PHASE-3A-ADOPTION.md` (from 3A).
- `docs/research/phase-3/claude/phase3b/`: `shortlist`, `curation`, `rank`, `gap-check`, `measure`, `extract`, `build-doc-a`, `market-journeys`, `csv` (`.mjs`), plus `selected.json`, `market-journeys.json` and the hand-written template and notes.
- `docs/research/phase-3/claude/scripts/phase3a-filter.mjs` (from 3A).

The following were kept out of tracked files because they are generated, large or local: browser profiles, logs, screenshots, page extracts, `ranked.json`, the shortlist CSV and the isolated copy. All of them stay in the ignored `.wrangler/`.

## 6. Research methodology

Saved research only. No new paid research was done.

- **Sources:** the Phase 3 CSVs in `docs/research/phase-3/claude/`.
- **Method:** country-aware clusters, gates, a traceable score and grouping of variations, then curation by hand. Each phrase is checked against the offer and the wording rules.
- **Freeze:** `rank.mjs --freeze` writes `selected.json`. After implementation, `measure.mjs` checks each measured phrase on its rendered owner page.
- **Gap check:** 445 gap records; 41 in commercial clusters; 18 in the pool.

Details are in doc A, Method.

## 7. Keyword implementation

- **Frozen selection:** 48 phrases. It was 49 in the analysis draft. `ca|local seo expert` was moved to "requires further evidence" because it reads as a self-claim of expertise.
- **Natural forms:** these phrases are measured in their natural form: "hire a website developer" (IN, UK, US), "seo consulting services in india", and "website design cost in dubai".
- **Measured before** (Phase 3A.1 extracts): 2 / 48.
- **Measured after** (final isolated build): 39 / 48.
- **Not on page by choice (9):**
  - CA: "local seo packages for small businesses", "seo for small businesses", "website design for small businesses"
  - UK: "website designers for small business", "website design for small businesses"
  - US: "monthly seo package", "google maps seo services", "affordable web design packages", "professional website design for small businesses"
  - An earlier wording reached 48 / 48. It was rewritten because it read keyword-stuffed (§31).
- **Studio keyword ledger:** `check-studio-keywords` checks the existing 90-row ledger: each owner page links to the contact form with the right service and source. It passes.
- **Classification of the rest:** 358 natural variations, 32 supporting content, 65 future market, 271 requiring evidence, 28 excluded.

## 8. Global homepage implementation

- **No implied global price.** The hero links to "Prices for your country, in your currency ↘" (`#local-pricing`), and the service cards read "Priced per country".
- **Marquee:** "Written Scope & Pricing" (decision A).
- **Promise:** "Landing page live in {delivery:landing-page-basic}" from D1. If the field is empty, the promise is dropped, and the heading count follows the number shown.
- **Hero intro:** names the four services and "founder-led studio".

## 9. Country hub implementation

- **Hub FAQs:** new or extended on all five hubs, in natural wording:
  - US: SEO package, website design quote, affordable web design packages
  - UK: small business SEO packages, Facebook ads only, website design package and quote
  - CA: SEO package cost
  - AE: SEO consulting, Dubai website development cost
  - SG: website development costs
- **No new routes.** `MarketConfig` is unchanged.
- **`/in`:** the FAQ and metadata now come from D1 tokens.
- **Hub promise:** uses each hub's services.

## 10. Commercial service implementation

**Meta ads** (`/service/meta-ads`), per decision C:
- The fee covers setup, standard ad images, weekly optimisation and a weekly written report.
- Ad spend is paid to Meta.
- Filming, complex video, paid assets and out-of-scope work are quoted in writing.
- No quantities are stated.
- New sections: "What the Facebook ads management fee covers" and "Where the ads send people".

**Website development** (`/website-development`):
- Concrete process steps.
- A timeline from D1.
- "What do I supply / what is handed over".
- An affordable answer that links out.

**SEO** (`/seo-services` and `/service/seo-local-seo`): the roles are separated. See doc B, finding 7.

**Landing page:** Facebook and Instagram ad fit, "when is a landing page enough", and a timeline from D1.

**Organic social media:** still excluded (decision D). `/industries/dentists` stays (decision B).

## 11. Pricing and calculator implementation

- **`/pricing`:**
  - The sub-line names website design pricing.
  - New "Before you compare" list: one-time vs monthly, domain and hosting renew in your name, ad spend to Meta, custom quotes, and written scope, price and delivery time.
  - No cancellation promise.
- **`/calculator`:**
  - Title: "Website Cost Calculator for India, in Rupees".
  - An intro sentence, and a link to country prices for visitors outside India.
  - No logic change.
- **Prices:** unchanged. Every India price in the edited copy is a `{price:}` token. Hub prices come from `hubPrices`. No currency conversion.

## 12. Contact market implementation

- **Intended market:**
  - `rs-market` (sessionStorage) records the last hub viewed. It is written only with valid codes.
  - An explicit pick in the form overrides it and is remembered.
  - First-touch `rs-attribution` (landing page, channel, UTMs) is never rewritten (decision F).
- **The form:**
  - A native `<select id="contact-market">` labelled "Show budgets for", with the six options in the brief's order and wording.
  - With no known market it shows "Choose a market (rupees shown)" and sends `market: ''`. Rupees are a fallback, not a choice.
- **Switching market:** clears a budget the new currency does not offer, and keeps services and written details.
- **Order of precedence (revised, §39):** one helper, `resolveMarket` in `src/lib/attribution.ts`, used by the contact form, the homepage form (payload and lead event) and the phone bar: an explicit pick on the current form → the country offer being viewed (the page, or a validated country `source`) → the last market shown this tab (`rs-market`, for neutral pages) → the first landing page → `''` (never India by default). The server rule (`enquiryMarket`) is unchanged: it accepts the sent market as the explicit choice.
- **Phone bar:** `PhoneActionBar` uses the same rule. Its quote link carries the page the visitor is on, and on `/contact` it shows no contact link (the form is already there).

## 13. Conversion improvements

See doc B, "What was implemented":
- Concrete scope and timelines.
- The pricing comparison list.
- A clear Meta ads scope.
- The SEO role split.
- The landing page fit.
- The calculator routes visitors outside India to their prices.

## 14. Portfolio and trust improvements

- "Works with" on the founder page names the six markets and "remotely" (it said India only).
- Founder schema now has one consistent name.
- Client work and demos keep their existing labels (`/works` explains the split).
- No invented trust signals:
  - no ratings, reviews, client counts or years
  - no team, offices or awards

## 15. Content changes

- No new articles were created. Up to four future articles are proposed, with evidence, in doc C.
- Existing guides are mapped to commercial pages in doc C §2.

## 16. Internal linking

- The `check-seo-routes` click-path check passes (every sitemap page is reachable from `/`). There are 176 contact service anchors on 93 pages, the same as the baseline.
- Hubs link to a service page (`/us` → Meta ads; `/ae`, `/ca`, `/sg` → local SEO; `/uk` → contractors).
- The homepage website card stays a single link. A nested link would be invalid HTML. The landing page is one click away from `/website-development`, `/service` and `/pricing`.

## 17. Technical SEO

- No change to robots.txt, llms.txt, the sitemap architecture, domains or redirects.
- 126 sitemap URLs, the same as the baseline.
- Canonicals, hreflang (six hubs plus `x-default`), legacy redirects (90 mappings) and unknown-route 404s are verified by `check-seo-routes` on the isolated build.
- Changed titles: `/calculator`. Changed descriptions: `/in` (now a D1 token) and `/calculator`. Unique titles and H1s are verified.

## 18. Structured data

- The FAQ schema uses the same filled text as the visible FAQ (`/in`, `/faq`, hubs).
- Hub Service and Offer prices match the visible `hubPrices`.
- The India Offers come from the same D1 list as the visible prices.
- Fixed: BlogPosting `author.name` now uses `siteConfig.ownerName`, the same as every other node with the founder `@id`. Before, it was "Rahul Reddy" on 8 posts and "Rahul Reddy Adelli" elsewhere.
- Not fixed, flagged in doc D:
  - Unverified `sameAs` profiles (founder decision).
  - BlogPosting `mainEntityOfPage` pointing to a `#webpage` node that is not emitted on the 8 older posts (low).
  - `areaServed` "Worldwide" on India-priced intent pages (low).

## 19. Search and answer-engine readiness

Doc D:
- Server-rendered content.
- 59 of 60 saved prompts map to an existing page.
- Entity consistency table.
- No visibility has been measured as achieved. The only measured value is 0 for reddystack.com.

## 20. Accessibility

- The market control is a native `<select>` with a visible `<label>` inside the Budget fieldset. It works by keyboard and is announced by screen readers.
- Budget chips keep `aria-pressed`.
- The browser check verifies keyboard form submission, contrast of primary buttons at rest and on hover, focus after the mobile price jump, and reduced motion.

## 21. Performance-related changes

None intended. The changes are text, one native select and a small sessionStorage write.

The size check passes (`check:size`). No claim from local Lighthouse (AGENTS.md).

## 22. Analytics and attribution

- `contact_form_submit` sends `market` as the intended market: the explicit pick, then the inferred market.
- The homepage form now sends `enquiryMarket(attribution, sourcePage)`, the same rule as the server record. Before, it ranked the landing page first and could disagree with the stored lead.
- The calculator is unchanged: rupees, landing market.
- No PII in events, verified by the browser check.
- No events were sent to production analytics. In `check-browser`, `gtag` is stubbed. In the screenshot and diagnostic sessions, GA cannot load, because the bundle has no measurement ID and the host is not reddystack.com (§24).

## 23. Builders regression checks

`check-browser` covers Builders navigation, local lesson progress, tool search recovery, the playground and sketch undo. The opening paths to Studio and `/community` are also checked. Result: §29.

## 24. Data and environment safeguards

- The isolated copy is `.wrangler/release-check-15`:
  - `wrangler.json` and `worker.json` bind `DB` and `NEXT_TAG_CACHE_D1` to `reddystack-layout-preview` with `remote: false`, in both the default bindings and `env.build`.
  - The preview log shows both bindings as `local`.
- `.open-next/cloudflare/next-env.mjs` is empty after the build. There are no `.env*` files in the copy.
- Fixture only: `delivery_time` was set to "5-7 days" and "2-3 weeks" in the copy's local D1, matching production `/pricing` as read on 14 December. Production D1 was not read or written.
- No production email, analytics, writes or migrations:
  - `/api/contact` and `/api/calculator` are aborted, and successful paths are mocked in the page.
  - In `check-browser`, Turnstile is stubbed on loopback. The screenshot and diagnostic sessions loaded the real Turnstile widget but submitted nothing.
  - Analytics could not fire in any session. The built bundle contains no GA measurement ID (searched `.open-next` for `G-` IDs: none). `GoogleAnalytics.tsx` also enables GA only on the reddystack.com hosts, never on 127.0.0.1.
- The preview was started and stopped by its own process id. Other agents' processes were not touched.

## 25. Desktop screenshots

At 1440 × 1000, motion on and reduced: `.wrangler/phase3b/shots-final/*-1440-*.png`. The routes are listed in §27.

## 26. Mobile screenshots

At 360 × 780 and 390 × 844, motion on and reduced: `.wrangler/phase3b/shots-final/*-360-*.png` and `*-390-*.png`.

## 27. Reduced-motion evidence

Every route was captured with `prefers-reduced-motion: reduce`. The contact captures open on USD because the screenshot session visited `/us` first, which is the intended-market behaviour. A direct visit opens on "Choose a market (rupees shown)" (§28, asserted in `check-browser`). Reduced-motion captures are named `*-reduced-motion.png`, and each records `matchMedia(...).matches`. `check-browser` also asserts the reduced-motion behaviour.

Routes:
- `/`, `/#local-pricing`, `/us`
- `/contact` at the market select
- `/service/meta-ads`, `/pricing`, `/website-development`
- the landing page, `/seo-services`, `/calculator`
- `/community` (Builders)

## 28. Mocked customer journeys

All of these run with real clicks in `scripts/check-browser.mjs`, with no network submission:

| Journey | Expected | Result |
|---|---|---|
| Market journeys after Codex's review (all 390 × 844, message typed before the switch, mocked submit) | See §39.4 | Pass |
| `/service/meta-ads` early CTA on a 360 px phone | Meta ads preselected, rupee budget, lead event without PII | Pass |
| `/in` → calculator → saved quote (mocked) | `landing_page = /in`, `market = in`, lead | Pass |
| Unknown service and an external `source` | No category preselected; canonical `/contact` | Pass |

The analysis-phase browser record of 8 journeys is in `docs/research/phase-3/claude/phase3b/market-journeys.json`. It is the baseline that showed the two failing journeys.

## 29. Tests and commands

Root (repo):

| Command | Result |
|---|---|
| `npm run lint` | pass |
| `node scripts/check-contact.mjs` | pass |
| `npm test` | 95 tests, 95 pass (baseline 92; +3) |
| `npm run typecheck` | pass |
| `npm run check:size` | pass |
| `npm audit` | 0 vulnerabilities |
| `git diff --check` | clean; new untracked files also checked for trailing whitespace |

Isolated build and preview (`.wrangler/phase3b/final-gate.ps1`, port 8796):

| Step | Result |
|---|---|
| Isolated OpenNext build (`release-check-15`, final source) | exit 0, 159 s; `next-env.mjs` empty |
| Worker preview | HTTP 200 after 47 s; `env.DB` and `env.NEXT_TAG_CACHE_D1` both `local` |
| `check-seo-routes.mjs` | pass: 126 sitemap pages; 176 contact service anchors on 93 pages |
| `check-ui-contracts.mjs` | pass |
| `check-studio-keywords.mjs` | pass: records 90, serviceAndSource 90, exact 5 |
| Phase 3B extract and measure | 39 / 48 measured phrases on their owner pages (§7) |
| `check-browser.mjs` (final) | pass, 1,077 s, including the intended-market journeys, Builders and reduced motion |
| Screenshots (`.wrangler/phase3b/shots.mjs`) | 66 captures at 360, 390 and 1440, motion on and reduced (33 with `prefers-reduced-motion` confirmed true); no horizontal overflow; inspected by eye: home 1440 and contact 390 |

## 30. Stage timings

| Stage | Time |
|---|---|
| Root checks (lint 27 s, check-contact 2 s, tests 2 s, typecheck 6 s, size 2 s, audit 4 s) | about 45 s |
| Isolated build | 148 to 183 s (four builds) |
| Preview start | 39 to 44 s |
| SEO, UI and keyword checks | about 19 s |
| Browser regression | 1,077 s |
| Screenshots | 962 s |

## 31. Failures and resolutions

| Failure | Resolution |
|---|---|
| The first browser run was stopped by my own 900 s `timeout` during the FAQ-jump loop. Every section until then had passed. | Not a test failure. The full Phase 3A run took 1,046 s. The final run has no time limit. |
| Measurement showed 13 hub phrases missing after the first build. | Natural wording was added on `/us`, `/uk` and `/ca`. "local seo expert" was dropped as a self-claim, not forced. |
| A helper report said doc A did not exist. | That was only true at the time: doc A was moved from `.wrangler/phase3b/` into `docs/` afterwards. |
| After the second build, `check-browser` failed once on the no-JS check for one blog post. | When rerun alone, the page passed (H1 and CTA visible, nothing hidden), and the step passed in the next two full runs. Cause not determined. |
| The new market journey failed twice. The click on the `/us` focus-card link did not navigate. | Diagnosed with event logging: `pointerdown` landed on the link but `click` landed on its parent. In the first candidate the test waited for the link to stop moving; Codex rejected that as hiding a product defect. **Superseded:** the card no longer moves (§39.2) and the wait is removed. The regression test clicks during the entry animation. |
| Read-aloud copy review before handoff: the sentences added to reach 48 / 48 on `/us`, `/uk` and `/ca` read forced, and two `/seo-services` sentences were ungrammatical or claimed things about competitors. | Rewritten plainly. Measured phrases fell to 39 / 48 and are reported as that. All checks were rerun on the rewritten build. |
| `serve.ps1` changes the working directory, so the first gate script wrote its check results into the wrong folder. | The gate script now uses absolute paths, and the checks were rerun. |

## 32. Before-and-after verification metrics

| Metric | Baseline | Candidate |
|---|---|---|
| Unit tests | 92 | 97 (95 at first review, plus 2 for §39) |
| Sitemap URLs | 126 | 126 |
| Contact service anchors | 176 on 93 pages | 176 on 93 pages |
| Legacy keyword mappings (`docs/STUDIO-KEYWORD-ADOPTION.md` rows, all with owner link, service and source) | 90 | 90 (`check-studio-keywords`: records 90, serviceAndSource 90) |
| Phase 3B measured phrases (frozen selection) | 2 / 48 | 39 / 48 |
| Ledger rows whose exact phrase is on the owner page (`check-studio-keywords` `exact`) | 5 (Phase 2A.2) | 5 |
| Mocked international CTA journeys | 8 recorded (2 failing) | Failing journeys fixed and tested by rendered clicks |

The earlier "13/20 primary, 0/10 secondary" figures came from the Phase 3A keyword matrix. They are superseded by the frozen Phase 3B selection above. Both are measurement, not a quota.

## 33. Unresolved release blockers

None in the code candidate.

Pre-deploy conditions (doc F), which are not code blockers:
- Production D1 `services.delivery_time`: confirmed by Codex on 15 December. Done.
- Owner approval for the release.

## 34. Non-blocking improvements

- Founder `sameAs`: X, Telegram, LinkedIn and GitHub are unverified (doc D). Keep them or remove them after the founder confirms.
- BlogPosting `mainEntityOfPage` on 8 older posts points to a `#webpage` node that is not emitted. The guides are typed BlogPosting with a `#webpage` id.
- `areaServed: Worldwide` on India-priced intent pages.
- `llms.txt` says "Rahul Reddy" on one line. It is left as it is, because the brief forbids changing llms.txt without a technical requirement.
- `docs/BUSINESS_PROFILE.md` and `docs/AI_SEO_PLAYBOOK.md` are stale. They still list Google Ads and video services. They are internal, but they are the source for listings.
- `MarketConfig.marketCurrency` returns USD for all non-India hubs. Its only caller uses it as "not rupees", so there is no visible effect.
- The homepage form lists "Automation" (included with websites, otherwise a custom quote).
- `/community?view=learn` and `?view=stack` are in the sitemap with self-canonicals. Confirm they are meant to be indexed.

- Link movement on `/us`: **fixed** (§39.2). My earlier diagnosis here missed the cause: the card's own `studio-card` scale animation (0.6 → 1 over 1.5 s). The ancestor walk ran after the animation had ended.

## 35. Founder decisions genuinely required

1. Release approval for this candidate, then commit, push and deploy (doc F).
2. Which founder social profiles are real (`sameAs`).
3. Approve or decline the external listing corrections (GoodFirms phone, Clutch services), drafted in doc C. Nothing was changed.
4. Approve or decline the launch marketing drafts. Nothing was posted.
5. Optional: one labelled live contact test after deploy (doc F §7).

## 36. External actions taken

None:
- no commit, push, PR or deploy
- no production D1 read or write
- no emails, and no analytics events (no GA measurement ID in the local build; GA runs only on reddystack.com)
- no Search Console, GA4, DNS or Cloudflare change
- no listings, accounts, messages or purchases

Production `/pricing` was read once as a public page during the analysis phase, to confirm the timelines.

## 37. Final production readiness recommendation

**Ready for Codex approval of the corrected candidate** (§39.8).
- The candidate is complete and passes every local check on an isolated build, including the corrections in §39.
- This is not a claim of production success. Live behaviour, delivery, rankings and speed are unverified until the approved deploy and the checks in doc F.
- Recommended release path: Codex review, then owner approval, then deploy using doc F on 18 December.

## 38. Exact instructions for Codex review

1. Review the diff: `git diff 0490b61 --stat` and `git diff 0490b61`. Read the untracked files listed in §5.
2. Focus on:
   - `src/lib/attribution.ts`, `src/components/contact/ContactForm.tsx`, `src/components/views/HomeEnquiryForm.tsx`, `src/components/site/PhoneActionBar.tsx` and `src/lib/priceText.ts` (logic)
   - `src/styles/studio.css` and `src/components/blocks/ServiceCardFacts.tsx` (§39)
   - `src/data/serviceDetailData/adManagement.ts` and `src/content/countryHubs.ts` (claims)
3. Re-run the root checks from §29.
4. Rebuild an isolated copy:
   - local D1 with `remote: false` in the default bindings and in `env.build`
   - `delivery_time` filled in the fixture only, with SEO set to "First movement in 4-8 weeks" (as in production). Without it the SEO label assertion in `check-ui-contracts.mjs` is skipped.
   Then run `scripts/check-seo-routes.mjs`, `check-ui-contracts.mjs`, `check-studio-keywords.mjs` and `check-browser.mjs` against it.
5. Spot-check the screenshots in `.wrangler/phase3b/shots-final/`, or regenerate them with `node .wrangler/phase3b/shots.mjs http://127.0.0.1:<port>`.
6. Re-measure the keywords:
   ```
   node docs/research/phase-3/claude/phase3b/extract.mjs <base> .wrangler/phase3b/pages-after
   node docs/research/phase-3/claude/phase3b/measure.mjs .wrangler/phase3b/pages-after --list
   ```
7. Check the copy against the rules:
   - no "AI"
   - no invented claims, discounts or guarantees
   - no cancellation promise
   - prices unchanged
8. If you approve, follow doc F.
9. `.codex-attachments/` is untracked and is not part of the candidate. Do not stage it (no `git add -A`).

## 39. Corrections after Codex's final review (15 December 2026)

Brief: [CODEX-FINAL-LAUNCH-REVIEW.md](CODEX-FINAL-LAUNCH-REVIEW.md). Both P1 findings were reproduced on the previous build before any change (§39.3), then fixed together.

### 39.1 International market attribution

**Root cause.** Three components each had their own market order, and none matched the brief:
- `ContactForm` passed the remembered market (`rs-market`) as if it were an explicit choice, so a stale UK pick outranked a fresh `?source=/ae` offer.
- `HomeEnquiryForm` sent no market at all. The server then derived it from the first landing page (`/us`), and the lead event used the same rule. A pick made on `/contact` never reached the homepage form.
- `PhoneActionBar` built `/contact?source=/<market>` from its own chain, so on `/contact` it showed a stale, redundant quote link.

**Change.**
- `src/lib/attribution.ts`: new `resolveMarket` (pure) and `intendedMarketFor` (reads this tab's `rs-market` and first landing page). Order: explicit pick on the current form → country offer being viewed (page path, or a validated country `source`) → last market shown (neutral pages) → first landing page → `''`. Invalid or tampered values are ignored. Blocked storage falls back to the page and source without throwing.
- `ContactForm.tsx`: infers with `intendedMarketFor('/contact', sourcePage)`; an explicit pick is still `chosen` and wins. The page is keyed by `source`, so a new offer remounts the form and starts from that offer.
- `HomeEnquiryForm.tsx`: sends `attribution.market = intendedMarketFor(sourcePage)` in the payload and uses the same value for the lead event.
- `PhoneActionBar.tsx`: same rule. The quote link carries the page the visitor is on (`/contact?source=<pathname>`), and no contact link is shown on `/contact`. The India "Price calculator" action stays there.
- Unchanged: first landing page, channel and UTMs (`rs-attribution`), the server's `sanitizeAttribution` and `enquiryMarket`, budget brackets and prices.

### 39.2 Commercial CTAs moving during scroll entry

**Root cause.** `RevealObserver` adds `scroll-card` to below-the-fold cards. `studio.css` then plays `studio-card` (`scale(.6)` → `scale(1)` over 1.5 s) on `.scroll-card.is-revealed`. The `/us` focus card holds the quote and detail links, so they moved 113–154 px while the card grew. A press on the link and a release elsewhere is not a click, so nothing navigated. The `:focus-within { animation: none }` rule probably made it worse: pressing the link focuses it, which cancels the animation and snaps the card to full size between press and release. This matches Codex's pointerdown on the anchor and pointerup on a paragraph. The rule is kept for keyboard focus; with no geometric animation left on these cards, it has nothing to snap.

**Change** (`src/styles/studio.css`, CSS only):
- A scroll card that is a link, or contains a link or button, and a section block that contains one, now fades in (`studio-fade`: opacity only) instead of scaling or sliding. Same duration, delays and easing.
- The phone action bar fades instead of sliding 12 px when it reappears.
- Unchanged: the homepage opening animation (above-the-fold cards and hero links keep `studio-card`), cards without interactive content, the keyboard-focus rule, reduced motion (no entry animation at all), and no-JS visibility (`awaiting-entry` is added by script only).
- Scope note: the fade applies site-wide to any such card below the fold (offer cards, service cards, home-intro cards on a phone), not only the hub focus card.
- Not changed: inner pages' first block still slides 12 px over 0.32 s (`studio-arrive`). The service-page early CTA sits in it. The existing immediate `earlyCta` click passes, so it was left alone.

### 39.3 SEO delivery wording

Production D1 holds `delivery_time = "First movement in 4-8 weeks"` for SEO. `ServiceCardFacts` labelled every value "Ready in:", which presents a ranking outcome as a delivery date.

**Change** (presentation only; production D1 untouched): `src/components/blocks/ServiceCardFacts.tsx` shows monthly services as "Typical timeline: First movement in 4-8 weeks. An estimate, not a promise of results." One-time services keep "Ready in: …". The timeline is kept on one line (`whitespace-nowrap`) so "4-8" does not break. Used by `/calculator` and the cost guide. The cost guide shows only one-time cards.

Local evidence: the isolated copy's local D1 SEO row was set to the production text (local fixture only). `/calculator` renders "Ready in: 5-7 days", "Ready in: 2-3 weeks" and "Typical timeline: First movement in 4-8 weeks. An estimate, not a promise of results." Rechecked on the gate's build (source unchanged since the gate, confirmed by `robocopy /L`): the tag-stripped `/calculator` HTML contains the full sentence. At 360 and 390 px with the details open, there is no overflow on the page, the card or the line. Screenshots: `.wrangler/phase3b/seo-card-360-final.png` and `seo-card-390-final.png`. The older `seo-card-390.png` shows the "4-/8" wrap that the `whitespace-nowrap` edit fixed.

### 39.4 Before and after (same harness, same isolated preview setup)

Harness: `.wrangler/phase3b/before.mjs` (logs values, asserts nothing). The before run used the previous candidate build; the after run used the corrected build. Logs: `.wrangler/phase3b/before.log` and `after.log`.

| Measure (390 × 844 unless stated) | Before | After |
|---|---|---|
| `/us` focus links, max movement over 45 frames after scrolling into view | 139.5 px | 0 px |
| `/us` at 1440 × 1000 | 113 px | 0 px |
| `/ae` | 154.4 px | 0 px |
| `/uk` | 148 px | 0 px |
| Early click on the second focus link navigates (`/us`, `/ae`, `/uk`) | No, No, No | Yes, Yes, Yes |
| Codex sequence 1: homepage payload market | none sent | `uk` |
| Codex sequence 1: lead event market | `us` | `uk` |
| Codex sequence 2: phone bar on `/contact` | `/contact?source=/us` | no contact link |
| Codex sequence 2: fresh `/contact?source=/ae&service=website` | `uk`, "Under £800" shown | `ae`, AED budgets |

### 39.5 Regression tests

- `src/lib/attribution.test.ts` (2 new tests): the precedence rule case by case, including invalid input and "unknown is not India"; both Codex sequences against a fake sessionStorage; switching to India; blocked storage (throws on every call).
- `scripts/check-browser.mjs`:
  - **Stationary targets:** `/us`, `/ae`, `/uk` at 390 and `/us`, `/uk` at 1440. All focus-card links are sampled for 45 animation frames right after scrolling into view. The test asserts that the entry animation really runs and that no link moves 1 px or more.
  - **Early clicks:** a real click (agent-browser pointer input) is made immediately after scrolling, and the test asserts the card was still animating at `pointerdown` and that the browser navigated to the link's exact URL: the `/us` Meta ads detail link, the `/us` primary quote at 1440, the `/ae` and `/uk` secondary quotes, and the `/uk` detail link at 1440. With reduced motion: no animation, no movement, and the early click navigates.
  - **Market journeys:** each types the message first, picks a budget, switches market, then checks together the budget reset, kept services, new currency only, the kept message, and the mocked payload market, landing page, budget and lead event market:
    1. `/` → `/us` → Meta ads → quote, switch to UK
    2. Codex sequence 1 (UK pick, then the homepage form)
    3. Codex sequence 2 (`/us` → `/contact`, switch to UK, no phone-bar contact link)
    4. a fresh UAE offer after the UK pick, then back and forward, then a switch to India
    5. blocked storage (UAE offer, switch to US)
    6. a direct visit with no market (rupee fallback, switch to UAE)
  - The `clickCentred` wait was removed.
- `scripts/check-ui-contracts.mjs`: `/calculator` never shows "Ready in: First movement", and when the SEO text is present it is labelled "Typical timeline … An estimate, not a promise of results." The assertion is conditional on the text being present, so it also holds against a D1 without that value.

Focused stage (before the gate): unit tests 8/8 in `attribution.test.ts`; typecheck and lint clean; the new browser blocks were run alone against the corrected build (`.wrangler/phase3b/focused-browser.mjs`, a cut of `check-browser.mjs`): pass. UI contracts: pass.

### 39.6 Final verification

One complete gate on the finished candidate: `.wrangler/phase3b/final-gate.ps1`. Log: `.wrangler/phase3b/final-gate.log`. No retries were needed.

| Step | Result | Time |
|---|---|---|
| `npm run lint` | pass | 24.7 s |
| `node scripts/check-contact.mjs` | pass, no email sent | 1.5 s |
| `npm test` | 97 / 97 (95 before, plus 2 new) | 2.5 s |
| `npm run typecheck` | pass | 6.4 s |
| `npm run check:size` | pass | 1.3 s |
| `npm audit` | 0 vulnerabilities | 3.4 s |
| `git diff --check` | clean | 0.3 s |
| Sync of `src`, `public` and `d1` into `.wrangler/release-check-15`, then isolated build | exit 0 | 168 s |
| `next-env.mjs` | empty (`production`, `development` and `test` are `{}`) | |
| Preview on 8796 | HTTP 200; `env.DB` and `env.NEXT_TAG_CACHE_D1` both `local` | 48 s |
| `check-seo-routes` | 126 sitemap pages; 176 contact anchors on 93 pages | 19.1 s |
| `check-ui-contracts` | pass, including the SEO timeline label | 2.3 s |
| `check-studio-keywords` | records 90, exact 5, serviceAndSource 90 | 1.3 s |
| Phase 3B measure | 39 / 48 (unchanged) | 2.2 s |
| `check-browser` | pass: all earlier sections plus §39.5. Movement 0.00 px on every sampled hub and width | 1,271.7 s |
| Screenshots (`shots.mjs`) | 66 / 66 at 360, 390 and 1440 with motion and reduced motion, 0 overflow; spot-checked `us-390-motion.png` (opening hero intact) | 898.3 s |

The gate built the source once (`.codex-attachments/` is not part of the candidate). The focused stage used one earlier build, before the final `whitespace-nowrap` edit to the SEO label. Preview processes were stopped by their own PIDs and port 8796 is free.

### 39.7 Remaining genuine risks

- The stationarity proof covers the hub focus cards named in the brief, plus every card affected by the same CSS rule by construction. It does not sample every card on every page.
- Live behaviour (Turnstile, email delivery, GA) is unverified until the approved deploy and the checks in doc F. The browser checks mock the network.
- The SEO label is presentation logic. If the owner later stores a one-time service's timeline as an outcome, it would still read "Ready in".
- Not investigated further: the earlier one-off no-JS blog check failure (§31). It did not recur in the gate.
- `whitespace-nowrap` keeps the whole `delivery_time` value on one line. The value is editable in /admin, so a very long timeline could overflow the card on a 360 px phone. The current production value fits.
- "Preserve the actual referring page and service": my reading is that on `/contact` the phone bar shows no contact link, so the form keeps its own `source` and `service`; elsewhere the bar's quote link carries the real page as `source`. The bar does not add `service=`, and it did not before. On `/contact` the bar now shows WhatsApp alone at full width (`shots-final/contact-contactmarket-390-motion.png`; looked at, reads fine).
- The `:focus-within` snap explanation (§39.2) is a likely mechanism, not separately measured. The fix does not depend on it.

### 39.8 Release readiness

**Corrected candidate: ready for Codex approval.** Both P1 findings are fixed at their cause, proved with before-and-after numbers, and covered by regression tests that run as part of the standard checks. The SEO timeline is no longer shown as a delivery date. Every step of one full gate passed on the isolated build. Nothing is committed, pushed or deployed; no production data was read or changed.
