# Studio production launch checklist (for Codex)

Prepared on 14 December 2026 by Claude for the consolidated Phase 3A, 3A.1 and 3B candidate. Claude has not deployed anything. Codex runs every step below, after an independent review and the founder's explicit approval of each external step.

## 1. Prerequisites

| # | Check | Owner |
|---|---|---|
| 1 | Codex has reviewed `docs/CLAUDE-FINAL-LAUNCH-REVIEW.md` and the diff of the working tree against `0490b61`. | Codex |
| 2 | The founder approves the release, in words, for this exact candidate. | Founder |
| 3 | Commit the candidate. One commit or a few logical ones; nothing is committed yet. | Codex, with founder approval |
| 4 | The working tree is clean after the commit (`git status --short` empty, apart from ignored `.wrangler/`). | Codex |
| 5 | No other agent is building or deploying. | Codex |

## 2. Environment safeguards

- Build and deploy with `.env.local` held outside the tree and `NEXT_PUBLIC_GA_MEASUREMENT_ID` set in the shell (AGENTS.md).
- After the production build, `.open-next/cloudflare/next-env.mjs` must be empty. Server keys stay in Worker secrets.
- The production build reads the production D1. Do not run any migration: this candidate needs no schema change.
- The isolated copy in `.wrangler/release-check-15` uses local D1 fixtures (`reddystack-layout-preview`, `remote: false` in both the default bindings and `env.build`). **Never deploy it.** It also holds fixture-only `delivery_time` values.

## 3. Production build checks (repo root)

Run once on the committed tree:

```powershell
npm run lint
node scripts/check-contact.mjs
npm test
npm run typecheck
npm run check:size
npm audit
git diff --check
```

Expected: everything passes. There should be 95 unit tests, against 92 at the Phase 3A.1 baseline (3 new: the intended market, budget reset and delivery timelines).

## 4. Data to confirm in production D1 (read only)

| Item | Why |
|---|---|
| `services.delivery_time` for `landing-page-basic` and `website` | Timelines now come from this field: in the homepage promise, the India FAQ, the website and landing page FAQs, and the price cards. If it is empty, the sentence is hidden rather than invented. Production `/pricing` showed "5-7 days" and "2-3 weeks" on 14 December. |
| The four active service prices (₹5,999, ₹19,999, ₹9,999 a month, ₹14,999 a month) | The India FAQ fallback and the `/in` description now use `{price:}` tokens from D1 instead of hard-coded rupees. |
| `faqs` table | If it is empty, the default FAQ is shown and published as FAQ schema. |

## 5. Live verification routes (after deploy)

Check HTTP 200, the canonical, a server-rendered H1 and the CTA for:

`/`, `/in`, `/ae`, `/us`, `/uk`, `/ca`, `/sg`, `/service`, `/website-development`, `/seo-services`, `/service/seo-local-seo`, `/service/meta-ads`, `/landing-page-development-for-lead-generation`, `/pricing`, `/calculator`, `/affordable-website-development`, `/website-development-under-10000`, `/how-much-does-a-website-cost-in-india`, `/contact`, `/faq`, `/about`, `/works`, `/industries/dentists`, `/industries/contractors`, `/community` (Builders).

Content spot checks:

- Homepage marquee reads "Written Scope & Pricing". The global hero's Pricing link goes to "Choose your country to see prices" with all six markets.
- `/service/meta-ads` lists: campaign setup, standard ad images, weekly optimisation and a weekly written report. Ad spend is paid to Meta.
- `/pricing` shows the "Before you compare" list.
- The homepage promise shows "Landing page live in 5-7 days" (from D1).
- `/contact` shows "Show budgets for" with six markets. A fresh visit without a known market shows "Choose market (INR)". Check the entire form fits at 320px.

## 6. Post-deployment SEO checks

```powershell
$env:SEO_CHECK_BASE = 'https://www.reddystack.com'
$env:SEO_CHECK_APEX = 'https://reddystack.com'
node scripts/check-seo-routes.mjs
node scripts/check-ui-contracts.mjs
node scripts/check-studio-keywords.mjs
```

- Sitemap: same 126 URLs as the local candidate. `lastmod` changes only for pages whose content changed.
- hreflang: six hubs plus `x-default` on `/`, unchanged.
- No indexing requests or sitemap submissions without separate founder approval.

## 7. Production contact test (needs explicit approval)

Do **not** submit the live contact form or calculator without the founder's explicit approval for one labelled test enquiry. If approved:

- Use a clearly labelled test name.
- Choose "United Kingdom — GBP" in "Show budgets for".
- Confirm the email arrives, the admin record shows `market = uk`, and the landing page is kept.
- Then mark the record as a test in admin.

## 8. Rollback

- Cloudflare Workers keeps earlier deployments, so roll back to the previous version (production app commit `caf7fb7` plus whatever is live) from the Workers dashboard, or redeploy the previous commit.
- No D1 migration means no data rollback is needed.
- The old Vercel project stays deployed for rollback only (DNS does not point to it).

## 9. Owner approvals required

| Approval | Status |
|---|---|
| Release of this candidate | Pending |
| Commit and push | Pending |
| Production deploy | Pending |
| One labelled live contact test | Pending |
| Search Console sitemap or URL inspection requests | Pending (optional) |
| External listing corrections (GoodFirms phone, Clutch services) | Pending. See `docs/STUDIO-CONTENT-AND-AUTHORITY-PLAN.md` |
| Publishing any launch marketing draft | Pending. See `docs/STUDIO-LAUNCH-MARKETING-PLAN.md` |

## 10. Launch blockers and follow-ups

See sections 33 and 34 of `docs/CLAUDE-FINAL-LAUNCH-REVIEW.md` for the current list. They are kept there so this checklist does not go out of date.
