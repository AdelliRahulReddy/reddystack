# Studio consolidated sprint: review packet for Codex

**14 December 2026 · Claude · local only, nothing released.**
- Specification: [CLAUDE-STUDIO-CONSOLIDATED-IMPLEMENTATION.md](CLAUDE-STUDIO-CONSOLIDATED-IMPLEMENTATION.md).
- Keyword map: [STUDIO-KEYWORD-ADOPTION.md](STUDIO-KEYWORD-ADOPTION.md).
- Earlier packet: [CLAUDE-PHASE-1A-REVIEW-PACKET.md](CLAUDE-PHASE-1A-REVIEW-PACKET.md).

## 1. Executive summary

- **Mobile FAQ jump:** the first tap no longer lands 255–272px above the FAQ. It lands at 188px on every hub, at both phone sizes and in both motion settings, from the menu and from the hero's FAQ button.
- **Builders lesson check:** runs at 360px again, as well as 390px.
- **Contact links:** keep the buyer's intent. That includes the India calculator, which used to drop the chosen package. All 30 hub paths are verified with a mocked send. The two old package slugs select the right package. The six custom requests stay distinct, can be removed, carry no price, and reach the stored enquiry and owner email with trusted server labels.
- **Keyword research:**
  - It is reconciled: 2,987 rows and 1,847 phrases.
  - All 169 A/B records are either mapped (90) or held with a reason (79).
- **Country hubs:** each of the six now answers one researched buyer question, using its own prices.
- **Service pages and India guides:** these were also aligned, and all prices on them now come from D1.
- **Gate:** the full AGENTS.md gate passes against a fresh isolated Worker.
- **Release:** nothing was committed, pushed or deployed, and no external service was touched.

**Recommendation: ready for Codex review.** Release readiness depends on that review and on the owner checks in sections 14 and 16. Rankings, indexing and business growth are not verified, and cannot be verified locally.

## 2. Baseline revision

- **Repository state:** branch `dev`, HEAD `fdb2789`, with the Phase 1A working tree on top. Status is in `.wrangler/consolidated/baseline.txt`.
- **Baseline gate:** `.wrangler/phase1a-gate-final.log` and `.wrangler/phase1a-browser-final.log`.
- **Before evidence:** the metadata dump `.wrangler/consolidated/meta-before.json` and 28 full-page screenshots in `.wrangler/consolidated/shots-before/`. Both were taken from the Worker built at that state.
- **Isolated Worker:** `.wrangler/release-check-13`, using `remote:false` for D1 in both `worker.json` and `wrangler.json`. Before every build I confirmed:
  - `src` was synced (`diff -rq` clean);
  - `next-env.mjs` exports were empty;
  - the preview log showed `env.DB … local`.
- **Local data:** the local D1 prices (5,999 / 19,999 / 9,999 / 14,999 INR) match the PRD. Served on 127.0.0.1:8788. Never deploy this Worker.

## 3. Files changed, by workstream

| Workstream | Files |
|---|---|
| Mobile navigation | `src/components/site/SiteHeader.tsx`, `src/lib/revealAbove.ts` (new), `scripts/check-browser.mjs` (FAQ and Builders) |
| Contact intent | `src/lib/customIntents.ts` and its test (new), `src/components/home/BillBuilder.tsx`, `src/app/(site)/contact/page.tsx`, `src/components/contact/ContactForm.tsx`, `src/app/api/contact/route.ts`, `scripts/check-contact.mjs`, `scripts/check-seo-routes.mjs`, `scripts/check-browser.mjs` (contact journey) |
| Country hubs | `src/content/hubFocus.ts` and its test (new), `src/components/country/HubLocal.tsx` (new; it takes over the hub local notes from HomeView), `src/components/views/HomeView.tsx` (398 → 386 lines), `src/content/countryHubs.ts` (two FAQs) |
| Service pages, guides and schema | `src/data/seo-pages.json`, `SeoPagesData.ts` and `seoPages.test.ts` (new), `src/components/seo/*`, `ArticleView.tsx`, `src/data/IntentLandingPagesData.ts`, `src/data/intentLandingPages/*`, `src/data/serviceDetailData/*`, `ServiceDetailData.ts`, `src/components/intent-pages/CurrencyLinks.tsx` (new), `ServiceDetailView.tsx`, `ServicesIndexView.tsx`, `PricingView.tsx`, `AboutView.tsx`, `src/lib/pricedIntentPage.ts`, `src/data/siteConfig.ts`, `siteMetadata.ts`, and the route files for /pricing, /service/[slug], /website-development, /landing-page-development-for-lead-generation, /website-redesign-services and /works |
| Docs | `docs/STUDIO-KEYWORD-ADOPTION.md` (new), this packet, `PROGRESS.md`, `ARCHITECTURE.md` (price tokens, hub answers, custom requests), `TASKS.md` (owner items) |

