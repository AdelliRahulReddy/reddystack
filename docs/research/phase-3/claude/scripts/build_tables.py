"""Build Phase 3 CSV deliverables from raw Semrush captures (2026-12-14).

Run: python docs/research/phase-3/claude/scripts/build_tables.py docs/research/phase-3/claude/raw/existing-ledger-phrases.txt
(existing-ledger-phrases.txt = keyword column of docs/keywords/*.csv|tsv plus first column of keyword tables in
STUDIO-KEYWORDS-2026-12-13.md, KEYWORD_RESEARCH.md, STUDIO-KEYWORD-ADOPTION.md, MARKET_SEO_PLAN.md; lower-cased, unique)
Inputs: ../raw/*.txt captured from the NoxTools Semrush UI. Outputs: CSVs in the parent folder.
All metric columns are copied from Semrush; score columns are editorial (see SCORING below).
"""
import csv, re, sys, os
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.dirname(HERE)
RAW = os.path.join(BASE, 'raw')
DATE = '2026-12-14'
COUNTRY = {'us': 'United States', 'uk': 'United Kingdom', 'ca': 'Canada', 'in': 'India', 'ae': 'United Arab Emirates', 'sg': 'Singapore'}
EXISTING = set(l.strip().lower() for l in open(sys.argv[1], encoding='utf-8') if l.strip())


def sections(path):
    out, cur = defaultdict(list), None
    for line in open(path, encoding='utf-8-sig'):
        line = line.rstrip('\n')
        if line.startswith('### '):
            cur = line[4:].strip()
        elif line.strip() and cur:
            out[cur].append(line)
    return out


def num(s):
    s = (s or '').replace(',', '').strip()
    m = re.match(r'^([\d.]+)([KM]?)$', s)
    if not m:
        return None
    v = float(m.group(1)) * {'': 1, 'K': 1000, 'M': 1e6}[m.group(2)]
    return int(round(v))


# ---------- exclusion dictionary (SEO topic filter; separate from paid negatives) ----------
EXCLUDE_RULES = [
    ('jobs/careers', r'\b(jobs?|careers?|hiring|vacanc\w*|recruit\w*|internships?|intern)\b'),
    ('salary', r'\b(salary|salaries|pay scale|hourly rate of a)\b'),
    ('education/courses', r'\b(course|courses|training|certifications?|certificate|degree|bootcamp|tutorial|learn|class|classes|school|college|university|syllabus)\b'),
    ('free/diy', r'\b(free|diy|yourself|template|templates|themes?|plugin|cracked|download|pdf|ppt)\b'),
    ('login/support', r'\b(login|log in|sign in|support|customer service|phone number|contact number|helpline)\b'),
    ('platform/tool brand', r'\b(wix|squarespace|godaddy|canva|webflow|hostinger|shopify plans|wordpress\.com|semrush|ahrefs|hubspot|elementor|framer|carrd|unbounce|leadpages|clickfunnels|instapage|zoho|chatgpt|gemini|ai website builder)\b'),
    ('academic/student', r'\b(student|project report|assignment|essay|meaning|definition|what is|examples? of|ideas)\b'),
    ('unsupported service', r'\b(app development|mobile app|game|logo design|video editing|seo tools?|software|crm|erp|hosting|domain name|email marketing|tiktok|youtube ads|linkedin ads|amazon|pinterest)\b'),
    ('consumer shopping intent', r'\b(compare prices?|price comparison|shopping website|shopping site|compare product|online shopping)\b'),
    ('ad specs / how-to', r'\b(ad sizes?|dimensions?|specs|aspect ratio|3d instagram|examples?)\b'),
    ('ad account rental', r'\b(agency ad accounts?|rent\w* (an )?ad accounts?|buy (a )?(facebook )?ad accounts?)\b'),
    ('unethical/link selling', r'\b(black hat|grey hat|gray hat|pbn|guest post\w*|buy backlinks?|backlinks? (service|package)|link building packages?|traffic bot)\b'),
    ('platform self-serve ads', r'\b(ads manager|business manager|boost post|ad library|meta business suite|ads login|ad account (disabled|restricted)|pixel setup)\b'),
]

