# ReddyStack Studio launch review

15 December 2026 · Codex · Working tree based on 0490b61. **Technical review passed.** Both original findings below are closed. Founder approval is still required for commit, push to main and production deployment.

## Review of the corrected candidate

I compared 295 source files, 41 public files, both package files and both Next and OpenNext configs against the isolated build copy. All matched byte for byte. The generated environment exports were empty. I reviewed the code, regression assertions, final log and a sample of the 66 screenshots, reusing the completed run in [section 39 of the review packet](CLAUDE-FINAL-LAUNCH-REVIEW.md).

- The contact form prioritises the current pick and a fresh country source over stored intent. The homepage sends the same market to the API and analytics. The browser run covers both reported journeys. The generic mobile quote link carries the page path without a package. Specific package links retain their selection.
- Interactive hub cards fade without changing geometry. The log records zero displacement across the sampled links on /us, /ae and /uk and successful early navigation.
- Monthly timelines now carry an estimate disclaimer. Recheck wrapping on narrow screens if admin values get longer.
- All 97 unit tests passed. The log confirms 126 sitemap pages, 39 of 48 selected phrases and successful browser, UI and screenshot checks. These are local results. Verify the production build, live pages, analytics and lead delivery separately. Never ship the isolated copy.

## Original review before corrections

## Evidence already verified

- The 295 files under src and four build inputs matched the isolated release-check-15 copy byte for byte. Its generated environment exports were empty. No unresolved price or delivery tokens appeared in the saved static HTML.
- The final gate log recorded 95 passing unit tests, 126 SEO URLs, 176 service anchors, 90 legacy package/source matches, passing UI and browser checks, and 66 screenshot cases. Codex sampled the mobile screenshots. The browser test waits for movement to settle before clicking, so it does not cover an early click.
- Recounting only titles, descriptions and page text in the saved extracts, excluding link URLs and normalising punctuation, confirmed 2/48 before and 39/48 after. These are selected wording matches. The 358 semantic variants are research classifications, not independently verified on-page matches.
- A read-only query of the active production INR service records returned landing page ₹5,999 (5–7 days), website ₹19,999 (2–3 weeks), SEO ₹9,999 monthly and Meta ads management ₹14,999 monthly. Zero rows written. Do not edit D1. The SEO delivery field contains “First movement in 4-8 weeks”. Avoid representing a search result as a delivery commitment.
- Codex tested the isolated build on loopback port 8797 with contact requests blocked and Turnstile and submission responses mocked. The temporary browser and preview were stopped. No customer enquiry was sent.

## Consolidated implementation brief for Claude

Preserve the combined candidate. Resolve both findings together, using the current project instructions and testing guide. Avoid unrelated edits, keyword expansion, new routes, infrastructure changes and live writes. Do not commit, push or deploy.

### P1. Keep the intended market consistent across forms and navigation

Evidence on a 390 × 844 viewport

1. Start on /us. Open /contact?source=/us&service=meta-ads and select UK. Both the selector and rs-market say uk. Return to / and send the homepage enquiry with a mocked response. The payload omits the intended market and the lead event reports us. The API derives us from the first landing page. Expected market uk, landing page /us.
2. Start on /us and open /contact. Switch to UK. The mobile quote bar still links to /contact?source=/us. Open /contact?source=/ae&service=website directly in the same tab. It shows UK budgets starting at £800 despite the new UAE offer. Expected AED on fresh entry to that specific offer.

Inspect src/components/contact/ContactForm.tsx, src/components/views/HomeEnquiryForm.tsx, src/components/site/PhoneActionBar.tsx, src/components/site/AttributionCapture.tsx and src/lib/attribution.ts. Keep one consistent precedence rule. An explicit selection on the current form wins. On a new journey use the current country offer or a validated country source, then the last intended market for neutral pages, then the first landing market. Keep the first landing page, UTMs and channel unchanged. Do not silently assign India for unknown visits. The global home form must send the resolved market in the payload and use the same value for analytics. Avoid a stale or redundant mobile quote link on /contact. Preserve the actual referring page and service.

Test both sequences with mocked requests. Also cover back/forward, a fresh direct visit, switching to India, blocked storage, and the existing global → US → Meta ads → contact flow. Fill the message BEFORE switching markets when asserting that it survives. Check budget reset, selected services, visible currency, submitted market and lead event together.

### P1. Keep quote targets stationary during entry

On /us with normal motion at 390 × 844, centring the Meta ads detail link moved its top from 396 px to 257 px and back to 396 px over roughly 1.4 seconds. In an early automated click, pointerdown hit the quote anchor, pointerup hit a paragraph and click landed on the container. Navigation did not occur. This demonstrates a timing risk, not a measured failure rate for human taps.

Inspect src/styles/studio.css around the scroll-card animation and focus-within rule, src/components/site/RevealObserver.tsx and src/components/country/HubLocal.tsx. The card scales from 0.6 to 1 over 1.5 seconds. Keep the interactive area stationary, for example by excluding these offer cards from geometric entrance transforms. Preserve keyboard focus, reduced motion, no-JS visibility, and the existing opening animation. Do not solve the product issue by extending the test wait.

Verify the actual detail and quote links during entry at mobile and desktop widths. Prove the targets stay in place across the first animation frames, and check a real early pointer click with the correct navigation. Check UAE and UK secondary actions and reduced motion too. Retain a regression test.

## Handoff

Run focused tests first. Batch fixes, then run one complete gate on the finished isolated candidate. Update the existing review packet with the two reproductions, before/after evidence, timings and remaining risks. Keep .codex-attachments, local captures and secrets out of the release. Return one candidate for Codex review. Founder approval is still required for commit, push and deployment.