Agent working reports with line-level detail:
- `.wrangler/faq/report.md`
- `.wrangler/contact-agent-report.md`
- `.wrangler/service-agent-report.md`
- `.wrangler/kw/` (the ledger parser and its output)

## 4. Defects found and corrected

1. **The first mobile FAQ tap landed far above the heading.**
   - Cause: on screens up to 639px, `#who` uses `content-visibility:auto` with an estimated height of 1728px. Its real height is about 1301px at 390 and 1317px at 360, the same on every hub. The jump was computed against the estimate, then the content below moved up about 427px once `#who` rendered.
   - Fix: just before its single `scrollIntoView`, the menu close handler makes any deferred section that precedes the target render (`content-visibility: visible`).
   - The fix uses no timers, offsets, repeated scrolls or global CSS, and does not depend on the estimate, so copy edits can't break it.
   - Tradeoff: after a menu jump, `#who` stays laid out for the rest of that page view. That is one layout pass of HTML the server already sent. Deferral on first load and for `#contact` is unchanged.
2. **Eight contact slugs selected nothing, and unknown input was echoed into the page payload.**
   - The contact page now resolves the slug on the server: an exact choice first, then an alias whose target is active, then the allowlist. Anything else selects nothing.
   - The API validates `customIntents` against the allowlist. The stored and emailed label comes from the server.
   - Link sources now default to the canonical slugs `website` and `seo`. The old slugs keep working without redirects.
3. **The local SEO cost guide said there was no fixed ReddyStack package,** although SEO has a public monthly price. Corrected.
4. **`/service/meta-ads` said "custom quote" without a fee.** It now states the monthly fee and that ad spend goes directly to Meta.
5. **Builders lesson coverage had been pinned to 390px.** It runs at 360 and 390 again. At each size the check centres the control, confirms nothing covers it, clicks it for real and checks the progress survives a reload.
6. **The hero's FAQ button had the same short landing as the menu.**
   - On a fresh /uk load at 390, it landed 268px above the heading with motion on, and 37px with reduced motion.
   - Fix: the menu's reveal step moved into `src/lib/revealAbove.ts`. SiteHeader now runs it for every same-page `#link` click, through one capture-phase listener, as well as for the menu.
   - New regression: the hero FAQ link on /uk and /us, at 390, in both motion settings.
7. **The India calculator lost the chosen package.**
   - India's calculator items have no per-item link label. BillBuilder only added `&service=` when an item had one, so choosing one package and tapping send opened the form with nothing selected. The package only appeared in the message text.
   - Fix: a single chosen package always adds `&service=`.
   - New regression in check-browser. The fix also shows in the six-hub matrix (section 11).
8. **Checker precision.**
   - The FAQ regression expected Back to return to an empty hash even after Services → FAQ. That flow makes two in-page entries, so Back correctly returns to `#services`. The check now asserts that exact hash.
   - The unknown-slug echo check counted Next's own router URL fields. It now ignores exactly those two fields; any other copy still fails.

## 5. Keyword adoption totals

Detail is in [STUDIO-KEYWORD-ADOPTION.md](STUDIO-KEYWORD-ADOPTION.md).

| | Count |
|---|---:|
| Ledger rows (country + phrase) | 2,987 |
| Distinct phrases | 1,847 |
| A / B records | 102 / 67 |
| Mapped to a cluster | 90 (A 46, B 44) |
| Held with a reason | 79: 74 city (no genuine local relevance; Hyderabad terms are mapped), 3 sector, 2 scope |
| Clusters | 26, across 13 owning URLs (20 counting supporting URLs) |
| Clusters implemented on pages | 18; 8 deliberately held as unchanged, each with its reason recorded in the map |

Per market, mapped / held: India 21 / 25, US 12 / 19, UK 19 / 20, UAE 12 / 0, Canada 14 / 13, Singapore 12 / 2.