GEO = {
    'us': r'\b(wv|nh|ny|tx|fl|nc|sc|va|pa|az|nv|il|tn|ky|ia|md|mn|mo|wi|ct|ut|ok|ks|nm|wy|sd|nd|ri|vt|ms|ga|mi|wa|dfw|bay area|new york|nyc|los angeles|la|chicago|houston|dallas|austin|miami|fort lauderdale|atlanta|boston|seattle|denver|phoenix|san diego|san antonio|san francisco|san jose|orlando|tampa|charlotte|nashville|philadelphia|las vegas|portland|detroit|columbus|indianapolis|jacksonville|raleigh|sacramento|kansas city|st louis|minneapolis|cleveland|pittsburgh|baltimore|salt lake|spokane|norfolk|virginia beach|long beach|fort worth|el paso|boise|tucson|omaha|oklahoma|louisville|memphis|richmond|milwaukee|albuquerque|fresno|long island|nj|new jersey|texas|florida|california|ohio|georgia|michigan|arizona|colorado|utah|virginia|carolina|washington|oregon|nevada|illinois|massachusetts|pennsylvania|tennessee|kentucky|alabama|louisiana|iowa|maryland|minnesota|missouri|wisconsin|indiana|connecticut|hawaii|alaska|maine|vermont|idaho|montana|nebraska|kansas|arkansas|mississippi|delaware|rhode island|new hampshire|wyoming|south dakota|north dakota|west virginia|new mexico|near me)\b',
    'uk': r'\b(london|manchester|birmingham|leeds|glasgow|edinburgh|liverpool|bristol|sheffield|newcastle|nottingham|leicester|cardiff|belfast|brighton|southampton|portsmouth|reading|oxford|cambridge|kent|essex|surrey|sussex|yorkshire|lancashire|devon|cornwall|norfolk|suffolk|hampshire|wales|scotland|aberdeen|dundee|coventry|derby|hull|plymouth|stoke|wolverhampton|swansea|milton keynes|northampton|norwich|doncaster|wakefield|huddersfield|bradford|sunderland|middlesbrough|exeter|bath|york|chester|cheshire|kent|dorset|somerset|lincoln|preston|bolton|warrington|ipswich|peterborough|near me)\b',
    'ca': r'\b(toronto|vancouver|montreal|calgary|edmonton|ottawa|winnipeg|quebec|hamilton|kitchener|london ontario|victoria|halifax|oshawa|windsor|saskatoon|regina|barrie|kelowna|abbotsford|mississauga|brampton|surrey|burnaby|markham|vaughan|richmond hill|oakville|burlington|guelph|kingston|moncton|st johns|fredericton|ontario|alberta|bc|british columbia|manitoba|saskatchewan|nova scotia|new brunswick|near me)\b',
    'in': r'\b(delhi|mumbai|bangalore|bengaluru|chennai|kolkata|pune|ahmedabad|jaipur|surat|lucknow|kanpur|nagpur|indore|bhopal|patna|vadodara|ludhiana|agra|nashik|noida|gurgaon|gurugram|faridabad|ghaziabad|chandigarh|coimbatore|kochi|cochin|thiruvananthapuram|trivandrum|vizag|visakhapatnam|vijayawada|madurai|mysore|mangalore|bhubaneswar|raipur|ranchi|dehradun|goa|kerala|punjab|gujarat|rajasthan|tamil nadu|karnataka|maharashtra|bihar|odisha|assam|guwahati|jammu|srinagar|amritsar|jalandhar|meerut|varanasi|allahabad|prayagraj|aurangabad|rajkot|udaipur|jodhpur|warangal|tirupati|panchkula|mohali|zirakpur|calicut|kozhikode|thrissur|kottayam|kolhapur|solapur|jabalpur|gwalior|hubli|belgaum|nellore|guntur|kakinada|rajahmundry|karimnagar|nizamabad|near me)\b',
    'ae': r'\b(abu dhabi|sharjah|ajman|ras al khaimah|rak|fujairah|umm al quwain|al ain|near me)\b',
    'sg': r'\b(near me)\b',
}
HYD = r'\b(hyderabad|telangana|secunderabad)\b'  # home city: allowed for India
HOME = {'us': r'usa|us|united states|america|american', 'uk': r'uk|united kingdom|england|britain|british', 'ca': r'canada|canadian',
        'in': r'india|indian|hyderabad|telangana|secunderabad', 'ae': r'dubai|uae|emirates', 'sg': r'singapore|sg'}
