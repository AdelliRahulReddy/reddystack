// Phase 3B: decisions a person made on individual phrases after reading them. Each one overrides the formula.
// Key: `${db}|${normalised keyword}`. Value: [status, reason]. Wording notes keep the buyer intent but describe
// ReddyStack truthfully: a founder-led digital studio, independent website developer, SEO consultant,
// local SEO specialist and Meta ads management provider. Never an agency team, large company or local office.
const X = (why) => ['excluded', why];
const AWK = X('unnatural phrase; the intent is covered by its natural form');
const NICHE = ['requires further evidence', 'industry niche with no page or proof for it yet'];
// Wording only: the row is still ranked and capped like any other. `wording` is how the page says it;
// `measured` is the phrase the rendered page must contain (the agency or company modifier is deliberately not echoed).
const SEL = (wording, measured) => ['wording', `truthful wording: ${wording}`, measured];
// One intent, one hub slot: the second phrase is served by the first one's section.
const SAME = (of) => ['natural semantic variation', `same intent as "${of}"; served by its section`];
const ONPAGE = ['supporting content opportunity', 'contractors page owns this intent; link from the hub'];

export const curated = {
  // Awkward or unnatural phrases Codex named, and similar ones
  'ae|search engine optimization seo services': AWK,
  'sg|search engine optimization seo services': AWK,
  'sg|seo singapore services company': AWK,
  'ca|agency for local seo': AWK,
  'uk|agency for local seo': AWK,
  'us|seo experts design custom packages': AWK,
  'us|seo services for small business $6000 monthly budget': AWK,
  'us|website design google ads management google maps optimization package pricing': X('bundles Google Ads management, which is not sold'),
  'in|landing page for web development company': X('navigation: a web company looking for its own landing page'),
  'ca|logo and website design packages': X('unsupported service: logo design is not sold'),
  'ca|seo expert ca': AWK,
  'uk|consultant seo': AWK,
  'uk|consultant seo services': AWK,
  'ca|expert for seo': AWK,
  // Unsupported services or audiences
  'in|adult seo services': X('unsupported audience'),
  'us|adult website design packages': X('unsupported audience'),
  'in|e commerce website development cost in india': X('unsupported service: online stores are a custom quote, not a package'),
  'in|seo audit service': X('unsupported service: no standalone audit is sold (the monthly plan includes technical checks)'),
  'uk|seo audit consultant': X('unsupported service: no standalone audit is sold'),
  'ca|seo audit expert': X('unsupported service: no standalone audit is sold'),
  'us|small business website design and management services': X('unsupported service: ongoing website management is not a package'),
  'us|full service website design and management for small businesses': X('unsupported service and "full service" implies a large team'),
  'us|website design quote calculator': ['requires further evidence', 'the calculator prices in rupees only'],
  // Searches that ask for a list of firms or a large agency
  'uk|local seo agencies': X('list of agencies: the buyer is comparing firms, a one-founder studio is not one of a list'),
  'us|local seo agencies': X('list of agencies'),
  'ca|local seo agencies': X('list of agencies'),
  'ae|seo digital marketing company dubai': X('large-agency intent: full digital marketing team'),
  'ca|expert seo firm': X('firm wording implies a team'),
  'ca|small business seo firm': X('firm wording implies a team'),
  // Industry niches
  'us|manufacturing website design agency': NICHE,
  'us|website design for manufacturing company': NICHE,
  'us|seo company for contractors': ONPAGE,
  'us|seo agency for contractors': ONPAGE,
  'us|seo services for contractors': ONPAGE,
  'uk|seo services for tradesmen': ONPAGE,
  'ca|seo company for contractors': ONPAGE,
  // Redesign is a custom quote; a hub section would not compete with redesign specialists
  'us|website redesign company': ['future market opportunity', 'redesign is a custom quote; /website-redesign-services is India-priced'],
  'us|website redesign services company': ['future market opportunity', 'redesign is a custom quote'],
  'ca|website redesign service': ['future market opportunity', 'redesign is a custom quote'],
  'ca|website redesign company': ['future market opportunity', 'redesign is a custom quote'],
  // Relevant buyer intent where the page must use truthful wording
  'uk|facebook ads management agency': SEL('Facebook ads management, run by the founder', 'facebook ads management'),
  'us|facebook ads management agency': SEL('Facebook ads management, run by the founder', 'facebook ads management'),
  'us|meta ads management agency': SAME('facebook ads management agency'),
  'uk|facebook ad agency uk': SAME('facebook ads management agency'),
  'uk|facebook ads management company': SAME('facebook ads management agency'),
  'us|professional website design company': SAME('professional website design company for small businesses'),
  'us|professional website design company for small businesses': SEL('professional website design for small businesses, by an independent developer', 'professional website design for small businesses'),
  'ae|web development company dubai': SEL('web development for Dubai businesses, by an independent developer', 'web development'),
  'sg|web development company': SEL('web development for Singapore businesses', 'web development'),
  'uk|seo consulting company': SEL('SEO consultant', 'seo consultant'),
  'uk|seo consultant company': SEL('SEO consultant', 'seo consultant'),
  'in|local seo company': SEL('local SEO specialist', 'local seo specialist'),
  'in|seo services company': SEL('SEO services from a founder-led studio', 'seo services'),
  'in|affordable website development company': SEL('affordable website development from an independent developer', 'affordable website development'),
  'in|low cost website design company in india': SEL('low-cost website design with public prices (never "cheap")', 'low-cost website design'),
  'us|website design agency for small business': SEL('website designer for small businesses', 'website designer for small businesses'),
  'in|seo services india': SAME('seo company in india'),
  // Natural form for searches typed in an unnatural order (measured on the page in the natural form)
  'us|website developer hire': SEL('natural form', 'hire a website developer'),
  'uk|hire website developer': SEL('natural form', 'hire a website developer'),
  'ca|local seo expert': ['requires further evidence', 'reads as a self-claim of expertise; not added to copy'],
  'ca|website design small business': SEL('natural form', 'website design for small businesses'),
  'ca|local seo packages small business': SEL('natural form', 'local seo packages for small businesses'),
  'uk|seo packages in uk': SEL('natural form', 'seo packages'),
  'in|affordable seo service for small business': SEL('natural form', 'affordable seo for small businesses'),
  'in|hire website developer': SEL('natural form', 'hire a website developer'),
  'in|seo consulting services india': SEL('natural form', 'seo consulting services in india'),
  'ae|website design dubai price': SEL('natural form (a buyer question)', 'website design cost in dubai'),
  'ae|web design price dubai': SAME('website design dubai price'),
  // Selected group representatives with company wording (the advisor's check found them without a rule)
  'ae|responsive web design company': SEL('responsive website design for UAE businesses, by an independent developer', 'responsive website design'),
  'ca|seo companies for small business': SAME('seo for small businesses'),
  'uk|website design company for small business': SEL('website design for small businesses, by an independent developer', 'website design for small businesses'),
  'in|seo company in india': SEL('SEO services in India from a founder-led studio, not an SEO company with account managers', 'seo services in india'),
};
