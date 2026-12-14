# Claude Phase 3A review packet

14 December 2026 · Local implementation of [CLAUDE-PHASE-3A-HANDOFF.md](CLAUDE-PHASE-3A-HANDOFF.md). Keyword decisions are in [STUDIO-PHASE-3A-ADOPTION.md](STUDIO-PHASE-3A-ADOPTION.md).

## 1. Executive summary

**Phase 3A.1 update:** Codex's corrections are in [section 21](#21-phase-3a1-corrections), which supersedes the release readiness in section 19.

All six hubs and the India cost guide now have the buyer answers the brief asks for. Each answer uses the existing components, prices and preselected packages. There is one structural addition: an optional second quote button on the hub focus card. It is used on /ae (website) and /uk (landing page). Titles, meta descriptions, H1s, canonicals, hreflang and robots match the previous build on all seven routes. The Phase 2 keyword baseline is unchanged. Nothing was committed, pushed or deployed.

## 2. Baseline

- Branch `dev`, HEAD `0490b61` (research handoff). The tree was clean at the start. The last live application commit is `caf7fb7`.
- **Isolated dev preview:** `.wrangler/release-check-13` on port 8791 (`next dev`). Its `src` was synced from this tree, and `diff -rq` is clean.
- **Previous build:** port 8788, workerd from `.wrangler/release-check-13/.open-next`. Used only as the "before" comparison and left running. Its `src` folder now holds the Phase 3A edits, synced there for the dev preview, so that folder no longer matches what 8788 serves.
- **Release candidate:** a fresh copy `.wrangler/release-check-14`, made from the same template. `src`, `public` and `d1/migrations` match this tree. Every D1 binding has `remote: false`, in both `worker.json` and `wrangler.json` (`env.build` included). There are no env files in the copy.
- Local D1 prices for India: landing ₹5,999, website ₹19,999, SEO ₹9,999. Other markets use the approved `hubPrices`.

## 3. Changed files

| File | Change |
|---|---|
| `src/content/hubFocus.ts` | Optional `alt` CTA type. Wording for all six hubs. |
| `src/components/country/HubLocal.tsx` | Renders `alt` as a `buttonOutline` link with the same `source` |
| `src/content/hubFocus.test.ts` | One new test: primary service per hub, `alt` only on /ae and /uk, with a distinct service and the right price |
| `src/data/IntentLandingPagesData.ts` | Optional `costRows` field |
| `src/data/intentLandingPages/websitePlanning.ts` | India guide: H2 wording, development charges sentence, first-year rows, `updatedAt` 2026-12-14 |
| `src/app/(site)/how-much-does-a-website-cost-in-india/page.tsx` | Renders `costRows` as a `<dl>` |
| `docs/STUDIO-PHASE-3A-ADOPTION.md` (new) | Keyword adoption, exclusions and cannibalisation |
| `docs/CLAUDE-PHASE-3A-REVIEW.md` (new) | This packet |
| `TASKS.md`, `PROGRESS.md` | Status, plus the 28-day measurement task |

## 4. Country by country

| Route | Brief requirement | Result |
|---|---|---|
| /in | When basic SEO is enough, what monthly work buys; SEO primary | New points "When basic SEO is enough", "What the monthly work adds" and "One-time or recurring". Primary is still `seo`. |
| /how-much-does-a-website-cost-in-india | Keep title, meta, H1 and price answer. Easier first-year comparison. Calculator link if absent. | Title, meta and H1 are identical. Four-row first-year table. Calculator links were already present on each package card (`/calculator?pick=landing-page-basic`, `?pick=website`), so none were added. |
| /ae | Which to buy first; remote delivery; SEO CTA explicit; distinct website action; Abu Dhabi | "Which to buy first" point added. The CTA reads "Request a local SEO quote in AED" (`seo`). New "Get a website quote, AED 1,649" (`website`). The remote intro and the Abu Dhabi heading and point are unchanged. |
| /us | Fee, separate spend, what to send; Meta ads selected; keep the experiment | Experiment body copy changed in one point and the note. The heading, example rows, budget, CTA and service are unchanged. "What to send for a quote" adds the existing ad account. The note states the account stays in the client's name. CTA `meta-ads`. |
| /uk | One page versus five; electrician example; handover; renewals; website primary plus a landing option | New points "What you get at handover", "One page or five?" and "Renewals and extras". The electrician table is unchanged. Primary `website`, plus new "Only need one page? £159" (`landing-page-basic`). |
| /ca | Who it fits; what is reviewed; enquiries versus taps; CAD; SEO | Experiment body copy changed in the intro and one point, as the brief required. The heading, example, CTA and service are unchanged. The intro says who it fits. Point "Count enquiries, not button taps". C$ prices. `seo`. |
| /sg | Single outlet, free versus paid, another branch; keep the FAQ and SGD | New point "More than one outlet". The report is folded into the monthly work. FAQs and S$ prices are unchanged. |