COUNTRIES = r'\b(india|indian|usa|us|united states|america|uk|united kingdom|england|britain|canada|dubai|uae|emirates|singapore|australia|melbourne|sydney|pakistan|bangladesh|nigeria|philippines|nepal|sri lanka|malaysia|kenya|qatar|saudi|riyadh|oman|bahrain|kuwait|germany|europe|ireland|new zealand|south africa|indonesia)\b'
IN_PHRASE = r'\b(?:in|near|at)\s+([a-z]+(?:\s[a-z]+)?)$'
GENERIC_AFTER_IN = r'^(my area|me|my city|the us|the uk|2025|2026|2027|budget|a day|one day|house|india|usa|uk|canada|dubai|uae|singapore|hyderabad)$'


def geo_check(cc, k):
    """Return (ok, label). Out-of-home-market or non-hub city modifiers are HOLD (doorway risk)."""
    for m in re.finditer(COUNTRIES, k):
        if not re.fullmatch(HOME[cc], m.group(0)):
            return False, 'foreign-market modifier: ' + m.group(0)
    hit = re.search(GEO[cc], k)
    if hit and hit.group(0) != 'near me' and not (cc == 'in' and re.search(HYD, k)):
        return False, 'city/region modifier: ' + hit.group(0)
    other = re.search(r'\b(' + _ALL_PLACES + r')\b', k)
    if other and not (cc == 'in' and re.search(HYD, k)):
        return False, 'city/region modifier (other market): ' + other.group(0)
    m = re.search(IN_PHRASE, k)
    if m and not re.search(GENERIC_AFTER_IN, m.group(1)) and not re.fullmatch(HOME[cc], m.group(1)):
        return False, 'place modifier: ' + m.group(1)
    odd = [t for t in re.findall(r'[a-z]+', k) if t not in GENERIC and t not in GENERIC_ALLOW and len(t) > 2]
    if odd:
        return False, 'unrecognised modifier (possible place/brand): ' + ' '.join(odd[:3])
    if cc == 'in' and re.search(HYD, k):
        return True, 'home city (Hyderabad)'
    if hit:
        return True, 'near me'
    if re.search(r'\b(' + HOME[cc] + r')\b', k):
        return True, 'national modifier'
    return True, 'national'

SERVICE_RULES = [
    ('Meta ads', r'\b(facebook|meta|instagram|fb|social media (ads|advertising|marketing agency)|social media agency|paid social)\b'),
    ('Landing page', r'\b(landing page|landing pages|squeeze page|sales page|lead page|lead capture page|one page website|single page website|1 page website)\b'),
    ('SEO', r'\b(seo|search engine optimi[sz]ation|google business profile|gbp|google my business|gmb|google maps|map pack|local search|search ranking)\b'),
    ('Business website', r'\b(website|web design|web designer|web development|web developer|site design|web site|webdesign|redesign)\b'),
    ('Lead generation', r'\b(lead generation|lead gen)\b'),
    ('Digital marketing (adjacent)', r'\b(digital marketing|marketing agency|online marketing|internet marketing|advertising agency|ppc|google ads)\b'),
]
BUYER = r'\b(services?|agency|agencies|company|companies|firm|packages?|pricing|price|prices|cost|costs|charges|rates?|fees?|quote|hire|expert|experts|consultant|consultants|specialist|freelancer|designer|developer|management|manager|for small business|small business|for (contractors|builders|plumbers|roofers|electricians|tradesmen|trades|dentists|lawyers|restaurants|interior designers|photographers|manufacturers|startups|realtors|real estate)|best|top|affordable|cheap|budget|monthly|plans?|near me|outsourc\w*|white label|done for you|professional|custom)\b'
PRICING = r'\b(cost|costs|price|prices|pricing|charges|rates?|fees?|how much|quote|budget|packages?|plans?|monthly)\b'
INDUSTRY = r'\b(contractor|contractors|construction|builders?|roofing|roofers?|plumb\w*|electrician\w*|hvac|landscap\w*|home services?|tradesmen|trades|interior design\w*|architect\w*|photograph\w*|manufactur\w*|industrial|training|coaching|tutor\w*|clinic|dentist\w*|lawyer\w*|law firm|accountant\w*|real estate|realtor\w*|restaurant\w*|salon\w*|cleaning|moving|movers|pest)\b'


def classify_service(k):
    for name, rx in SERVICE_RULES:
        if re.search(rx, k):
            return name
    return 'Other'


