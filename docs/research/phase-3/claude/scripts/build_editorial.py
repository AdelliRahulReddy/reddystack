"""Editorial Phase 3 tables (2026-12-14): competitors merge, backlink prospects, content opportunities,
AI prompts, prioritized actions. Metrics are copied from raw Semrush captures; judgments are labelled."""
import csv, os, re

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(BASE, 'raw')
D = '2026-12-14'


def rd(name):
    return list(csv.DictReader(open(os.path.join(BASE, name), encoding='utf-8-sig')))


def wr(name, header, rows):
    with open(os.path.join(BASE, name), 'w', encoding='utf-8', newline='') as f:
        w = csv.writer(f, quoting=csv.QUOTE_ALL)
        w.writerow(header); w.writerows(rows)
    print(name, len(rows))


# ---------- competitors.csv ----------
bulk = {r['domain']: r for r in rd('raw/semrush-bulk-backlinks-2026-12-14.csv')}
ai = {r['domain']: r for r in rd('ai-visibility.csv')}
dov = {}
for line in open(os.path.join(RAW, 'phase3-backlinkgap-ai-ads.txt'), encoding='utf-8-sig'):
    p = line.strip().split(';')
    if len(p) >= 6 and p[2].startswith('AS '):
        dov[p[0]] = f"{p[1].upper()} DB: {p[3]}, {p[4]}, {p[5]}"
rows = []
for f in ['competitors-web-in-ae-sg.csv', 'competitors-web-us-uk-ca.csv']:
    for r in rd(f):
        d = r['domain'].strip().lower().replace('www.', '')
        b, a = bulk.get(d, {}), ai.get(d, {})
        rows.append([r['country'], r['brand'], d, r['actual_location'], r['direct_competitor'], r['services'], r['published_pricing'],
                     r['positioning'], r['trust_signals'], r['strengths'], r['weaknesses'], r['reddystack_differentiation'],
                     b.get('authority_score', 'not captured'), b.get('backlinks', 'not captured'), b.get('referring_domains', 'not captured'),
                     b.get('monthly_visits', 'not captured'), dov.get(d, 'not captured'),
                     a.get('ai_mentions', 'not captured'), a.get('ai_citations', 'not captured'),
                     r['evidence_urls'], r['checked_date'] or D,
                     'COMPETITOR WEBSITE OBSERVATION + SEMRUSH ESTIMATE (metrics columns)'])
wr('competitors.csv', ['country', 'brand', 'domain', 'actual_location', 'direct_competitor', 'services', 'published_pricing', 'positioning',
                       'trust_signals', 'strengths', 'weaknesses', 'reddystack_differentiation', 'semrush_authority_score', 'semrush_backlinks',
                       'semrush_referring_domains', 'semrush_monthly_visits', 'semrush_country_organic', 'ai_mentions', 'ai_citations',
                       'evidence_urls', 'checked_date', 'evidence_class'], rows)

