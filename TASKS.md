# ReddyStack — open work

## Release follow-up

- [x] Preserve the deployed Studio and Builders release in Git. GitHub main reached 64045da.
- [x] Review the local analytics and calculator linkage fixes. Do not backfill
  historical quotes without separate approval and a recovery point.
- [x] Studio P0 released to GitHub main at 07f9105 and Cloudflare b9aa79fd.
- [x] Owner approved the P1 commit, push to main and live deployment.
  Never ship the isolated preview bundle. Follow AGENTS.md for the clean build.
- [x] Verify one approved live contact and one quote on the previous release.
  Both appeared in D1. The owner email and receipt reached Gmail.
- [ ] After release, check the next genuine submission against the matching
  admin reference and the next saved quote against both links. No additional
  production test submissions are authorised.
- [ ] Check social platform previews. Extend mobile PageSpeed checks to the
  full enquiry journey before making any site-wide speed claim.

## Studio launch (20 Dec 2026)

- [x] Consolidated launch candidate implemented and tested locally (Phase 3A,
  3A.1 and 3B together). See docs/CLAUDE-FINAL-LAUNCH-REVIEW.md.
- [x] Codex final review: two P1 findings (international market attribution,
  CTAs moving during scroll entry) and the SEO timeline label corrected and
  retested (15 Dec). See §39 of docs/CLAUDE-FINAL-LAUNCH-REVIEW.md.
- [x] Released on the owner's word (15 Dec): cd1c619 on main, Worker version
  2bcc9f22, verified live. A labelled live contact test still needs approval.
- [x] Production D1 `services.delivery_time` confirmed by Codex (15 Dec).
- [ ] Owner: confirm which founder sameAs profiles are real (X, Telegram,
  LinkedIn, GitHub); only Instagram is confirmed in the research. Re-adding
  one means editing the "schema claims something unverified" regex in
  scripts/check-seo-routes.mjs.
- [ ] Owner: approve or reject the external listing corrections and the
  launch marketing drafts (docs/STUDIO-CONTENT-AND-AUTHORITY-PLAN.md,
  docs/STUDIO-LAUNCH-MARKETING-PLAN.md).
- [ ] Day 7, 28, 60 and 90 reviews per docs/STUDIO-LAUNCH-MEASUREMENT.md.

## Studio Phase 4 (organic growth, 15 Dec 2026)

- [x] Reviewed the six markets, pricing comparison, lead tracking and search changes.
- [x] Refreshed Search Console and GA4 on 15 Dec. See docs/STUDIO-PHASE-4-GROWTH-BASELINE.md.
  WhatsApp taps are ordinary events and the three requested dimensions exist.
- [ ] Production deployment requires separate approval. After release check live prices,
  lead tracking and all changed routes. Follow up on /seo-services (unknown) and
  /website-redesign-services (discovered). Both passed the public technical checks.
- [ ] Refresh Semrush when NoxTools access is restored. No alternate provider.
- [ ] Optional GA4 change pending approval for the cta_target dimension.
- [ ] Owner: approve or reject the two drafts in docs/content-drafts/phase-4/.
- [ ] Live PSI median of 3 with phase breakdown before any LCP change
  (docs/research/phase-4/performance/README.md).
- [ ] 28 days after deployment, re-read Search Console for the pages whose
  metadata changed (section 11 of the Phase 4 packet).

## Studio

- [ ] With owner approval, correct the GoodFirms phone (ends 2577) to
  +91 70327 84208 and lead the listing with the four packages.
- [ ] Check the live D1 SEO `includes` against the scope written in the local
  SEO cost guide and /seo-services.
- [x] Move the rupee prices still typed in src/content/plainOffer.ts
  (defaultFaqs) and the India description to D1 price tokens (launch candidate, 14 Dec).
- [x] Use neutral wording for the short label example in the UGC disclosure guide.
- [ ] Owner to confirm the public name order: the site and schema say
  "Rahul Reddy Adelli"; team docs say "Adelli Rahul Reddy".
- [ ] Triage the existing enquiry queue. Separate tests and spam from real
  contacts, then record status and next follow-up in admin with owner approval.
- [x] Reconcile the historical GA4 event names. Only generate_lead counted
  as a key event for the matching contact submissions. WhatsApp taps also
  counted as key events. Keep intent separate from confirmed saves.
- [ ] Confirm the GA4 rule generating generate_lead and review click settings
  with the owner before making any external configuration changes.
- [x] Refresh the India website cost guide on dev. Preserve the canonical URL,
  use D1 prices, link from Pricing and carry package selection to the form.
- [ ] After publication record the first recrawl and compare 28 full days of
  clicks and qualified enquiries with the pre-release period. Separate organic
  visits from external campaigns. Exclude tests, duplicates and contact taps.
- [x] Phase 3A six-hub buyer copy and India first-year costs, local only
  (docs/CLAUDE-PHASE-3A-REVIEW.md). Awaiting Codex review and owner approval to ship.
- [x] Phase 3A.1 corrections: UK and India monthly-fee wording, Canada reporting
  claim, India cost-table fallback, four commercial phrases, reproducible 455
  filter, rendered CTA click test (review section 21). Awaiting Codex re-review.
- [ ] After Phase 3A is live, compare 28 full days before and after recrawl per
  market: non-brand organic clicks, genuine enquiries, qualified leads, written
  quotes and first paid invoices. Record low-volume markets as inconclusive.
- [ ] Verify authenticated admin saves and cache refresh under controlled conditions.
- [ ] Review real FAQ answers in Admin. The site currently has fallback copy.
- [ ] Review remaining project imagery in Admin and keep client work separate
  from demos. Use only real project captures.
- [ ] Review the older custom service guides against the four standard packages.
  Before consolidating any URLs, check their traffic, search queries and links.
- [ ] Recheck admin responsiveness separately from public page performance.

## Builders

- [ ] After the tracking update, verify a single page view for each tab
  change and confirm lesson completion and tool saves in GA4.
- [ ] Rahul to approve the seven Build Notes and any project-specific claims.
- [ ] Keep guest posting available. Before offering live Google sign-in, confirm
  the www callback, audience, consent screen and both Worker secrets with owner
  approval. Test sign-in, sign-out and guest fallback in the intended environment.
- [ ] With approval, verify wall moderation and reporting using test posts.

## Future features

- [ ] Assess demand and D1 schema for client reports, rank tracking,
  visitor analytics, payments and invoices before starting implementation.
- [ ] Decide whether the maintained guide library needs a publishing interface.

See PROGRESS.md for completed work and verification history.