def destination(cc, svc, k):
    hub = f'/{cc}'
    if svc == 'Meta ads':
        return '/service/meta-ads' if cc == 'in' else f'{hub} (Meta ads section) + /service/meta-ads'
    if svc == 'Landing page':
        return '/landing-page-development-for-lead-generation'
    if svc == 'SEO':
        if re.search(INDUSTRY, k):
            return '/industries/contractors' if re.search(r'contract|construct|roof|plumb|electric|hvac|landscap|trades|builder|home serv', k) else '/seo-services'
        return '/seo-services' if cc == 'in' else f'{hub} (SEO section) + /seo-services'
    if svc == 'Business website':
        if re.search(r'redesign', k):
            return '/website-redesign-services'
        if cc == 'in' and re.search(PRICING, k):
            return '/how-much-does-a-website-cost-in-india'
        if re.search(r'contract|construct|roof|plumb|electric|hvac|landscap|trades|builder|home serv', k):
            return '/industries/contractors'
        if cc == 'in' and re.search(r'\b(affordable|cheap|low cost|budget)\b', k):
            return '/affordable-website-development'
        return '/website-development' if cc == 'in' else f'{hub} (website section) + /website-development'
    if svc == 'Lead generation':
        return '/landing-page-development-for-lead-generation'
    return 'HOLD — no matching page'


def score(row, svc, k, cc, geo_ok):
    """Editorial opportunity score /100 (NOT a Semrush metric).
    Buyer intent 25 · Business fit 20 · Ranking feasibility 15 · Topical relevance 10 ·
    Demand evidence 10 · Recurring revenue 10 · Implementation effort 5 · Evidence confidence 5."""
    intent = row['intent'] or ''
    if re.search(r'\b(hire|agency|company|services?|packages?|pricing|price|quote|near me|management|consultant|expert|specialist)\b', k):
        bi = 25
    elif 'T' in intent.split() or 'C' in intent.split():
        bi = 20
    elif re.search(PRICING, k):
        bi = 18
    else:
        bi = 8
    core = svc in ('Business website', 'Landing page', 'SEO', 'Meta ads')
    bf = 20 if core else (12 if svc == 'Lead generation' else 6)
    if re.search(r'\b(ecommerce|e-commerce|shopify|wordpress|woocommerce|magento|drupal|enterprise|government|nonprofit|church)\b', k):
        bf = min(bf, 10)
    if re.search(r'\b(white label|reseller|wholesale|for agencies|outsourc\w*)\b', k):
        bf = min(bf, 10)  # agency-to-agency buyers, not the small-business audience
    if svc == 'Meta ads' and re.search(r'\bsocial media\b', k) and not re.search(r'\b(ads|advertising|paid)\b', k):
        bf = min(bf, 12)  # organic social management is not sold; only paid Meta ads
    if re.search(INDUSTRY, k) and core:
        bf = min(bf, 16)  # industry niche: fits only where a matching page exists
    if re.search(r'\b(ai|llm|chatgpt|geo|aeo|gpt)\b', k):
        bf = min(bf, 6)   # public site never says "AI" (owner rule 2026-12-04): HOLD for founder decision
    if re.search(r'\b(hashtags?|limited|ltd|pvt|inc)\b', k):
        bf = min(bf, 4)   # brand or junk phrasing
    if not geo_ok:
        bf = min(bf, 6)
    kd = row['kd']
    rf = 7 if kd is None else (15 if kd < 20 else 12 if kd < 30 else 9 if kd < 40 else 6 if kd < 50 else 3)
    tr = 10 if core else 5
    v = row['vol'] or 0
    de = 10 if v >= 1000 else 8 if v >= 500 else 6 if v >= 200 else 4 if v >= 50 else 2
    rr = 10 if svc in ('SEO', 'Meta ads') else 8 if re.search(r'maintenance|monthly|retainer', k) else 4
    dest = destination(cc, svc, k)
    ie = 5 if not dest.startswith('HOLD') else 1
    ec = 5 if (row['kd'] is not None and row['cpc'] is not None and v) else 3
    return bi + bf + rf + tr + de + rr + ie + ec, dict(bi=bi, bf=bf, rf=rf, tr=tr, de=de, rr=rr, ie=ie, ec=ec)


def priority(sc, svc, excl, geo_ok, vol):
    if excl:
        return 'EXCLUDE'
    if not geo_ok:
        return 'HOLD'
    if svc in ('Other', 'Digital marketing (adjacent)'):
        return 'P3' if sc >= 60 else 'HOLD'
    if sc >= 92 and (vol or 0) >= 50:
        return 'P0'
    if sc >= 84:
        return 'P1'
    if sc >= 70:
        return 'P2'
    return 'P3'