# ---------- backlink-prospects.csv (top 20, curated from Backlink Gap + directory check) ----------
bl = {r['referring_domain']: r for r in rd('backlink-analysis.csv')}
P = [  # domain, type, market, why, action, cost, risk
    ('clutch.co', 'B2B agency directory (profile exists)', 'All', 'Existing profile; the strongest buyer-facing agency directory', 'Correct services text (remove "AI" wording), set founder name once confirmed, add pricing band, ask 2-3 real clients for reviews', 'Free basic; Verified USD 499/yr (optional)', 'Low'),
    ('designrush.com', 'Agency directory', 'US, UK, AE', 'Links 3/4 competitors in every group (AS 60)', 'Submit free agency listing at /submit/agency; skip paid sponsorship', 'Free listing (terms unconfirmed)', 'Low; pay-to-rank sections exist'),
    ('crunchbase.com', 'Company database', 'All', 'Links 4/4 competitors in all three groups (AS 75)', 'Create a basic organisation profile with the real Hyderabad location', 'Free basic', 'Low; modest buyer value'),
    ('techbehemoths.com', 'Agency directory', 'All', 'Links 3/4 Asia-ME and offshore-India competitors (AS 44)', 'Create free company profile listing the four packages', 'Free basic', 'Low'),
    ('techreviewer.co', 'Agency directory', 'US, IN', '3/4 matches (AS 41)', 'Create free profile', 'Free basic (verify)', 'Low'),
    ('topdevelopers.co', 'Agency directory', 'US, IN', '3/4 matches (AS 38)', 'Create free profile; ignore paid placement', 'Free basic (verify)', 'Medium; pay-to-rank'),
    ('goodfirms.co', 'Agency directory', 'All', 'Known profile; phone ending 2577 flagged earlier but unverified (403)', 'Owner logs in, corrects phone to the current number, confirms founder name', 'Free', 'Low'),
    ('provenexpert.com', 'Review platform', 'UK, EU, AE', '3/4 matches (AS 48)', 'Optional: collect verified reviews from real clients', 'Free tier (verify)', 'Low'),
    ('behance.net', 'Portfolio platform', 'All', 'Links 2 groups (AS 82); fits portfolio proof', 'Publish 2-3 real case-study boards (Kalyamram, ReelsXpress) linking to /portfolio pages', 'Free', 'Low'),
    ('superbcompanies.com', 'Agency directory', 'All', '3/4 Asia-ME matches (AS 34)', 'Free listing if available', 'Free basic (verify)', 'Medium'),
    ('semfirms.com', 'SEO/SEM agency directory', 'All', '3/4 Asia-ME matches (AS 31)', 'Free listing for SEO and Meta ads services', 'Free basic (verify)', 'Medium'),
    ('vendry.io', 'Agency marketplace', 'US', '3/4 Asia-ME matches (AS 26)', 'Review listing terms; list if free', 'Unknown', 'Medium'),
    ('getlisteduae.com', 'UAE business directory', 'AE', '3/4 Asia-ME matches (AS 22); UAE-specific', 'List only as an India-based studio serving UAE clients (no UAE address)', 'Free basic (verify)', 'Medium; must not imply a UAE office'),
    ('freelistingindia.in', 'India business directory', 'IN', '3/4 matches (AS 40)', 'Free listing with the real Hyderabad details', 'Free', 'Medium; low editorial value'),
    ('sulekha.com', 'India local services marketplace', 'IN', 'Directory check: free listing with +91 mobile; leads are paid', 'Free listing; do not buy leads without a decision', 'Free listing; paid leads', 'Low'),
    ('google.com (Business Profile)', 'Local listing', 'IN', 'Map pack shows on India local SEO SERPs', 'Only if eligible: real Hyderabad address or service-area business with hidden address', 'Free', 'High if address rules are broken'),
    ('producthunt.com', 'Launch platform', 'US, global', '3/4 Asia-ME matches (AS 51)', 'Only for a genuine launch (e.g. the website cost calculator)', 'Free', 'Low'),
    ('medium.com', 'Publishing platform', 'All', 'Links 2 groups (AS 98)', 'Republish 1-2 original pricing studies with canonical to reddystack.com', 'Free', 'Low; nofollow'),
    ('linkedin.com', 'Company + founder profile', 'All', 'Directory check: no company page found', 'Create company page; founder profile links to /about', 'Free', 'Low'),
    ('topseos.com', 'Ranking list', 'US, UK', '4/4 matches (AS 34)', 'HOLD: pay-to-rank list; only if a free inclusion route exists', 'Likely paid', 'Medium'),
]
out = []
for i, (d, t, m, why, act, cost, risk) in enumerate(P, 1):
    r = bl.get(d, {})  # exact domain only; GBP/LinkedIn/Sulekha rows get no gap metrics
    out.append([i, d, t, m, r.get('authority_score', 'not in gap report'), r.get('monthly_visits', ''),
                r.get('max_competitor_matches(of 5 incl. reddystack)', ''), why, act, cost, risk,
                'Prepare listing copy only; owner submits', D,
                'SEMRUSH ESTIMATE (AS, matches) + EDITORIAL ASSESSMENT' if r else 'EDITORIAL ASSESSMENT / directory web check'])
wr('backlink-prospects.csv', ['rank', 'domain', 'type', 'market', 'authority_score', 'monthly_visits', 'competitor_matches(of 5 incl. reddystack)', 'why',
                              'recommended_action', 'cost', 'risk', 'who_acts', 'date', 'evidence_class'], out)