## 6. Country by country

Each hub gets one new section, a short answer next to a labelled example table, rendered by `HubLocal` from `hubFocus.ts`. Hub prices come from `hubPrices`. India prices come from D1.

| Hub | Buyer question answered | Example table | Call to action (preselects) |
|---|---|---|---|
| /us | What $249 a month pays for, and what you pay Meta | Fee $249, example ad budget $750 (hypothetical, paid to Meta), total $999 before any taxes. Total computed from `hubPrices`. | Get a Facebook ads quote (meta-ads) |
| /ca | Your first month of SEO at C$279 a month | Four steps: profile and service area, one priority page, agreeing how enquiries are counted, first report. Sample report layout with no data. | Request my Canadian SEO plan (seo) |
| /uk | What £359 buys a UK trade business | Illustrative five pages for an electrician. Inputs, handover in your name, where a custom quote starts, optional £159 SEO or £159 landing page. | Get my five-page quote (website) |
| /sg | What S$269 a month adds to free Google tools | Eligibility first, access with your ownership kept, monthly work, report. Example for one tuition outlet. A second outlet is quoted separately. | Request my SME SEO plan (seo) |
| /ae | Local SEO in Dubai and websites in Abu Dhabi, delivered remotely | No UAE office. AED 729 SEO and AED 1,649 website. What we need, ownership, written scope. Example for a Dubai home-services company. | Request an AED quote (seo) |
| /in | What ₹9,999 a month covers (from D1) | Monthly SEO compared with the one-off website and landing page. Domain, hosting and ad spend are paid directly by the client. | Request an SEO quote (seo) |

- **New FAQs:** /us "Does the $249 Meta ads fee include my ad spend?" and /uk "Do I pay anything monthly once the website is live?". Both are answered from existing facts.
- **Titles and descriptions:** unchanged on all six hubs, on purpose. The research says to hold the title still while running an offer test (Suggested titles and Measurement).
- **Market spelling:** UK copy uses UK spelling.
- **No unverified claims:** no local office, results, support hours or billing-currency claims were added.

## 7. Service page improvements

- Before and after values for every route: `.wrangler/consolidated/meta-diff.txt` and `.wrangler/service-agent-report.md`.
- `/website-development`, `/landing-page-development-for-lead-generation` and `/website-redesign-services` now load prices from D1.
- Guides fill `{price:slug}` tokens from D1. Metadata stays free of tokens, and `seoPages.test.ts` enforces that.
- Pages with substantive changes have `updatedAt` 2026-12-14. That is 12 pages; nothing else was refreshed.
- The sitemap still has 126 URLs.

## 8. Metadata, before → after

Source: `.wrangler/consolidated/meta-diff.txt`. Selected rows:

| Route | Before | After |
|---|---|---|
| /website-development title | Website Development Services | Business Website Development, Up to 5 Pages |
| /website-and-seo-services-hyderabad title and H1 | SEO and Website Design Services in Hyderabad | Local SEO and Web Design Services in Hyderabad |
| Landing page cost guide title and H1 | …: Compare the Scope | …: What the Price Covers |
| Local SEO cost guide title and H1 | …: Compare Deliverables | …: What a Monthly Fee Buys |
| /about title | About Rahul Reddy, Founder of ReddyStack | About ReddyStack and Founder Rahul Reddy Adelli |
| /service/meta-ads description | (no price) | Setup, ad images, weekly optimisation, report, ₹14,999 a month (from D1); ad spend paid to Meta |

Unchanged:
- **Descriptions:** also changed on /pricing, /landing-page-development-for-lead-generation, /service/seo-local-seo, /website-redesign-services and /contact.
- **Canonicals:** unchanged on all 25 checked routes.
- **Word counts:** hubs grew by about 120–215 words each, so no hub has become a long article.

## 9. Internal linking

- **Each hub section links to the page that owns its topic,** each with a different anchor:
  - /us → /service/meta-ads;
  - /ca, /sg and /ae → /service/seo-local-seo;
  - /uk → /industries/contractors;
  - /in → the local SEO cost guide.
- **Guides link to their owning service:**
  - the local SEO cost guide → /service/seo-local-seo and /seo-services;
  - the landing page cost guide → the landing page service.