# Offer facts the score cannot see: not one of the four packages, retired offer, or banned public wording.
OFFER_HOLD = [('offer hold: maintenance not a package', r'\bmaintenance\b'),
              ('offer hold: clinic/dental offer retired', r'\b(dental|dentists?|clinics?|medical|healthcare|orthodont\w*|chiropract\w*|med spa|aesthetic)\b'),
              ('offer hold: public site never says AI', r'\b(ai|llm|chatgpt|geo|aeo|gpt)\b')]


def offer_hold(k):
    for name, rx in OFFER_HOLD:
        if re.search(rx, k):
            return name
    return ''


def exclusion(k):
    for name, rx in EXCLUDE_RULES:
        if re.search(rx, k):
            return name
    return ''


def write(name, header, rows):
    with open(os.path.join(BASE, name), 'w', encoding='utf-8', newline='') as f:
        w = csv.writer(f, quoting=csv.QUOTE_ALL)
        w.writerow(header)
        w.writerows(rows)
    print(name, len(rows))


# ---------- Keyword Magic ----------
recs = []
for fn in ['phase3-magic-us.txt', 'phase3-magic-5markets.txt']:
    sec = sections(os.path.join(RAW, fn))
    for key, lines in sec.items():
        m = re.match(r'(kw|ex)_(\w\w)$', key)
        if not m:
            continue
        cc = m.group(2)
        for l in lines:
            p = l.split(';')
            if len(p) < 8:
                continue
            recs.append(dict(cc=cc, seed=p[0], kw=p[1].strip(), intent=p[2].strip(), vol=num(p[3]),
                             kd=num(p[4]), cpc=float(p[5]) if re.match(r'^[\d.]+$', p[5] or '') else None,
                             com=p[6], sf=p[7]))

# Generic vocabulary: tokens seen in keywords of >= 4 of the 6 country databases.
# Rare tokens are usually places or brands (doorway / competitor-brand risk).
_tok_dbs, _tok_n = defaultdict(set), defaultdict(int)
for r in recs:
    for t in re.findall(r'[a-z]+', r['kw'].lower()):
        _tok_dbs[t].add(r['cc']); _tok_n[t] += 1
_ALL_PLACES = '|'.join(v[3:-3] for v in GEO.values()).replace('|near me', '')
GENERIC = {t for t in _tok_dbs if (len(_tok_dbs[t]) >= 3 or _tok_n[t] >= 8) and not re.fullmatch(_ALL_PLACES, t)}
GENERIC_ALLOW = set(('usa us uk canada india dubai uae singapore hyderabad sg emirates america united states kingdom psg grant '
                     'contractor contractors hvac roofing roofer plumber plumbing electrician electrical builders builder tradesmen trades '
                     'remodeling landscaping manufacturing manufacturers industrial photography photographer dental dentist clinic '
                     'experts expert quote quotes manage pages designs designed built professionals consultancy consultants').split())

best = {}
for r in recs:
    key = (r['cc'], r['kw'].lower())
    if key not in best or (r['vol'] or 0) > (best[key]['vol'] or 0):
        best[key] = r
print('magic raw', len(recs), 'unique country-keyword', len(best))

inc_rows, excl_rows, all_scored = [], [], []
for (cc, k), r in sorted(best.items(), key=lambda x: (x[0][0], -(x[1]['vol'] or 0))):
    svc = classify_service(k)
    excl = exclusion(k)
    geo_ok, geo_label = geo_check(cc, k)
    sc, parts = score(r, svc, k, cc, geo_ok)
    pr = priority(sc, svc, excl, geo_ok, r['vol'])
    oh = offer_hold(k)
    if oh and pr != 'EXCLUDE':
        pr, geo_label = 'HOLD', oh + ' | ' + geo_label
    overlap = 'yes' if k in EXISTING else 'no'
    buyer = 'high' if re.search(BUYER, k) and not re.search(r'\b(how to|what|why|examples?|ideas|tips)\b', k) else ('pricing research' if re.search(PRICING, k) else 'low')
    dest = destination(cc, svc, k)
    row = [COUNTRY[cc], cc, r['kw'], k, svc, r['intent'], r['vol'], r['kd'] if r['kd'] is not None else 'unavailable',
           r['cpc'] if r['cpc'] is not None else 'unavailable', r['com'], r['sf'], r['seed'], overlap,
           geo_label,
           dest, buyer, excl or '', sc, '/'.join(f"{a}{b}" for a, b in parts.items()), pr,
           'Semrush Keyword Magic (NoxTools), broad match, Desktop', DATE, 'SEMRUSH ESTIMATE + EDITORIAL SCORE']
    if excl:
        excl_rows.append([COUNTRY[cc], r['kw'], excl, r['vol'], r['seed'], 'SEO topic filter: exclude from content queue', 'Paid: add as negative only if campaigns run on the seed', DATE])
    else:
        all_scored.append(row)
        if overlap == 'no':
            inc_rows.append(row)

