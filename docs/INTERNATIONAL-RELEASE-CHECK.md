# International landing pages, 23 December 2026

Local verification used a separate OpenNext Worker with local D1 and R2 bindings. The preview contained no production environment values. The six pages are two links from the homepage via the respective country hub.

| Page | Primary quote | Local Lighthouse SEO | Local Lighthouse accessibility |
| --- | --- | --- | --- |
| `/us/home-services-seo` | US SEO | 100 | 100 |
| `/us/local-seo-for-contractors` | US SEO | 100 | 100 |
| `/us/local-seo-for-plumbers` | US SEO | 100 | 100 |
| `/ae/local-seo-dubai` | UAE SEO | 100 | 100 |
| `/ae/website-design-abu-dhabi` | UAE business website | 100 | 100 |
| `/ae/website-development-cost-dubai` | UAE business website, separate landing page option | 100 | 100 |

## Corrections and retests

- The sticky mobile bar could cover the package link. It now hides while the main offer or closing quote panel is visible. The scope link moves keyboard focus to the correct section.
- Package comparison now opens the service the visitor was reading about. The browser checks followed all six primary quote paths and the Dubai landing page option. Country prices stayed unchanged.
- Country pages link to related services within the same market. The page, service and breadcrumb data are connected, with offers checked against the displayed package and currency. US home services, contracting and plumbing use separate buying scenarios.
- Two development copies of semver triggered a moderate advisory. The lockfile now resolves them to 6.3.2 and 7.8.6. The repeat dependency audit returned zero vulnerabilities.
- The browser regression initially missed the UK entry animation and expected an obsolete US hub link. The revised check waits for animation onset, verifies the actual pointer press during entry and exercises both US SEO and generic Meta ads enquiries. The complete browser rerun passed.

## Coverage

- All 528 automated layout cases passed across 132 sitemap pages at 390 and 1440 pixels with normal and reduced motion. Checks covered document overflow, visible primary headings, heading and form bounds, missing image alt attributes, visible failed images and browser exceptions. External resources were blocked for this sweep.
- Lint, 122 Node tests, type checking, size limits, contact validation, isolated build, SEO routes, UI contracts and browser regression passed. Enquiry and quote submissions were simulated.
- The sitemap check covered 132 pages, including canonical URLs, crawl directives, metadata, heading uniqueness, internal reachability, language alternatives and structured data. Unknown routes returned 404.
- The internal link sweep checked 946 destinations including fragments across 305 path and query combinations. All 31 configured legacy redirects preserved the tracking parameter in one permanent hop to a working destination. The blog category rule was retested with its required category query. All 131 non-root sitemap paths normalized trailing slashes.
- The six landing pages received visual review at 390 and 1440 pixels with both motion settings, additional 320-pixel checks, keyboard checks and a JavaScript-disabled hero check. The sitewide browser regression covered 16 pricing jumps and 19 FAQ loads.

## Release boundary

The existing live bare domain returned a 308 to www and retained the sample query. This was the only live routing check. Rebuild from the approved source for release. Never deploy the isolated preview. Check the live sitemap, indexing, performance and lead delivery separately after approval. Automated Lighthouse scores do not establish rankings or full accessibility compliance.
