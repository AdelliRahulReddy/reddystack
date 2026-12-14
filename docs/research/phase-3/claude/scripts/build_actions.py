"""prioritized-actions.csv: consolidated, evidence-linked actions (editorial). Nothing here is implemented."""
import csv, os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = [
 # id, phase, action, urls, evidence, impact, effort, priority, owner, founder_decision
 ('A01','3A','Rewrite title/meta of the India website cost guide for the 0-click, 188-impression query set; add a price table that matches /in prices','/how-much-does-a-website-cost-in-india','GSC 188 impr, pos 12.1, 0 clicks; Semrush: website cost in india 480/KD19, website charges in india 480/KD21 (rank 43)','High','S','P0','Claude','No'),
 ('A02','3A','Add only the missing buyer wording: "seo packages" (/us, /uk, /ae), "small business seo" (/us, /uk), "facebook ads management" beside "Meta ads management" (all but /us); keep /uk "Web Design Packages" title','/us, /uk, /ca, /ae','VERIFIED LIVE hub text 14 Dec; US small business seo packages 1.6K/KD3; US web design and seo packages 1.0K/KD12; CA facebook ad management 260/KD9','High','M','P0','Claude','Approve copy'),
 ('A03','3A','Strengthen /seo-services and /service/seo-local-seo with a monthly deliverables list, reporting sample and honest timelines','/seo-services, /service/seo-local-seo','local seo services US 27.1K/KD27, UK 5.4K/KD16, CA 2.4K/KD23; 41/56 sampled SERPs show an AI Overview','High','M','P0','Claude','No (no resubmission of /seo-services)'),
 ('A04','3A','Add fee vs ad-spend explanation, minimum spend and creative cadence to /service/meta-ads; link from each hub','/service/meta-ads','UK facebook ads agency 2.9K/KD22; US meta ads management agency 110/KD7; competitor Meta prices rarely published (competitors.csv)','High','S','P0','Claude','Confirm minimum ad spend'),
 ('A05','3A','Fix founder name to one form across /contact, /about, /llms.txt (after confirmation)','/contact, /about/rahul-reddy-adelli, /llms.txt','Three variants observed live (business-citations.csv)','Medium','S','P0','Claude','Confirm name order'),
 ('A06','3B','Map P0/P1 incremental keywords to hub sections and existing service pages (no new country service pages)','hubs + service pages','incremental-keywords.csv: 177 P0, 590 P1','High','M','P1','Codex then Claude','No'),
 ('A07','3B','Keep country service routes switched off; do not create six near-identical /{cc}/{service} pages','/{cc}/{service} (404 live)','VERIFIED LIVE: 8 sampled URLs 404 + noindex; source gate in MarketConfig','Risk avoided','-','P1','Codex','Confirm policy'),
 ('A08','3C','Turn the two real portfolio projects into short commercial case studies (problem, what was built, measurable outcome only if verified)','/portfolio/kalyamram, /portfolio/reelsxpress','Competitors show 79-249 reviews (digitalmarketingagency.sg, mediaone); ReddyStack shows none','High','M','P1','Founder + Claude','Approve client names and any numbers'),
 ('A09','3C','Ask 3-5 real clients for Google/Clutch reviews','Clutch, GBP (if eligible)','Clutch profile has 0 reviews','High','S','P0','Founder','Yes'),
 ('A10','3D','Publish one global "how much does a website cost" guide with market sections (US, UK, CA, AE, SG) instead of country copies','new /website-cost (proposed)','US 2.9K/KD41; UK 1.3K/KD5; CA website design cost 170/KD25; AE website cost in dubai 30','Medium','M','P1','Claude','Approve new URL'),
 ('A11','3D','Original pricing study from the 57-competitor price capture (method + anonymised ranges)','new blog post','competitors.csv published_pricing column','Medium','M','P2','Claude','Approve publishing competitor price ranges'),
 ('A12','3E','Correct Clutch profile: remove "AI" wording, add price band, name, services','clutch.co/profile/reddystack','business-citations.csv','Medium','S','P0','Founder','Yes (external profile)'),
 ('A13','3E','Owner checks GoodFirms profile phone (ending 2577 flagged earlier; unverified due to 403)','goodfirms.co','business-citations.csv','Medium','S','P1','Founder','Yes'),
 ('A14','3E','Create free listings: DesignRush, Crunchbase, TechBehemoths, Techreviewer, LinkedIn company page','see backlink-prospects.csv','Each links 3-4 of 4 competitors in a Backlink Gap group','Medium','S','P1','Founder (Claude drafts copy)','Yes'),
 ('A15','3E','Do NOT disavow the spam links; monitor only','-','~210/271 backlinks carry link-selling anchors; unsolicited; Google ignores most such links','Risk avoided','-','P1','Codex','No'),
 ('A16','3E','Google Business Profile only if eligible (real address or service-area business with hidden address)','GBP','22/56 sampled SERPs show a local pack','High (IN)','S','P1','Founder','Yes (eligibility)'),
 ('A17','3F','Make the four packages, prices and founder entity consistent across site, llms.txt, Clutch, LinkedIn','site + profiles','AI visibility 0 mentions; competitors 9-169 mentions','Medium','S','P1','Claude + Founder','Name order'),
 ('A18','3F','Run the 60 proposed AI prompts manually once per quarter (logged out, record date/region)','ai-prompts.csv','Not tested in Phase 3','Measurement','S','P2','Founder or Codex','No'),
 ('A19','3G','Verify existing enquiry attribution (country, package, source page, UTM), then add a monthly per-hub lead report','/contact, hubs','GSC: 16 clicks / 3 months; attribution reported built in recent commits (verify); conversion data not reviewed','High','M','P0','Claude','No'),
 ('A20','3G','Add a short "what happens after you enquire" block and response-time promise on hubs and /contact','hubs, /contact','Competitors use free audits/consultations as CTA (competitors.csv conversion_strategy)','Medium','S','P1','Claude','Approve promise'),
 ('A21','3G','Test a small Meta ads campaign for ReddyStack itself in India only after tracking is live','-','Ad copies show competitors bid on local seo services (BrightLocal $499-$1,299/mo)','Medium','M','P2','Founder','Yes (spend)'),
 ('A22','3B','HOLD website maintenance keywords until maintenance is offered as a quote item (enforced in scorer)','-','CA website maintenance services 1.3K/KD19; SG website maintenance cost 1.0K/KD28','Medium','-','HOLD','Founder','Yes'),
 ('A23','3B','HOLD dental/medical SEO terms; clinic offer is retired (enforced in scorer)','/industries/dentists','CA dental seo agency 480/KD10','Low','-','HOLD','Founder','Yes'),
 ('A24','3B','HOLD all "AI SEO"/"LLM SEO" terms (public site never says AI) (enforced in scorer)','-','ai seo services IN 1.9K','Low','-','HOLD','Founder','Yes'),
]
with open(os.path.join(B, 'prioritized-actions.csv'), 'w', encoding='utf-8', newline='') as f:
    w = csv.writer(f, quoting=csv.QUOTE_ALL)
    w.writerow(['id', 'phase', 'action', 'urls', 'evidence', 'expected_impact', 'effort(S/M/L)', 'priority', 'owner', 'founder_decision', 'evidence_class', 'status'])
    for a in A:
        w.writerow(list(a) + ['EDITORIAL ASSESSMENT based on SEMRUSH ESTIMATE / SEARCH CONSOLE OBSERVATION / VERIFIED LIVE (see evidence)', 'PROPOSED - not implemented'])
print(len(A))