H = ['country', 'db', 'keyword', 'normalized_keyword', 'service', 'semrush_intent', 'volume', 'kd', 'cpc_usd', 'competitive_density',
     'serp_features_count', 'seed', 'existing_research_overlap', 'geo_scope', 'recommended_destination', 'buyer_intent', 'exclusion_reason',
     'editorial_score_100', 'score_parts(bi/bf/rf/tr/de/rr/ie/ec)', 'priority', 'source', 'date', 'evidence_class']
write('incremental-keywords.csv', H, inc_rows)
hi = [r for r in inc_rows if r[19] in ('P0', 'P1')]
write('high-intent-keywords.csv', H, sorted(hi, key=lambda r: (-r[17], -(r[6] or 0))))
write('keyword-exclusions.csv', ['country', 'keyword', 'exclusion_reason', 'volume', 'seed', 'seo_decision', 'paid_ads_note', 'date'], excl_rows)

# counts per country / priority for the report
cnt = defaultdict(lambda: defaultdict(int))
for r in inc_rows:
    cnt[r[1]][r[19]] += 1
for cc in cnt:
    print(cc, dict(cnt[cc]))

# ---------- Competitor rankings ("keyword gap") ----------
sec = sections(os.path.join(RAW, 'phase3-gap-serp.txt'))
magic_lookup = {(cc, k): r for (cc, k), r in best.items()}
gap_rows = []
for key, lines in sec.items():
    m = re.match(r'gap_(\w\w)$', key)
    if not m:
        continue
    cc = m.group(1)
    for l in lines:
        p = l.split(';')
        if len(p) < 7:
            continue
        dom, kw, intent, pos, vol, kd, url = p[:7]
        k = kw.strip().lower()
        svc = classify_service(k)
        excl = exclusion(k)
        if svc == 'Other' or excl or k in EXISTING:
            continue
        try:
            posn = int(pos)
        except ValueError:
            continue
        if posn > 20:
            continue
        mg = magic_lookup.get((cc, k))
        geo_ok, geo_label = geo_check(cc, k)
        r = dict(intent=intent, vol=num(vol), kd=num(kd), cpc=mg['cpc'] if mg else None)
        sc, parts = score(r, svc, k, cc, geo_ok)
        label = dom.split('.')[0]
        if label not in ('websites', 'pixel') and label in k.replace(' ', ''):
            continue  # competitor-branded query (full domain label only; generic labels kept)
        gap_rows.append([COUNTRY[cc], kw, k, svc, intent, r['vol'], r['kd'] if r['kd'] is not None else 'unavailable',
                         r['cpc'] if r['cpc'] is not None else 'not captured', mg['com'] if mg else 'not captured', dom, url, posn,
                         'not ranking (reddystack has 6 keywords total)', 'no', destination(cc, svc, k),
                         'high' if re.search(BUYER, k) else 'low', geo_label, sc,
                         'HOLD' if offer_hold(k) else priority(sc, svc, '', geo_ok, r['vol']), 'Semrush Organic Rankings per country DB (Keyword Gap substitute)', DATE, 'SEMRUSH ESTIMATE'])
_seen, _ded = set(), []
for r in sorted(gap_rows, key=lambda r: r[11]):  # keep best competitor position per (country, keyword)
    if (r[0], r[2]) not in _seen:
        _seen.add((r[0], r[2])); _ded.append(r)
gap_rows = sorted(_ded, key=lambda r: (r[0], -r[17], -(r[5] or 0)))
write('keyword-gap.csv', ['country', 'keyword', 'normalized_keyword', 'service', 'intent', 'volume', 'kd', 'cpc_usd', 'competitive_density', 'competitor_domain',
                          'ranking_url', 'competitor_position', 'reddystack_position', 'existing_research_overlap', 'recommended_destination', 'buyer_intent',
                          'geo_check', 'editorial_score_100', 'priority', 'source', 'date', 'evidence_class'], gap_rows)

