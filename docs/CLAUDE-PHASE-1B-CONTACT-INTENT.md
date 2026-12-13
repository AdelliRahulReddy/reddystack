# Claude follow-up 01B — Preserve Studio enquiry intent

Start this separate local task after 01A review. Read AGENTS.md and follow the project skills, contact architecture and installed Next.js guides. Keep edits scoped to enquiry intent, validation of this behavior and documentation. No release, production writes, real submissions or external changes.

## Reproduce and fix

Codex counted 123 matching anchors on 74 distinct sitemap pages in the local Worker. There were eight service slugs without a matching choice. Live GETs confirmed no service preselection for seo-websites, seo-local-seo and google-ads. Trace the links through src/app/(site)/contact/page.tsx, ContactForm.tsx and the submitted payload. Verify the service behind each CTA and existing D1 choices before editing.

- Preserve exact current choice matches first. Resolve seo-websites to website and seo-local-seo to seo when the corresponding active choice exists. Prefer canonical package slugs at first-party link sources where appropriate. Keep old incoming links working without a redirect.
- Keep google-ads, ad-creatives, ugc-videos, applications, mvp-builds and business-automation as distinct custom requests. Never send Google Ads buyers to Meta ads or silently replace their choice with “Not sure yet”. Use an allowlisted service label and preserve that intent visibly and editably through the existing enquiry flow. Prefer an existing mechanism that retains the service in the submitted enquiry. Do not manufacture buyer-written text that satisfies the required message field, override a supplied brief, or persist a service after the user removes it.
- Unknown input must leave the selection empty. Never echo arbitrary query strings as service labels. Preserve direct contact behavior, source, attribution, market, currency, budgets, existing validation, contact consent, spam controls and the clean /contact canonical. Avoid database or external configuration changes. Keep the four published packages unchanged.
- Replace the route checker's generic “any pressed button” test with an assertion for the expected service control inside the correct fieldset or the intended custom-service context. A selected budget must not satisfy it. Report raw anchor count and distinct source-page count separately. Fail on newly broken first-party service links.
- Test all eight old slugs, current choices, unknown values, explicit brief, user edits and deselection, mobile navigation and hydration. Assert the exact mocked contact payload including service and attribution. Verify no request goes to production. Ensure no duplicate choice or misleading claim of a fixed price.

## Verify the receiving end

Codex traced the service validation in src/app/api/contact/route.ts. The handler compares submitted service titles with listEnquiryChoices in src/lib/enquiryChoices.ts. A mocked HTTP 200 can hide a rejected custom label. Keep active package validation intact. Use a shared, explicit allowlist for custom intent and derive its trusted display label on the server if a separate field is needed. Never accept arbitrary titles or add six priced services.

Exercise the real handler or its shared validation and formatting code with local synthetic data and mocked dependencies. Demonstrate that the website and SEO aliases resolve correctly, all six custom requests retain the correct label in the saved enquiry and owner notification, and a removed request disappears from both. Verify unknown custom input cannot add an arbitrary service. Keep the buyer's own message separate and required. Cover a submission with an existing brief and market source. Show the saved fields and notification text using fictional inputs only. No real sends or production records.

Rerun the repository gates against a fresh isolated local Worker. Inspect changed pages at 390px and 1440px, normal and reduced motion. Provide before/after screenshots, a slug-to-outcome matrix, mocked payload evidence with synthetic data, file changes, remaining risks and a release recommendation. Stop before commit, push or deployment.
