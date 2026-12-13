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

## Studio

- [ ] With owner approval, correct the GoodFirms phone (ends 2577) to
  +91 70327 84208 and lead the listing with the four packages.
- [ ] Check the live D1 SEO `includes` against the scope written in the local
  SEO cost guide and /seo-services.
- [ ] Move the rupee prices still typed in src/content/plainOffer.ts
  (defaultFaqs, indiaHero) and pageSeo.india to D1 price tokens (RULES 2).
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