- /seo-services links to local SEO, the cost guide and Hyderabad. Hyderabad, /pricing, /service, /works and /about gained contextual links (the full list is in the service report).
- **Reachability:** all 126 of 126 sitemap pages are reachable from /, at most 2 clicks deep. Contact service links: 171 anchors on 93 distinct pages, with 10 distinct slugs (6 custom and 4 packages). The baseline was 165 anchors on 92 pages with 12 slugs; the two old slugs are gone from first-party links.

## 10. AI search and citation readiness

- **Visible answers:** each hub and service page now states, in plain text, what is sold, its price and billing interval, what's included and excluded, who delivers it and where from (Hyderabad, remote).
- **Schema:**
  - The founder has one stable `@id` (`/about/rahul-reddy-adelli#person`), used by the organization, About page, profile and article authors.
  - The organization gains `telephone` +917032784208 and an address of Hyderabad, IN only, with no street.
  - Service pages list D1 prices as offers.
- **Phone:** the only phone number in `src` is +91 70327 84208.
- **Banned word:** a whole-word scan of `src` outside /admin found one use. It is already at HEAD, in the UGC disclosure guide (`seo-pages.json`, /blog/ugc-videos/ugc-style-video-disclosure), where it quotes a disclosure label. I left it for the owner (section 16) rather than rewrite editorial copy. The sprint added none. The scan of the rendered HTML for all 126 sitemap pages is in section 13.
- **Not done:** no crawler files, review markup or ranking claims were added.

## 11. Contact conversion verification

**Outcome for each `?service=` value:**

| `?service=` | Outcome |
|---|---|
| landing-page-basic, website, seo, meta-ads | That package is pressed (exact active choice) |
| seo-websites / seo-local-seo | Business website / SEO pressed (alias, only when the target package is active) |
| google-ads, ad-creatives, ugc-videos, applications, mvp-builds, business-automation | Its own removable chip: "Google Ads management", "Ad creatives", "UGC-style video ads", "Web and mobile applications", "MVP build", "Business automation", with a note that it has no fixed price. Never Meta ads, never "Not sure yet". |
| unknown, `constructor`, `__proto__`, uppercase | Nothing selected, nothing echoed |

**Evidence that this works end to end:**

- **Real handler, in-memory SQLite and a fake mailer** (`check-contact.mjs`; no network, no email):
  - Each custom label reaches the saved `service_interest` and the "Services:" line of the owner email. The buyer's own message stays separate and required. Market `ae` is stored.
  - A removed request saves "Not selected" and is absent from the email.
  - These are all rejected with 400, with no row and no email: a forged slug, a label sent as a slug, a label in `services`, a non-array, and 7 items.
- **Built pages** (`check-seo-routes.mjs`, against the built Worker): the exact selection is checked inside the service fieldset, so a pressed budget cannot satisfy it. The new check failed on the old build for all 8 slugs (`.wrangler/contact-seo-before.log`) and passes now.
- **Mobile browser** (`check-browser.mjs`):
  - After hydration, seo-websites and seo-local-seo preselect the right package.
  - google-ads stays Google Ads. The mocked submit payload is `services: []`, `customIntents: ['google-ads']`, the buyer's message and `sourcePage /service/google-ads`.
  - The chip can be removed.
  - The existing checks still pass: failed-send recovery, leads counted separately from taps, no personal data in analytics, and the clean `/contact` canonical.
- **Six hubs × four packages, plus each hub's new section link: 30 of 30 pass.**
  - Script: `.wrangler/consolidated/hub-matrix.mjs`; results in `hub-matrix.jsonl`.
  - Setup: phone width (390), reduced motion so the layout is settled, the contact API blocked at the network, and `fetch` mocked. Nothing was sent.
  - Each path starts from a fresh hub load. The run chooses exactly one package in the calculator and does a real click on send. It then fills the form with synthetic data and submits to the mock.
  - At 390, a hub's per-package links are hidden, so the calculator is the route a phone buyer takes. `check-seo-routes` covers those links by slug on all 126 pages.

