# Claude implementation brief — Phase 1, Studio technical SEO

You are Claude, Lead Implementation Engineer for ReddyStack. Work locally in the existing checkout. Codex will review your diff and evidence. The founder controls releases. Implement the checks below, reproduce defects, fix confirmed P0 issues and rerun verification in this turn. A tests-only change is a valid outcome when the site already passes.

## 1. Establish the baseline

Read AGENTS.md and its project references. Follow the mandatory SEO skills in .agents/skills/claude-seo, claude-seo/seo-technical, seo-audit and seo. Read relevant installed Next.js 16 guides before writing code. Use docs/STUDIO-KEYWORDS-2026-12-13.md for market context. Preserve all existing work, including untracked research files. Record the branch, HEAD and initial git status.

Codex sampled production on 13 December 2026 against checkout fdb2789. The live sitemap contained 126 locations. The homepage, /in and /uk returned 200 with self-canonicals. Tracking on /us and a service selection on /contact canonicalised to their clean URLs. The bare domain /in redirected to www and /services redirected to /service, both with 308. The retired /au returned 404 and noindex. Treat these as comparison observations. Discover the current inventory dynamically and explain changes.

Inspect scripts/check-seo-routes.mjs, next.config.mjs, src/app/robots.ts, the sitemap generator, src/lib/hreflang.ts, src/data/siteMetadata.ts and relevant route metadata. Trace the current implementation before editing. Preserve existing assertions and reuse the existing page fetches where practical.

## 2. Strengthen the route checker

Start with small failing regression fixtures using the existing test runner. Keep helpers deterministic and avoid new dependencies where existing tools suffice. Do not weaken assertions to get a green run.

1. **Reachability from home.** The checker currently records whether any other page links to a URL. A disconnected pair can satisfy that test. Build a directed graph from actual server-rendered anchor hrefs, traverse from / and report unreachable sitemap URLs. Show shortest click paths to the six hubs, service overview, four priced services, pricing and contact. Resolve relative and same-origin absolute URLs. Ignore fragments, scripts, metadata links and external origins. Preserve meaningful query variants such as /community?view=learn and /community?view=stack. Map known tracking variants to their clean destination without stripping arbitrary parameters. Check legitimate intermediate navigation before declaring a page unreachable. Prove a disconnected cycle fails and a reachable chain passes.
2. **Indexing directives.** For each sitemap HTML response inspect status without auto-following redirects, content type, X-Robots-Tag and all robots and googlebot meta tags. Detect restrictive noindex or none directives applicable to Googlebot even when another tag says index. Handle case, attribute order, repeated values and agent scope. A restriction scoped only to an unrelated crawler must not fail Googlebot checks. Verify applicable robots.txt groups allow the actual public inventory and advertise the canonical sitemap. Preserve intentional private exclusions. Test a blocked public prefix and an allowed public URL.
3. **Canonical consistency.** Detect duplicate or conflicting canonicals, including HTTP Link canonical conflicts if present. Require a single absolute canonical in the HTML head for indexable pages on https://www.reddystack.com matching the intended sitemap URL. Normalize equivalent root slash syntax. Confirm clean canonicals on /us?utm_source=phase1 and /contact?service=seo-websites while preserving attribution and service selection. Keep intended Builders query canonicals distinct. Include a fixture where the first canonical is correct and the second conflicts.
4. **Routing and international pages.** Reuse the existing hreflang comparison. Verify reciprocal HTML and XML alternates for /, /in, /ae, /us, /uk, /ca and /sg, including en-GB for /uk and x-default for /. Check for duplicate language entries before converting pairs to a map. Check /services and existing legacy redirect examples against the configured destination through the final response. Detect loops, lost query parameters and targets returning errors. Keep /au, /nz, /ie and unknown paths as real 404s outside the sitemap. Verify apex routing with a read-only public GET if available. Report edge behavior separately from local results.

## 3. Apply the smallest justified fix

Prioritise failures that prevent public Studio discovery or indexing, point buyers or crawlers to a wrong destination, or consolidate a market onto another URL. Capture the failing URL, observed response, expected behavior and root cause before changing app code. Fix the source template, routing rule or real navigation path that caused it. For each fix demonstrate the same check failing before and passing after. Report lesser findings separately.

Keep the existing offers, prices, contact flow, design, animation, Studio and Builders separation, domain and route structure. No keyword rewrites, new landing pages, directory edits, schema expansion or speculative ranking changes. Do not create a new robots policy or refresh sitemap dates to imply freshness. Do not submit forms, contact anyone, change external settings, spend money, commit, push or deploy.

## 4. Verify locally

Use a verified isolated local Worker preview. Inspect the existing preview configuration and confirm both build and runtime use local data. Default builds may touch production D1. Use REDDYSTACK_LOCAL_PREVIEW_CONFIG with the isolated Wrangler configuration as documented in this checkout. Do not assume setting one variable isolates every command. If isolation cannot be verified, continue safe tests and report the exact blocked checks. Never expose environment values or credentials.

Run the AGENTS.md verification suite. Use PowerShell and the port of the verified local Worker. Start preview in a separate terminal only if needed. Confirm an existing preview reflects the current changes.

~~~powershell
npm run lint
node scripts/check-contact.mjs
npm test
npx tsc --noEmit
# Only after confirming isolation
npm run preview
# In a second terminal, adjust the port to the verified preview
$env:SEO_CHECK_BASE = 'http://localhost:8787'
node scripts/check-seo-routes.mjs
node scripts/check-ui-contracts.mjs
node scripts/check-browser.mjs
npm audit
git diff --check
git status --short
~~~

If rendered pages change, inspect full pages at 1440px and 390px with normal and reduced motion. Check essential content and navigation without JavaScript. Use Chrome control for browser work. Do not use Computer Use. Avoid sending leads. Keep local preview results, live observations and actual Search Console index status separate.

## 5. Return a review packet

Provide a concise report for the founder to share with Codex.

- State the baseline revision, files changed, diff summary and reason for each change. Include new test files in the handoff.
- Give a before/after evidence table for confirmed site defects. Separate checker defects, site defects, external configuration and unverified concerns.
- Report sitemap size, reachable count, unreachable list, priority click paths, directive and canonical issues, redirect results, hreflang checks and expected exclusions. Include representative raw status and head evidence.
- List commands run with pass, fail or blocked status, fixture results and any screenshot paths. Explain unresolved risks and the smallest corrective next step.
- End with a local readiness verdict and state whether any release action occurred. Google indexing and rankings remain unverified without independent search evidence.
