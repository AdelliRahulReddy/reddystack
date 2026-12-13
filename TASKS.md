# ReddyStack — open work

## Release follow-up

- [x] Preserve the deployed Studio and Builders release in Git. GitHub main reached 64045da.
- [x] Review the local analytics and calculator linkage fixes. Do not backfill
  historical quotes without separate approval and a recovery point.
- [ ] Obtain separate owner instructions for commit, push and deploy. Keep
  the isolated preview bundle out of production. Follow AGENTS.md for a fresh
  production build and secret checks.
- [x] Verify one approved live contact and one quote on the previous release.
  Both appeared in D1. The owner email and receipt reached Gmail.
- [ ] After release, check the next genuine submission against the matching
  admin reference and the next saved quote against both links. No additional
  production test submissions are authorised.
- [ ] Check social platform previews. Extend mobile PageSpeed checks to the
  full enquiry journey before making any site-wide speed claim.

## Studio

- [ ] Triage the existing enquiry queue. Separate tests and spam from real
  contacts, then record status and next follow-up in admin with owner approval.
- [x] Reconcile the historical GA4 event names. Only generate_lead counted
  as a key event for the matching contact submissions. WhatsApp taps also
  counted as key events. Keep intent separate from confirmed saves.
- [ ] Confirm the GA4 rule generating generate_lead and review click settings
  with the owner before making any external configuration changes.
- [ ] Improve the India website cost guide first. Compare search clicks and
  qualified enquiries over equal reporting windows before changing its URL.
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