| Hub | Each of the four packages (calculator) | New section CTA | Budget currency | `services` sent | `sourcePage` |
|---|---|---|---|---|---|
| /in | that package pressed (after defect 7's fix) | SEO | ₹ | the chosen label | /in |
| /us | that package pressed | Meta ads management | $ | the chosen label | /us |
| /uk | that package pressed | Business website | £ | the chosen label | /uk |
| /ca | that package pressed | SEO | C$ | the chosen label | /ca |
| /ae | that package pressed | SEO | AED | the chosen label | /ae |
| /sg | that package pressed | SEO | S$ | the chosen label | /sg |

- `customIntents` was `[]` on every path.
- Market attribution: the server takes an explicit choice first, then the first landing page, then the form page. This order is covered by `attribution.test.ts`.
- Because the scripted session landed on /in first, the payload's `landing_page` was /in for every later hub. That is first-touch by design, and I left it unchanged. A buyer who visits two hubs is credited to the first.

## 12. Screenshots

All files are under `.wrangler/consolidated/` unless another path is given.

**Before** (build at `fdb2789`):
- `shots-before/`: 28 full-page shots, 14 routes at 390 and at 1440.
- `.wrangler/faq/before-uk-390-motion-n271.png`: the FAQ heading 271px above the viewport.
- Contact preselection before: `.wrangler/contact-seo-before.log`. All 8 slugs failed. That build no longer exists, so there are no images.

**After** (final candidate):
- `shots-after/`: the same 28 routes.
- `shots-after/focus-<hub>-390.png` and `-1440.png`: the new section on each hub.
- `shots-after/probe-us-1440.png`: the US fee example.

**Reviewed by eye:** `probe-us-1440` and `focus-ca-390`. Text wraps and nothing overflows. On all six hubs, a script confirmed no horizontal overflow at 390 or 1440.

**Not captured as images:**
- reduced-motion screenshots;
- the after-fix FAQ landing;
- the contact page after the fix.

The browser check measures all three; their pass lines are in `gate2.log`. Of those, only the reduced-motion landing positions are checked numerically, not visually.

## 13. Testing results

This is one full run of the AGENTS.md gate on the final candidate, per `docs/TESTING.md`.
- **Source:** HEAD `fdb2789` plus the working changes listed in section 3.
- **Preview:** isolated Worker `.wrangler/release-check-13` (`remote:false`, local D1 `reddystack-layout-preview`).
- **Isolation checks:** `src` synced (`diff -rq` clean); `next-env.mjs` exports empty; served on 127.0.0.1:8788.
- **Build log:** `.wrangler/consolidated/build4.log`.
- **Gate log:** `.wrangler/consolidated/gate2.log`.

| Command | Exit | Result |
|---|---|---|
| `npm run lint` | 0 | clean |
| `node scripts/check-contact.mjs` | 0 | validation, Turnstile, attribution, receipt quota, failure isolation, custom requests; no email |
| `npm test` | 0 | 72 tests: 72 pass, 0 fail, 0 skipped |
| `npx tsc --noEmit` | 0 | clean |
| `npm run check:size` | 0 | clean |
| `SEO_CHECK_APEX=https://reddystack.com node scripts/check-seo-routes.mjs` | 0 | 126 pages; 126/126 reachable, at most 2 clicks deep; contact preselection per slug; unknown input not echoed; apex redirect |
| `node scripts/check-ui-contracts.mjs` | 0 | clean |
| `node scripts/check-browser.mjs` | 0 | see the list below |
| `npm audit` | 0 | 0 vulnerabilities |
| `git diff --check` | 0 | clean |

What `check-browser.mjs` verified:
- no-JS content;
- the cost guide and the India calculator package link;
- contact journeys: aliases, custom requests and the mocked submit payload;
- 16 Pricing jumps, all landing at 188px;
- 19 fresh FAQ loads: first tap, then a same-hash repeat that adds no history entry, then Back. Pointer and keyboard, direct and via Services, 360 and 390, both motion settings, on /uk /us /ca /ae /sg;
- the hero FAQ link on /uk and /us in both motion settings;
- Builders lessons at 360 and 390;
- reduced motion.

Other checks on the same build:
- **Six-hub matrix:** 30 of 30 pass (section 11).
- **Banned-word scan:** the raw HTML of all 126 sitemap pages, including JSON-LD, matches only the pre-existing UGC disclosure guide (section 10).

Failures and retries, with what was rerun:
1. **First gate, on the build before the late fixes:**
   - check-seo-routes and check-browser failed on two checker expectations (section 4, item 8).
   - Both were corrected and rerun, then passed (`seo-routes.log`, `browser.log`).
2. **One rebuild** after the late fixes (defects 6 and 7). Then the full gate above.
3. **The first attempt at that rebuild failed** with "database is locked": the earlier preview was still holding the local D1 file. I stopped only the release-check-13 processes and rebuilt cleanly. The separate `seo-check-13` processes were left alone.
4. **The hub matrix script needed four corrections before it ran clean:**
   - wait for the deferred verification widget;
   - add the required business name;
   - ignore hidden duplicate links;
   - use a settled layout, because a click taken mid-reveal landed on the container.
   No site change came from these.

Not recorded: elapsed time by stage. The whole sequence took about 12 minutes, most of it the browser check.

## 14. Remaining risks

- **Production D1 copy:** if live D1 `services.includes` differs from the scope text copied from /seo-services into the SEO cost guide, the two will disagree. Check in Admin.
- **Older hardcoded prices (RULES 2):** rupee prices typed into `plainOffer.ts` (`defaultFaqs`, `indiaHero`) and `pageSeo.india` were there before this sprint and are unchanged.
- **No-JS jump:** without JavaScript, a native hash jump past `#who` can still land short.
- **Real devices:** iOS Safari timing was not tested; Chrome emulation only.
- **Untested on hardware:** content-visibility support and scroll behaviour on older phones.
- **Pre-existing banned word:** the UGC disclosure guide still contains the word "AI", quoted as a disclosure label (section 10).
- **Two founder name orders:** the site and schema say "Rahul Reddy Adelli"; the team docs say "Adelli Rahul Reddy". The owner should choose. The schema `@id` and the /about URL stay the same either way.
- **Hub titles were held,** so the snippet impact of the new answers depends on Google choosing them.
- **City holds:** the 74 held city terms are a deliberate choice not to create local pages. Demand there stays unserved.

## 15. Deferred opportunities

Each has a reason in the keyword map.
- **City pages and city copy:** no genuine local presence.
- **Billing currency (Canada objection) and Gulf support hours:** there is no source to state them from.
- **Hosting, renewal and revision limits, SEO minimum term, second location and second landing page prices:** no source data.
- **Hub title tests:** run after the offer test.
- **French and Arabic pages:** need language capacity first.
- **Google Business Profile listings per market:** a remote business is not eligible.

## 16. External actions that need the owner's approval

1. Correct the GoodFirms phone number, which ends in 2577, to +91 70327 84208. Lead the listing with the four packages, and check whether the displayed address suits a remote studio.
2. Review the live D1 SEO `includes` and the FAQ answers in Admin.
3. After release, check indexing and the selected canonical for /us and /ca in Search Console. Confirm the GA4 `generate_lead` rule.
4. Decide the public founder name order, and whether to reword the "AI" label quote in the UGC disclosure guide.
5. Approve release. That covers the commit, the push, and a clean production build per AGENTS.md. Never ship this isolated build.

## 17. Post-release measurement plan

Compare 28 complete days after the first recrawl with the 28 complete days before release, per market (IN, US, UK, CA, AE, SG) and per landing page.

| Measure | Source | Note |
|---|---|---|
| Non-brand commercial impressions, clicks, CTR, average position, by query cluster | Search Console, filtered by country and page | Cluster IDs from the keyword map. Do not add page rows into a country total. |
| Organic landing sessions | GA4 | Keep paid, direct and organic separate. |
| Valid enquiries (unique enquiry IDs) | D1 `enquiries`, by market and landing page | Exclude tests and duplicates. Taps are not leads. |
| Qualified enquiries | Admin pipeline status | Use the rules in the research's Filters section. |
| Written quotes, wins, collected fees by currency | Admin plus invoices | Record lost reasons. |
| AI citations, directory referrals, rankings | Monthly prompt log and referral source | Reported separately. Never credited with revenue. |

With few impressions, report counts and extend the window. None of this sprint's work is evidence of a ranking change or a sales lift until it has been measured.

## 18. Production readiness recommendation

**Ready for Codex review. Not released.**
- Locally: every gate passes on a fresh isolated build.
- Every code defect (1, 2, 5, 6 and 7) was reproduced before its fix and now has a regression check. Defects 3 and 4 were copy corrections and have no test.
- No price is hardcoded in the new copy.
- Before release, the owner needs to:
  - review the hub copy;
  - check the D1 SEO scope in Admin;
  - approve the commit, push and clean deploy.

Nothing was committed, pushed or deployed, and no external service, listing or production record was changed.
