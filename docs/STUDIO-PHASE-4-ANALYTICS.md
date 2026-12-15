# Studio Phase 4: analytics trace (15 December 2026)

Scope: action -> API -> D1 -> GA4 for the contact page form, the home form, the calculator quote form and WhatsApp, phone and email links. Verified locally. No live enquiries or GA4 configuration changes.

## Flow and the one fact that matters
Browser form -> `POST /api/contact` (`src/app/api/contact/route.ts`) or `/api/calculator` -> D1 insert and owner email -> JSON `{success:true, requestId|quote_id}` -> only then `trackLeadEvent` (gaEvents.ts). The server answers success only when the row was saved or the owner email was sent. If email was sent but D1 failed, GA4 counts a lead that D1 lacks: compare GA4 to D1 `requestId` when reconciling.

## Event inventory (after this change)
| Event | Trigger | Params | Where | Success only | PII risk |
|---|---|---|---|---|---|
| `contact_form_submit` | Confirmed contact form | contact_method, form_location=contact_page, selected_budget, selected_services (fixed labels), source_page, landing_page, market, lead_id | ContactForm.tsx:131 | Yes, after the `throw` guard | None: no name/email/phone/message. lead_id is a random UUID, do not register it as a dimension |
| `contact_form_submit` | Confirmed home form | form_location=home, source_page, landing_page, market, lead_id | HomeEnquiryForm.tsx:85 | Yes | None |
| `quote_form_submit` | Confirmed calculator quote | form_location=calculator, source_page=/calculator, landing_page, market, lead_id=quote_id | CalculatorQuoteForm.tsx:90 | Yes | None |
| `contact_email_click` / `contact_phone_click` / `contact_whatsapp_click` / `contact_telegram_click` | Click on mailto:, tel:, wa.me/whatsapp.com, t.me | contact_method | GoogleAnalytics.tsx click listener | n/a, intent only | None (href never sent) |
| `enquiry_form_start` (new) | First focus in a form, once per mounted form | form_location (contact_page, home, calculator) | gaEvents.ts `trackFormStart`, wired in the three forms | n/a | None |
| `cta_click` (new) | Click on an internal link to /contact, /calculator or /pricing (optional two-letter market prefix) | cta_target (path only), source_page, market | GoogleAnalytics.tsx click listener | n/a | None: query string dropped (it can hold a service choice) |
| `page_view` | Route change | page_path, page_location, page_title | GoogleAnalytics.tsx:56 | n/a | Query reduced by analyticsPage to Builders view and campaign keys |
| `builder_*` (7 actions) | Builders actions | none | community/events.ts | n/a | None; separate namespace |

All events carry `event_category`: `lead`, `contact_click` or `engagement`.

## Funnel (what each level means)
click (`cta_click`, `contact_*_click`) -> form start (`enquiry_form_start`) -> confirmed enquiry (`contact_form_submit`, derived `generate_lead`; `quote_form_submit`) -> qualified, quote sent, paid (not in GA4; they live in the D1 admin and the sales process. Do not send them to GA4 without a server-side, PII-free design the founder approves).

## Duplicate-event findings
- The site never fires `generate_lead`. GA4 derives it from `contact_form_submit` (founder-approved inspection, 15 Dec, see STUDIO-LAUNCH-MEASUREMENT.md). One submission therefore appears as two events (5 and 5 in 17 Nov to 14 Dec). Report `generate_lead` OR `contact_form_submit`, never the sum. Calculator quotes are `quote_form_submit` and are not derived into `generate_lead`.
- Per-submission guards: lead_id is a fresh server UUID, a module-level Set blocks repeats of the same id (retry of the same response, StrictMode, re-render), `submitting` blocks double clicks, a failed response never reaches the tracking call. A failed attempt followed by a fresh success creates a second request but only one tracked lead because failures send nothing. Back/forward returns a fresh form with no `sent` state, so nothing re-fires.
- Tag failure: `trackLeadEvent` swallows exceptions; with no tag (opt-out `?notrack`, webdriver, non-production, wrong host) it never loads a tag and waits at most 10 s for readiness, then drops. First-touch attribution is read, never written, by tracking.
- Open item outside my files: `src/components/community/events.ts` calls `gtag` without try/catch. A broken tag could throw inside a Builders click handler. Suggest the owner of that file wrap it.

## Changes made
- `gaEvents.ts`: event names `enquiry_form_start`, `cta_click`; `cleanParams` (strings only, 200 chars, paths must match the same path pattern the server uses, values containing "@" dropped); `trackFormStart` helper.
- `GoogleAnalytics.tsx`: delegated `cta_click` in the existing click listener (no page markup edited).
- `ContactForm.tsx`, `HomeEnquiryForm.tsx`, `CalculatorQuoteForm.tsx`: `onFocus` form start with a ref flag. Calculator `market` on `quote_form_submit` now uses `intendedMarketFor('/calculator')` (intended market, then landing page) instead of the landing page alone, matching the other forms.
- Not added: package-selection and calculator-selection events. The selection state lives in page/calculator components outside my ownership; `cta_click` plus `enquiry_form_start` cover the funnel for now.

## Validation
- `node --test src/components/analytics/*.test.ts src/lib/attribution.test.ts src/lib/whatsapp.test.ts src/lib/customIntents.test.ts`: 29 tests, 29 pass, 0 fail (3 new in gaEvents.test.ts: PII and unchanged params, form-start once and CTA query dropped, lead only after the success check in all three forms).
- `node scripts/check-contact.mjs`: passed (no email sent).
- `npx tsc --noEmit --incremental false`: no errors.
- Not run: browser check of live GA4 delivery (forbidden here), so GA4 receipt of the two new events is unverified until a preview with a test property.

## Codex verification on 15 December 2026

GA4 property 534642510 listed generate_lead, quote_form_submit, purchase, qualify_lead and close_convert_lead as key events. Only generate_lead showed an active stream. WhatsApp, phone and email taps were absent from this list. Keep them as ordinary events. The source event contact_form_submit is excluded from the key-event total. Count neither clicks nor duplicate source and derived events as paid sales.

The existing event dimensions are contact_method, selected_budget, landing_page, form_location, market, source_page and selected_services. Only cta_target is missing from the proposed reporting fields. It requires separate approval to register. Do not register lead_id. No configuration was changed.

Keep form_start (automatic, seven historical events) distinct from enquiry_form_start (first focus in one of three enquiry forms, once per mount). Use the latter to break down starts by form_location after release. Never add the two together. An early focus can wait up to ten seconds for the normal analytics-ready event. CTA market now follows the intended market when the click occurs on a global page. The parameter filter allows only the declared fields and drops oversized strings before sending.

Check the new funnel with a consented test after deployment. The observed settings do not prove receipt of unreleased events or identify qualified customers. Exclude QA and reconcile records with actual sales.