# ---------- SERP ----------
def page_type(u):
    d = u.split('/')[0]
    if re.search(r'reddit|quora|youtube|facebook|linkedin|pinterest|medium', d):
        return 'forum/social/UGC'
    if re.search(r'clutch|goodfirms|designrush|sortlist|upcity|yelp|trustpilot|expertise|themanifest|bark|upwork|fiverr|99designs|thumbtack|threebestrated|agencyspotter|techbehemoths|semrush\.com/agencies', d):
        return 'directory/marketplace'
    if re.search(r'wix|squarespace|godaddy|canva|hostinger|shopify|webflow|wordpress|hubspot|zapier|semrush|ahrefs|moz|brightlocal|forbes|investopedia|nerdwallet|bankrate|businessnewsdaily|entrepreneur|techradar|uschamber|sba\.gov', d):
        return 'platform/publisher'
    if re.search(r'pric|cost|package|plan', u):
        return 'agency pricing page'
    if u.count('/') <= 1:
        return 'agency homepage'
    return 'agency service page/article'

serp_rows = []
for key, lines in sec.items():
    m = re.match(r'serp_(\w\w)$', key)
    if not m:
        continue
    seen = {}
    for l in lines:
        p = l.split('\t')
        if len(p) < 8 or not p[7].strip():
            continue
        seen[p[1]] = p
    for q, p in seen.items():
        res = [x.strip() for x in p[7].split(' ~ ') if x.strip()]
        types = defaultdict(int)
        for x in res:
            types[page_type(x.split('|')[1])] += 1
        winner = max(types.items(), key=lambda t: t[1])[0] if types else ''
        serp_rows.append([COUNTRY[p[0]], p[0], q, p[2], p[3], p[4], p[6], winner, '; '.join(f'{a}:{b}' for a, b in types.items()),
                          'yes' if 'Local pack' in p[6] else 'no', 'yes' if 'AI Overview' in p[6] else 'no',
                          ' ~ '.join(res), 'Semrush Keyword Overview SERP Analysis (country DB, desktop)', DATE, 'SEMRUSH ESTIMATE'])
write('semrush-serp-analysis.csv', ['country', 'db', 'query', 'volume', 'kd', 'cpc_usd', 'serp_features', 'dominant_page_type', 'page_type_mix', 'local_pack',
                                    'ai_overview', 'top10(pos|url|page_AS|page_ref_domains)', 'source', 'date', 'evidence_class'], serp_rows)

# ---------- AI visibility / domain overview / ads / backlink gap ----------
sec2 = sections(os.path.join(RAW, 'phase3-backlinkgap-ai-ads.txt'))
ai = {}
for l in sec2.get('ai', []):
    p = l.split('\t')
    mm = re.search(r'Mentions (\d[\d.,K]*) .*?Citations (\d[\d.,K]*) .*?Cited Pages (\d[\d.,K]*)', p[1])
    if mm:
        llm = re.findall(r'(ChatGPT|AI Overview|AI Mode|Gemini) ([\d.]+%) (\d+)', p[1])
        ctry = re.findall(r'\b([A-Z]{2}|Other) ([\d.]+%) (\d+)', p[1].split('Mentions by Country')[-1])
        ai[p[0]] = [p[0], mm.group(1), mm.group(2), mm.group(3), '; '.join(f'{a} {c}' for a, b, c in llm), '; '.join(f'{a} {c}' for a, b, c in ctry),
                    p[2] if len(p) > 2 else '', 'Semrush AI Visibility Overview (Worldwide, all AI platforms, Dec 12 2026)', DATE, 'SEMRUSH ESTIMATE']
ai['reddystack.com'] = ['reddystack.com', '0', '0', '0', 'ChatGPT 0; AI Overview 0; AI Mode 0; Gemini 0', '', '', 'Semrush Domain Overview AI section, Dec 13 2026', DATE, 'SEMRUSH ESTIMATE']
write('ai-visibility.csv', ['domain', 'ai_mentions', 'ai_citations', 'cited_pages', 'mentions_by_llm', 'mentions_by_country', 'semrush_suggested_ai_competitors',
                            'source', 'date', 'evidence_class'], list(ai.values()))