## 5. Keyword adoption

Each route has one primary query from the brief, with secondary buyer questions taken from 455 filtered research records. One held phrase, "website development charges", was adopted naturally. Exclusions with reasons are in the [adoption doc](STUDIO-PHASE-3A-ADOPTION.md#excluded). Literal phrase matches were not a target.

## 6. Before and after examples

| Route | Before | After |
|---|---|---|
| /ae CTA | "Request an AED quote" (SEO only) | "Request a local SEO quote in AED", plus "Get a website quote, AED 1,649" |
| /ca point | "Agree how enquiries are counted: We agree which forms and call buttons count as enquiries…" | "Count enquiries, not button taps: A tap on a call button is not always a call. In month one we agree what counts…" |
| /uk point | "Where a custom quote starts" / "After launch" | "One page or five?" / "Renewals and extras: Domain and hosting renew with your provider, paid by you…" |
| /in heading | "What ₹9,999 a month covers" | "What the ₹9,999 monthly SEO package covers" |
| /in point | "Rank tracking" (deliverable only) | "When basic SEO is enough: Every landing page and website includes basic SEO. That is enough if most customers already know your name or come by referral." Checked against the D1 `includes` ("SEO basics" / "basic SEO"). |
| India guide | Prose: "For a five-page site, start with ₹19,999…" | "Our website development charges are one-time build fees…" plus a table: landing page ₹5,999 once; five-page website ₹19,999 once; monthly SEO ₹9,999 only if chosen; renewals from the second year |

## 7. Conversion

- Buyers who do not fit the hub's main package (/ae without a site, /uk wanting one page) get a correctly labelled second action. Before, they had to pick a package on the contact form themselves.
- Each answer covers price, what is included, what costs extra, what to send, who owns the accounts and which package fits. No testimonials, guarantees, discounts or urgency were added.

## 8. Technical SEO

Server HTML on the candidate Worker (`.wrangler/phase3a/route-check.mjs`) and the previous build compared with the candidate, 8788 against 8792 (`.wrangler/phase3a/meta-compare.mjs`):

| Route | Canonical | robots | H1 | Title, meta, H1 and hreflang vs previous build |
|---|---|---|---|---|
| /in /ae /us /uk /ca /sg | `https://www.reddystack.com/<code>` | index, follow | 1 | identical |
| /how-much-does-a-website-cost-in-india | self | index, follow | 1 | identical |

Sitemap dates: the hub `updatedAt` values were already 2026-12-14 in `MarketConfig`, so nothing changed. The India guide moved from 2026-12-13 to 2026-12-14 because its body content changed.

## 9. Structured data

FAQPage questions in JSON-LD all appear in the visible HTML: /in 4, /ae 6, /us 6, /uk 7, /ca 5, /sg 5 and the guide 4. No FAQ text changed. The guide's Service/Offer schema still reads the same D1 prices.

## 10. Contact and attribution

Read only, nothing submitted. Each `/contact?source=…&service=…` opened with the right package and market budget brackets:

| Link | Preselected | Budget currency |
|---|---|---|
| /ae · website (new) | Business website | AED brackets |
| /ae · seo | SEO | — |
| /uk · landing-page-basic (new) | Landing page | £ brackets |
| /uk · website | Business website | — |
| /us · meta-ads | Meta ads management | — |
| /ca, /sg, /in · seo | SEO | — |

The new link uses the same `source=<hub path>` format as the existing CTA, so attribution and analytics handling are unchanged. `check-contact.mjs` passed.

## 11. Screenshots

These are in `.wrangler/phase3a/shots/` (ignored), 44 images taken from the dev preview on 8791 with identical source (script `.wrangler/phase3a/shots.mjs`). The 28 base captures are joined by 12 `-cta` and 4 `-table` captures. The /in point wording was softened after capture (see section 15), and its card layout is unchanged. Each route was captured at 390×844 and 1440×1000, with motion and with reduced motion. At 390px there are also `-cta` captures of the button row, and the guide has `-table` captures. Every capture reported zero horizontal overflow. Both 390px CTAs are 44px tall and wrap onto separate lines.

## 12. Accessibility and reduced motion

- The new link is a real anchor with visible text and inherits the global `:focus-visible` outline.
- The cost rows are a `<dl>`.
- The reduced-motion captures confirmed `prefers-reduced-motion: reduce` was active. Content was visible and unanimated.
- Heading order is unchanged: one H1, section H2s, point H3s.

## 13. Test commands and results

The full gate ran once on the final candidate. Repo checks used this tree. Worker checks used `SEO_CHECK_BASE=http://127.0.0.1:8792`, the release-check-14 Worker, built with `npx opennextjs-cloudflare build --config worker.json`: 139 static pages, empty `next-env.mjs` exports, and every binding reported `local`. Logs: `.wrangler/phase3a-build.log`, `.wrangler/phase3a-preview.log`, `.wrangler/phase3a-gate.log`.

| Command | Result |
|---|---|
| `npm run lint` | pass |
| `node scripts/check-contact.mjs` | pass, no email sent |
| `npm test` | 89/89 pass (baseline 88, +1 new hub test) |
| `npm run typecheck` | pass |
| `npm run check:size` | 283 files OK |
| `npm audit` | 0 vulnerabilities |
| `check-seo-routes.mjs` | 126 sitemap pages pass; 176 service anchors (baseline 174, +2 new /ae and /uk buttons) |
| `check-ui-contracts.mjs` | pass |
| `check-studio-keywords.mjs` | 90 records, 11 destinations, 90 service/source, 5 exact. Identical to the previous build on 8788. |
| `.wrangler/phase3a/route-check.mjs` | 7/7 routes, no problems |
| `.wrangler/phase3a/meta-compare.mjs` (8788 vs 8792) | 7/7 identical |
| `check-browser.mjs` | pass, including the cost guide package and calculator link, mobile menu, FAQ and pricing jumps in both motion settings, the mobile quote flow, Builders journeys and reduced motion |

During development, focused groups passed: Markets 16/16, SEO plus Contact 30/30.

## 14. Timings

Final run (`.wrangler/phase3a-gate.log`; the first full run is in `phase3a-gate-run1.log`):

| Stage | Time |
|---|---|
| Isolated OpenNext build (139 static pages) | 164 s |
| Lint | 23.2 s |
| Contact | 1.3 s |
| Unit tests | 2.2 s |
| Typecheck | 5.8 s |
| Size | 1.2 s |
| Audit | 3.4 s |
| SEO routes | 16 s |
| UI contracts | 1.9 s |
| Keyword check | 1.2 s |
| Route check | 0.8 s |
| Metadata compare | 3 s |
| Browser suite | 1046.5 s |
| Screenshots (dev preview, 44 images) | 192 s |

## 15. Failures and fixes

1. **Honesty check after the first full gate.** The /in point said "Page titles, Search Console and speed checks come with every website". The D1 `includes` list only "SEO basics" (landing page) and "basic SEO" (website), so I changed it to "Every landing page and website includes basic SEO." The candidate changed, so the Worker was rebuilt and the full gate rerun. The first run's log is `.wrangler/phase3a-gate-run1.log`; the final run is section 13.
2. **Screenshots did not scroll.** The first motion-mode 390px screenshot pass stayed at the top of the page. My offset scroll interrupted the site's CSS smooth scroll. This was a test-script issue, not a site bug. Fixed with `behavior: 'instant'`, and only the screenshot pass was rerun.
3. **First isolated build failed.** It failed with `ERR_MODULE_NOT_FOUND` because my robocopy excluded every folder named `cache` or `tmp`, including folders inside `node_modules`. I restored them from release-check-13 (52,930 files in both copies). I also used the documented `--config worker.json`, which the package script does not pass. The second build passed. No retries were needed for any check.
4. **Gate script started checks too early.** In the final run, the Worker checks hit `ECONNREFUSED` because my script stopped waiting before the Worker was ready. The build and repo checks had already passed. I served the same build manually, confirmed `env.DB … local` and the corrected copy, and ran all Worker checks once. All passed. This was not a product failure.

## 16. Remaining risks

- The India prices shown are local fixture values (₹5,999, ₹19,999, ₹9,999). The live page reads production D1.
- The new outline button is the only second button on a hub card. Watch whether it takes clicks from the primary package before judging the experiment.
- The research volumes are estimates. Nothing here shows ranking or enquiry impact.

## 17. Decisions for the founder

- Approve shipping the /ae and /uk second quote buttons. These are the only new calls to action.
- The US and Canada before/after windows should start from this release, because the body copy of both experiments changed.
- Decide whether to add the held contractor SEO phrases to /industries/contractors in Phase 3B.

## 18. Phase 3B recommendations

- Measure 28 full days before and after recrawl, per market: non-brand organic clicks, genuine enquiries, qualified leads, quotes and first paid invoices (added to TASKS.md).
- No further changes to the US or Canada experiments until the 28-day comparison is done.
- Then consider the remaining opportunities listed in the adoption doc, after checking each one's local results.

## 19. Release readiness

Superseded by section 21.7 (Phase 3A.1). Original Phase 3A text: ready for Codex review. The full local gate passed on the final candidate. The 8792 Worker I started is stopped. 8788 and 8791 were not started by me and are still running. Release still needs Codex review and the owner's word for the commit, push and deploy steps. Never deploy release-check-13 or release-check-14.

## 20. External actions

None. No commit, push, PR, deployment, production D1 access, Cloudflare or Search Console change, indexing request, listing edit, contact, purchase or paid research. No form was submitted.

## 21. Phase 3A.1 corrections

14 December 2026. Corrections from Codex's conditional approval. Phase 3A was not redone, and every Phase 3A change was kept unless a finding below required editing it.

### 21.1 Findings and what changed

| Codex finding | Correction | Evidence |
|---|---|---|
| **P1, UK pricing contradiction.** "Renewals and extras" said SEO was the only monthly charge, but the UK FAQ and price list also sell Meta ads monthly. | New text, using the hub price tokens: "The build is a one-time fee. Domain and hosting renew with your provider. SEO at £159 a month and Meta ads management at £199 a month are optional, with ad spend paid to Meta. More pages, booking or payments are quoted first." | All six hubs were checked. **/in had the same flaw.** "SEO is a monthly fee" left out Meta ads, which India sells monthly at its D1 price. It now reads "SEO at ₹… and Meta ads management at ₹… are optional monthly fees". /ae, /us, /ca and /sg had no such claim. New test: `hubFocus.test.ts`, "hubs never call SEO the only monthly charge…". |
| **P1, Canada reporting claim.** It promised reports would "never overstate enquiries". | Point body: "A tap on a call button does not confirm that a call happened. Submitted forms are counted on their own, calls and messages are checked with you, and the report lists enquiries apart from other clicks." The sample report row now reads "Submitted forms, plus calls and messages you confirm. Button taps are listed separately". | The heading, price, CTA, service and the experiment are unchanged (the test asserts this). New test: "the Canada report separates enquiries from taps without promising perfect counts". |
| **P2, India first-year fallback.** A missing price became "our listed price once". | New `pricedRows()` in `src/lib/priceText.ts`, called from `fillPrices()` before the tokens are filled. A row is kept only when every price it names exists with a finite price above 0 and is not marked inactive. The renewals row stays only while a priced row remains. With no database, the table is hidden. `fillPriceText` is unchanged, so other pages behave exactly as before. | `priceText.test.ts` covers valid prices, each missing package, inactive, 0, −1, NaN, an empty list and no database. Also asserted: the filled output never contains "our listed price" or `{price:`. In production, inactive rows are already removed by `listActiveServices` (`is_active = 1`), so there "inactive" means "absent". The rendered table on the candidate: ₹5,999, ₹19,999, ₹9,999 and the renewals row, with 0 "our listed price" on the page. |
| **P1, commercial keywords.** | Four phrases were added to body copy where they describe the offer. No title, meta description, H1 or heading was changed. **/us:** "Facebook ads management covers Facebook and Instagram…" **/ca:** "Our local SEO services are a monthly plan…", and "a small service business". **/uk:** "small business website design". **/sg:** "Local SEO in Singapore pays for…". | See the matrix in [STUDIO-PHASE-3A-ADOPTION.md](STUDIO-PHASE-3A-ADOPTION.md#phase-3a1-keyword-matrix-before-and-after). 7 of the 20 phrases matched exactly before and 13 match after. The Phase 2 checker still reports 90 records, 11 destinations, 5 exact and 90 service/source. |
| **Keyword evidence.** Codex could not reproduce the 455 count. | **The count reproduces exactly**, but the method description was too loose. The exact expressions are now documented, with a script: `node docs/research/phase-3/claude/scripts/phase3a-filter.mjs`, which prints IN 43, AE 51, US 124, UK 99, CA 137, SG 1 = 455 of 6,978. **One attribution correction:** "local seo pricing" (90, KD 26) is a Canada row, not Singapore, so it was not used on /sg. | The script asserts there are no duplicate market and keyword rows. |
| **Contact and conversion.** | Clicked the rendered buttons rather than building URLs by hand: `node .wrangler/phase3a/cta-click.mjs http://127.0.0.1:8792`. | See 21.3. |

### 21.2 Files changed in Phase 3A.1

- `src/content/hubFocus.ts`: UK, India and Canada corrections, and the four keyword sentences.
- `src/content/hubFocus.test.ts`: 2 new tests.
- `src/lib/priceText.ts`: `pricedRows()`.
- `src/lib/priceText.test.ts`: 1 new test.
- `src/data/IntentLandingPagesData.ts`: `fillPrices()` filters cost rows before filling.
- `docs/research/phase-3/claude/scripts/phase3a-filter.mjs` (new).
- Documents: `docs/STUDIO-PHASE-3A-ADOPTION.md`, this file, `TASKS.md` and `PROGRESS.md`.
- Evidence (ignored, not shipped), all in `.wrangler/phase3a/`: `cta-click.mjs` and `.json`, `keyword-matrix.mjs` and `.json`, `serve.ps1`, `meta-compare.mjs` (now takes `BEFORE_PORT`) and `shots.mjs` (now takes `SHOTS_DIR`).

### 21.3 Contact and conversion, from the rendered buttons

**Method:**
- Every case ran in one agent-browser session on the candidate.
- **Mocks:**
  - `/api/contact` is aborted at the network layer.
  - Turnstile is stubbed.
  - `fetch` and `gtag` are replaced in the page before submitting.
  - Nothing left the machine, and no enquiry was sent.
- **Steps for each button:**
  1. Fresh session storage, then land on the hub.
  2. Find the link by its visible label, then click it.
  3. Wait for `/contact` and read the preselection and budget options.
  4. Choose a budget and submit the mocked form.
- **Widths:** each button at 390px and 1440px, so 8 runs, all passing.

| Rendered button | Resulting URL | Preselected | Budget options | Mocked payload | Analytics event |
|---|---|---|---|---|---|
| /ae "Request a local SEO quote in AED" | `/contact?source=/ae&service=seo` | SEO | Under AED 3,500 / AED 3,500–11,000 / AED 11,000–27,500 / AED 27,500+ | sourcePage `/ae`, services `["SEO"]`, budget "Under AED 3,500", attribution.market `ae`, landing_page `/ae` | `contact_form_submit`, category `lead`, source_page `/ae`, market `ae`, mock lead_id, no email |
| /ae "Get a website quote, AED 1,649" | `/contact?source=/ae&service=website` | Business website | Same AED brackets | services `["Business website"]`, otherwise the same | Same |
| /uk "Only need one page? £159" | `/contact?source=/uk&service=landing-page-basic` | Landing page | Under £800 / £800–£2,500 / £2,500–£6,000 / £6,000+ | sourcePage `/uk`, services `["Landing page"]`, budget "Under £800", market `uk` | Same, market `uk` |
| /uk "Get my five-page quote" | `/contact?source=/uk&service=website` | Business website | Same £ brackets | services `["Business website"]` | Same |

No ₹ bracket appeared on either hub. The full payloads and events are in `.wrangler/phase3a/cta-click.json`.

**Test-harness note.** Right after a button was scrolled into view, an agent-browser click sometimes did not navigate, intermittently, about half the time in a short trial. After a 1.5 s pause, the clicks passed 3 of 3 in a trial and 8 of 8 in the final run. A JavaScript `a.click()` on the same element also navigated. The likely cause is the existing scroll-in reveal motion moving the button. I did not observe that directly or investigate it as a user-facing issue.

### 21.4 Screenshots

There are 44 new screenshots in `.wrangler/phase3a/shots-3a1/`, all from the candidate on 8792:
- 7 URLs at 390px and 1440px, with motion and with reduced motion
- the CTA area of each hub at 390px
- the India cost table

Horizontal overflow is 0 everywhere. I looked at these changed sections myself:
- /uk at 390px with motion and at 1440px with reduced motion
- /ca at 1440px
- /in at 390px with reduced motion

The text fits, and the two UK buttons sit side by side at 1440px. The UK "Renewals and extras" point is now the longest in its card. It is still five lines at 1440px.

### 21.5 Tests and timings (final candidate, run once)

| Stage | Result | Time |
|---|---|---|
| Focused tests during development (`hubFocus.test.ts`, `priceText.test.ts`) | 9/9 | under 1 s |
| `npm run lint` | pass | 49.8 s (run while the build was compiling) |
| `node scripts/check-contact.mjs` | pass | 2.0 s |
| `npm test` | 92/92 (89 before, plus 3 new) | 2.4 s |
| `npm run typecheck` | pass | 7.5 s |
| `npm run check:size` | pass, 283 files | 1.5 s |
| `npm audit` | 0 vulnerabilities | 4.3 s |
| Isolated build (`release-check-14`, `--config worker.json`) | exit 0, 139/139 static pages, `next-env.mjs` empty, D1 `local` | 156 s |
| Worker ready (fresh HTTP 200 poll, not a log line) | 8792 candidate, 8793 previous release | 40 s, 49 s |
| `check-seo-routes.mjs` | 126 pages, 176 contact anchors on 93 pages, 10 slugs | 15.7 s |
| `check-ui-contracts.mjs` | pass | 1.9 s |
| `check-studio-keywords.mjs` | 90 / 11 / exact 5 / service and source 90 | 1.3 s |
| `route-check.mjs` | 7/7 | 0.9 s |
| `meta-compare.mjs` (8793 against 8792) | 7/7 identical | 0.9 s |
| `keyword-matrix.mjs` | 7 → 13 exact of 20 | about 2 s |
| `keyword-matrix.mjs` with `SECONDARY=1` (Phase 3A secondaries) | 1 substring match in both builds. Codex verified 0 of 10 whole phrases in both builds. See the [adoption report](STUDIO-PHASE-3A-ADOPTION.md). | about 2 s plus 75 s startup |
| `cta-click.mjs` | 8/8 | 94 s |
| `shots.mjs` | 44 shots, overflow 0 | 423 s |
| `check-browser.mjs` | pass (full regression suite) | 1,039.3 s |

Full log: `.wrangler/phase3a1-gate.log`. Build log: `.wrangler/phase3a1-build.log`.

### 21.6 Remaining risks

- **US and Canada wording changed again,** for the keyword and Canada corrections. The experiments' heading, example, CTA and service are unchanged, but measurement should start from the release that ships this text.
- **India prices** in the tests are local fixtures: ₹5,999, ₹19,999, ₹9,999 and ₹14,999 for Meta ads. Production reads the production D1.
- **Unverified phrases.** Phrases with no market record in the saved exports were not used to claim volume. Exact matches are a wording fact, not a ranking or traffic forecast.
- **Click-test timing.** The click test depends on a 1.5 s settle for the reveal animation. If motion timing changes, update the wait.

### 21.7 Release readiness

Ready for Codex re-review. The gate passed once on the corrected candidate (see 21.5).

Servers:
- 8792 (candidate) and 8793 (previous release, before snapshot) were started by me and are stopped.
- 8788 and 8791 were not running when this sprint began.

Shipping still needs Codex review and the owner's word for the commit, push and deploy. Never deploy release-check-13 or release-check-14.

External actions: none. No commit, push, PR, deployment, production D1 access, external profile change, indexing request or paid research. No enquiry was submitted.