# ---------- content-opportunities.csv (15) ----------
C = [
    ('Website cost guide upgrade (India)', 'IN', '/how-much-does-a-website-cost-in-india', 'Improve existing', 'website cost in india 480/KD19; website charges in india 480/KD21 (ranks 43); GSC: 188 impressions, avg pos 12.1, 0 clicks', 'Snippet-led title and meta, a price table that matches /in, FAQ with real ranges, link to /calculator', 'P0'),
    ('How much does a website cost (US, UK)', 'US, UK', '/us and /uk hub FAQ + new /website-cost guide (one global page with country sections)', 'New (single page)', 'US 2.9K/KD41; UK 1.3K/KD5', 'One original guide with transparent ranges per market and ReddyStack prices as one data point, no city variants', 'P1'),
    ('SEO packages and pricing explained', 'US, UK, CA', '/seo-services (section) + hubs', 'Improve existing', 'US seo packages 6.6K/KD21; small business seo packages 1.6K/KD3; seo monthly packages 1.3K/KD29; UK seo packages 2.9K/KD35; CA 880/KD32', 'Package table (what is in USD 199 / GBP 159 / CAD 279), what is excluded, timelines, honest results caveats', 'P0'),
    ('Local SEO services: what a monthly plan includes', 'US, UK, CA, AE, SG', '/service/seo-local-seo', 'Improve existing', 'local seo services US 27.1K/KD27, UK 5.4K/KD16, CA 2.4K/KD23; local seo dubai 260/KD23; local seo singapore 390/KD18', 'GBP work, citations, reviews process, reporting; avoid promising map-pack positions', 'P0'),
    ('Web design packages comparison', 'UK, US', '/uk and /us hubs (package section)', 'Improve existing', 'UK web design packages 1.3K/KD17; US website design packages 1.0K/KD19; affordable web design US 2.9K/KD18', 'Hub H2 and table targeting "packages" wording; compare landing page vs business website', 'P0'),
    ('Facebook ads management: fees and what you get', 'UK, CA, US', '/service/meta-ads + hubs', 'Improve existing', 'UK facebook ads agency 2.9K/KD22; CA 480/KD21; facebook ad management CA 260/KD9; US facebook ads management 2.9K/KD72', 'Monthly fee vs ad spend, minimum spend, creative cadence, reporting sample', 'P0'),
    ('Website maintenance plans', 'CA, US, SG', 'Section on /website-development or a new page only if the offer exists', 'Founder decision', 'CA website maintenance services 1.3K/KD19; SG website maintenance cost 1.0K/KD28', 'Only if maintenance is sold as a quote item; otherwise HOLD', 'HOLD'),
    ('Landing page for lead generation: cost and examples', 'US, UK, IN', '/landing-page-development-for-lead-generation', 'Improve existing (no resubmission)', 'landing page design IN 4.4K/KD38; UK landing page design 590/KD26; US landing page design services 880/KD15', 'Real examples from portfolio, price per market, turnaround', 'P1'),
    ('Contractor websites + local SEO', 'US, UK, CA', '/industries/contractors', 'Improve existing', 'Competitor gap: contractor/roofing/HVAC SEO terms across enleaf, redefineweb, hedgehogdigital', 'One industry page with real process; no city variants', 'P1'),
    ('PSG grant and website costs in Singapore', 'SG', '/sg hub FAQ', 'Improve existing', 'website design singapore price 320/KD16; psg grant website 20', 'State clearly that ReddyStack is not a PSG pre-approved vendor unless verified', 'P2'),
    ('Dubai website cost and SEO cost', 'AE', '/ae hub FAQ', 'Improve existing', 'website cost in dubai 30; seo company dubai 5.4K/KD50; local seo dubai 260/KD23', 'AED ranges in FAQ; no Dubai office claims', 'P2'),
    ('Original pricing study: what 57 competitors across six markets publish', 'All', 'New blog post (linkable asset)', 'New', 'Competitor CSVs hold published prices across 6 markets', 'Publish the anonymised price ranges with method; pitch to directories and newsletters', 'P1'),
    ('Small business website checklist (pre-enquiry)', 'All', 'Blog + link from /contact', 'New', 'Supports conversion; informational', 'Short checklist that feeds the enquiry form fields', 'P2'),
    ('Google review request guide (existing post)', 'IN, US', 'Existing blog post', 'Improve existing', 'request review google pos 34 / 140 vol (IN)', 'Refresh and link to local SEO service', 'P2'),
    ('Founder profile and process page', 'All', '/about/rahul-reddy-adelli', 'Improve existing', 'GSC 83 impressions; AI tools need entity clarity', 'One consistent founder name (after owner confirms), credentials, real projects', 'P1'),
]
wr('content-opportunities.csv', ['opportunity', 'markets', 'destination', 'type', 'evidence (Semrush vol/KD, GSC)', 'content_requirements', 'priority', 'evidence_class', 'date'],
   [list(c) + ['SEMRUSH ESTIMATE + SEARCH CONSOLE OBSERVATION + EDITORIAL ASSESSMENT', D] for c in C])