ad_rows = []
for l in sec2.get('ads', []):
    p = l.split('\t')
    if len(p) < 3:
        continue
    body = p[2]
    if 'NO ADS SECTION' in body:
        ad_rows.append([COUNTRY.get(p[0], p[0]), p[1], 'none recorded', '', 'Semrush Keyword Overview showed no Ad Copies section', DATE, 'SEMRUSH ESTIMATE'])
        continue
    parts = [x.strip() for x in body.split(' | ')]
    doms = sorted(set(x for x in parts if re.match(r'^[a-z0-9.-]+\.[a-z]{2,}$', x)))
    ad_rows.append([COUNTRY.get(p[0], p[0]), p[1], ', '.join(doms), ' | '.join(parts)[:1500], 'Semrush Keyword Overview → Ad Copies', DATE, 'SEMRUSH ESTIMATE'])
write('competitor-advertising.csv', ['country', 'keyword', 'advertiser_domains', 'ad_copy_text(raw, truncated)', 'source', 'date', 'evidence_class'], ad_rows)

# backlink gap: parse merged blocks with a regex over the whole text
bl = defaultdict(dict)
rx = re.compile(r'([a-z0-9][a-z0-9.-]*\.[a-z]{2,})(?:;| )(?:([A-Z][A-Za-z &,-]+?)(?:;| ))?(\d{1,3}) ([\d.]+[KMB]?|n/a) (\d)/5 (\d+) (\d+) (\d+) (\d+) (\d+)')
for l in sec2.get('bgap', []):
    grp = l.split(';')[0]
    for m in rx.finditer(l[len(grp) + 1:]):
        d = m.group(1)
        rec = bl[d]
        rec.setdefault('groups', set()).add(grp.split('-by')[0])
        rec['cat'] = m.group(2) or rec.get('cat', '')
        rec['as'] = int(m.group(3)); rec['visits'] = m.group(4)
        rec['matches'] = max(rec.get('matches', 0), int(m.group(5)))
        rec.setdefault('links', {})[grp.split('-by')[0]] = '/'.join(m.group(i) for i in range(7, 11))
SPAM = r'(sitelike|siteprice|robuta|blinks|gigzman|knows\.monster|tunca|ycm\.info|bye\.fyi|cheapsmm|\.sbs$|\.monster$|\.shop$|\.site$|\.xyz$|\.top$|\.online$|\.info$|webrank|websiteoutlook|statshow|sitelinks|domain|whois|seo-?(tool|check)|hypestat|siteindices|ipaddress|similarsites|sitesimilar|traffic|worth|valuation|rank|alexa|backlink|linkdir|directory\d|bookmark|ping)'
BIG = r'^(apple|google|bing|yahoo|pinterest|wikipedia|medium|amazonaws|godaddy|wix|wordpress|shopify|semrush|linktr|substack|behance|mozilla|goodreads|uol\.com|terra\.com|estadao|indeed|iheart|mirror|express|businessinsider|google\.\w+|tn\.gov|youtube|facebook|twitter|x\.com|instagram|linkedin|github|adobe|microsoft)'
GROUPNAME = {'offshore-in': 'alakmalak.com, codingclave.com, himalayanitsolutions.com, prateeksha.com',
             'west-local': 'websites.ca, webpopdesign.com, hedgehogdigital.co.uk, enleaf.com',
             'asia-me': 'verzdesign.com, digitalmarketingagency.sg, digitalgravity.ae, sociolabs.in'}
bl_rows = []
for d, r in sorted(bl.items(), key=lambda x: (-x[1].get('matches', 0), -x[1].get('as', 0))):
    q = 'spam/scraper pattern' if re.search(SPAM, d) else ('platform/mega-site (profile or UGC link only)' if re.search(BIG, d) else 'review manually')
    bl_rows.append([d, r.get('cat', ''), r.get('as'), r.get('visits'), r.get('matches'), ' | '.join(sorted(r['groups'])),
                    ' | '.join(f"{g}: {GROUPNAME[g]} = {v}" for g, v in r['links'].items()), q,
                    'Semrush Backlink Gap (reddystack.com vs group), top 100 by matches and by AS', DATE, 'SEMRUSH ESTIMATE'])
write('backlink-analysis.csv', ['referring_domain', 'category', 'authority_score', 'monthly_visits', 'max_competitor_matches(of 5 incl. reddystack)', 'competitor_groups',
                                'links_per_competitor(in group order)', 'quality_screen', 'source', 'date', 'evidence_class'], bl_rows)