# ---------- ai-prompts.csv (proposed; not executed) ----------
PR = {
    'IN': ['best website developer in Hyderabad for small business', 'affordable website design company in India with fixed prices', 'how much does a business website cost in India', 'who can build a landing page for my Google ads in India',
           'best local SEO agency for small businesses in India', 'Meta ads agency in India with monthly fee', 'recommend a freelancer or studio for a business website under 20000 rupees', 'website and SEO package for a startup in India',
           'which Indian web studios publish their prices', 'Facebook ads management for a local business in Hyderabad'],
    'US': ['affordable website design company for small business', 'small business SEO packages with monthly pricing', 'how much should a small business website cost', 'best facebook ads agency for local service businesses',
           'landing page design service for lead generation', 'offshore web design studio with transparent pricing', 'contractor website and local SEO provider', 'cheap but good local SEO services',
           'web design and SEO package for a new business', 'who manages Meta ads for a small budget'],
    'UK': ['web design packages for small business UK', 'affordable SEO packages UK monthly', 'facebook ads agency for small businesses UK', 'how much does a website cost UK',
           'local SEO consultant for a trades business', 'landing page designer UK price', 'best value web designer for a startup', 'outsourced web design studio with fixed prices',
           'monthly SEO plan for small business what is included', 'who can run Instagram ads for my business'],
    'CA': ['affordable web design Canada small business', 'local SEO services Canada monthly price', 'facebook ad management Canada', 'website design packages Canada',
           'how much does a website cost in Canada', 'SEO agency for small business Canada', 'landing page design service Canada', 'web designer for contractors Canada',
           'Meta ads agency with fixed monthly fee', 'website and SEO package Canada'],
    'AE': ['affordable website design company Dubai', 'website cost in Dubai for small business', 'local SEO Dubai agency price', 'Meta ads agency Dubai monthly fee',
           'best SEO company in UAE for small business', 'landing page design Dubai', 'web development company UAE with fixed price', 'outsourced web design for UAE business',
           'Instagram ads management Dubai', 'website and SEO package UAE'],
    'SG': ['web design Singapore price', 'affordable SEO agency Singapore', 'local SEO Singapore for SMEs', 'Facebook ads agency Singapore monthly fee',
           'website design Singapore under 1000', 'landing page design Singapore', 'PSG grant website vendor alternatives', 'outsourced web design for Singapore SME',
           'best digital marketing agency Singapore for small business', 'Meta ads management Singapore'],
}
rows = []
for cc, ps in PR.items():
    for p in ps:
        svc = 'Meta ads' if re.search(r'facebook|meta|instagram', p, re.I) else 'Landing page' if 'landing' in p.lower() else 'SEO' if re.search(r'seo', p, re.I) else 'Business website'
        rows.append([cc, p, svc, 'commercial', 'ChatGPT; Google AI Overview / AI Mode; Gemini; Perplexity', 'NOT TESTED in Phase 3',
                     '', '', '', 'PROPOSED OPPORTUNITY', D])
wr('ai-prompts.csv', ['country', 'prompt', 'service', 'intent', 'platforms_to_test', 'test_status', 'reddystack_mentioned', 'competitors_mentioned',
                      'sources_cited', 'evidence_class', 'date'], rows)
