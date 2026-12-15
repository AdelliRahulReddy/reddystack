# Studio Phase 4 authority plan

Prepared 2026-12-15. Internal. **Nothing here has been sent, submitted, posted, created or changed.** Every action needs the founder's word and his own login. No paid links, no automated submissions, no PBNs, no fake reviews, no disavow.

Labels: **MEASURED** (read from a tool on a stated date), **ESTIMATED** (Semrush or other model), **PROPOSED** (a choice, not a result), **REQUIRES FOUNDER APPROVAL**. If a fact is missing it says "not available" or "unverified". It is never filled in.

Sources (all saved, none refreshed today): `docs/research/phase-3/claude/` (`backlink-analysis.csv`, `backlink-prospects.csv`, `business-citations.csv`, `directory-prospects-web.csv`, `competitors*.csv`, `raw/semrush-bulk-backlinks-2026-12-14.csv`), `docs/STUDIO-GROWTH-INTELLIGENCE-PHASE-3.md` 07, `docs/STUDIO-CONTENT-AND-AUTHORITY-PLAN.md`, `docs/STUDIO-PHASE-4-GROWTH-BASELINE.md`. The live refresh on 15 Dec failed on access (`docs/research/phase-4/live/access-log.md`), so every Semrush figure is from 13-14 Dec.

Facts used in drafts: ReddyStack Studio, founder Rahul Reddy Adelli, remote from Hyderabad, India, +91 70327 84208, rahul@reddystack.com, https://www.reddystack.com, four packages, everything else a custom quote. Profiles in `siteConfig.ts`: LinkedIn `linkedin.com/in/rahulreddyadelli` (not located by the Phase 3 check, see section 5), GitHub `AdelliRahulReddy`, Instagram `reddy.stack`, X `reddystack`, Telegram `reddy_stack`.

## 1. Existing referring domains audit (ESTIMATED)

| Item | Value | Source |
|---|---|---|
| Authority Score | 2 | Semrush, 13-14 Dec |
| Backlinks / referring domains | 271 / 224 | same |
| Referring domains with AS 0-10 | 220 of 224 | same |
| TLDs | .com 82, .shop 52, .site 25 (rest not saved) | same |
| Follow / nofollow | 202 / 69 | same |
| Links to the bare root | 218 domains | same |
| Link-selling anchors | about 210 of 271 | same |
| Semrush network graph | flagged "Suspicious" | same |

**Not available:** the per-domain list of the 224 (domain, anchor, first seen, target URL). Only aggregates were saved. Nothing below names an individual spam domain as "ours", because the saved evidence cannot.

### 1.1 Anchors seen (ESTIMATED)

| Anchor (as saved, truncated by Semrush) | Count | Reading |
|---|---:|---|
| "high quality white hat seo links..." | 99 | Link-seller spam. Unsolicited |
| "high quality dofollow backlinks da 50 pa 40 premium pbn network..." | 91 | Link-seller spam. Unsolicited |
| "reddystack.com" | 44 | Bare-URL anchor. Mixed: may include real mentions and scrapers. Not individually checked |
| "thanks to reddystack.com niche edits..." | 20 | Link-seller spam |
| "reddystack: facebook ads not converting (funnel diagnostic..." | 1 | The one anchor that looks like a genuine citation. Source domain not saved |

### 1.2 Assessment (PROPOSED)

- The profile is mostly spam written about the site, not by it. Nothing in the repo shows the founder bought links. **Confirm with the founder: did he or any past freelancer buy links or "niche edits"?** (Question 3 in section 9.)
- Low authority alone is not harm. Three direct small-studio competitors sit at AS 2 to 8 as well (aydigitaltech.com 2, weblet.in 2, ibact.digital 8), per the competitor files.
- **Action: monitor, do not disavow** (rule A15 in the Phase 3 plan). Re-check monthly: referring-domain count, share of spam anchors, and any Search Console Manual actions or Security issues message. Disavow becomes a founder decision only if a manual action names unnatural links.
- To close the data gap, ask the founder to export the Semrush "Backlink Audit" or "Referring domains" CSV for reddystack.com from his own access and save it under `docs/research/phase-4/`. Needs Semrush access (the 15 Dec attempt was blocked at the NoxTools sign-in).
- Find the one genuine anchor's source in that export. A real citation of the Meta-ads article is worth a thank-you note and a look at who wrote it (section 4, row 14).

## 2. Competitor referring domains (ESTIMATED)

Source: `raw/semrush-bulk-backlinks-2026-12-14.csv` (Bulk Analysis) and the 309-domain gap list in `backlink-analysis.csv` (domains that link to competitors but not to reddystack.com).

| Competitor | AS | Referring domains | Note |
|---|---:|---:|---|
| reddystack.com | 2 | 224 | Mostly spam |
| aydigitaltech.com (closest India rival) | 2 | 52 | Fewer, similar authority |
| weblet.in | 2 | 120 | |
| ibact.digital | 8 | 226 | |
| sociolabs.in | 30 | 875 | Asia/ME group |
| digitalmarketingagency.sg | 25 | 1,000 | |
| verzdesign.com | 36 | 4,700 | |
| websites.ca | 42 | not saved here | Highest in the sample |
| profiletree | 41 | 16,900 | |

Gap list screen (EDITORIAL ASSESSMENT, automated heuristic, not reviewed line by line): 309 domains. 227 "review manually", 69 "platform/mega-site (profile or UGC link only)", 13 "spam/scraper pattern". The heuristic is crude. It tags `seranking.com` and `marinetraffic.com` as spam, so treat the 13 as a hint, not a verdict. 23 domains link to 4 of 5 sites in the comparison. Most of those are off-topic or low-trust (apsense.com, linkcentre.com, tntcode.com, funadvice.com, drjack.world, toplist.co.in). Skip them. Do not chase a competitor link because it exists.

What the gap shows that is usable: competitors earn their links mostly from **agency directories** (DesignRush AS 60, TechBehemoths 44, TopDevelopers 38, SelectedFirms 41, Techreviewer 41, Semfirms 31), **portfolio and design showcases** (Behance, Awwwards 64, CSS Light, Design Nominees), **startup and tech media** (YourStory 58, Product Hunt 51, Hashnode 43, dev.to 70), and **publishing platforms**. Only the directories and portfolio platforms fit a founder-led studio with no clients to cite.

## 3. Source types that fit (PROPOSED)

| Type | Fit | Rule |
|---|---|---|
| Genuine B2B directories (Clutch, GoodFirms, DesignRush, TechBehemoths, Techreviewer) | Good. Free basic listings. Buyers browse them | One listing per platform. Same text everywhere. No paid tiers, no sponsorship, no "reviews" the founder did not earn |
| Entity anchors (LinkedIn company page, Crunchbase) | Good for brand identity. Brand query sits at position 8.3 today (HISTORICAL-GSC-A) | Free. Real Hyderabad location only |
| Portfolio showcases (Behance) | Medium. Only real projects, labelled as the site labels them | ReelsXpress booking platform = client work. KalyamRam and the others = own projects or demos. Never blur |
| Design and developer communities (dev.to, Hashnode, Indie Hackers, Designer-focused Slack/Discord, r/webdev style forums) | Medium for reach, low for link value (often nofollow). Fits ReddyStack **Builders** more than Studio | Answer questions first. Link only when the page answers it. No drive-by posting. Respect each community's self-promotion rule |
| Partners (hosting and domain resellers, photographers, video producers, accountants, CA firms, business consultants, co-working spaces) | Best source of real customers; a "partners" or "recommended by" mention is a bonus | Referral by choice, no payment for the link. See customer acquisition doc |
| Founder interviews and podcasts (small-business and Indian-startup shows, local Hyderabad founder communities) | Real earned links and trust | Founder has no results to quote. Interview angle: transparent published prices and how a solo studio works. Needs founder approval per pitch |
| Publications and newsletters (small-business, India SMB, freelancer newsletters) | High value, high effort | Pitch only a real asset: the pricing study (planned article 2) once published and approved |
| Resource pages ("website cost guides", "local SEO tools for small business", "Meta ads checklist" lists) | Good, once a guide is worth listing | Ask the page owner whether the guide is useful for readers. Never ask for a link in exchange for anything |
| Skip: PBNs, link sellers, bulk directories, "guest post" sellers, review-for-review swaps, link exchanges, paid roundups, topseos.com and 10seos.com (pay-to-rank) | Not allowed | Rule 3 of `RULES.md` and the Phase 3 principles |

## 4. Qualified opportunity table (PROPOSED, REQUIRES FOUNDER APPROVAL for every row)

Columns: Destination URL = "verified" only where the saved evidence fetched it; otherwise "unverified". Evidence = file and date. Risk = Low / Medium / High. Priority 1 first. Evidence class for authority numbers: ESTIMATED (Semrush).

| # | Website | Destination URL (verification) | Relevance | Country / audience | Page to link | Approach | Cost | Risk | Evidence | Pri |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | clutch.co | https://clutch.co/profile/reddystack (verified: profile exists, fetched 14 Dec) | High: B2B studio directory | Global, India listings | `/` | Founder logs in and corrects: name ReddyStack, drop "AI UGC-style videos", list the four packages, add starting price and phone, founder name per decision | Basic free. Verified USD 499/yr is not recommended | Low | `business-citations.csv` Clutch row | 1 |
| 2 | goodfirms.co | https://www.goodfirms.co/company/reddystack (unverified: HTTP 403, search found none) | High | Global | `/` | Founder searches manually and logs in. If a profile exists, set phone to +91 70327 84208 (an earlier check noted a phone ending 2577, unconfirmed). If none exists, decide whether to create one | Free basic | Low | Citations row "blocked-403 plus search-no-results" | 1 |
| 3 | linkedin.com company page | https://www.linkedin.com/company/reddystack (verified 404 on 14 Dec, so no page) | High: entity anchor | All | `/`, `/about/rahul-reddy-adelli` | Founder creates page from his own account with the approved description. Founder profile: confirm `linkedin.com/in/rahulreddyadelli` is his real URL (research could not locate it) | Free | Low | Citations rows LinkedIn | 1 |
| 4 | designrush.com | https://www.designrush.com/submit/agency (submit link seen on homepage; free terms unconfirmed) | High | US, UK, AE | `/` | Founder reads the terms, submits only if free. Skip sponsorship | Unknown, probably free basic | Low to Medium (pay-to-rank sections) | Prospects rank 2, AS 60, 3 of 4 competitors | 2 |
| 5 | techbehemoths.com | Unverified (site returned 403) | High | All, Asia/ME | `/` | Create free profile with the four packages | Free basic (verify) | Low | Prospects rank 4, AS 44 | 2 |
| 6 | techreviewer.co | Unverified | Medium | US, India | `/` | Free profile | Free basic (verify) | Low | Prospects rank 5, AS 41 | 3 |
| 7 | crunchbase.com | https://www.crunchbase.com/add-new (create-profile link seen) | Medium: entity data, often nofollow | Global | `/` | Basic organisation profile, Hyderabad | Free basic | Low | Prospects rank 3, AS 75 | 3 |
| 8 | behance.net | Unverified | Medium | Global | `/portfolio/...` (KalyamRam, ReelsXpress) | Real project boards, labelled client work vs own project. Founder must have the client's consent for ReelsXpress | Free | Low | Prospects rank 9, AS 82 | 3 |
| 9 | sulekha.com | https://www.sulekha.com/list-your-business (verified fetch) | Low | India, needs +91 mobile | `/in` | Free listing only. Do not buy leads | Free listing, paid leads | Low | Directory file | 4 |
| 10 | Own pricing study, pitched to small-business newsletters and editors | Unverified: no pitch list exists. The study is not published yet | High | All six markets | Study page (planned article 2) | Build a named list of 10 editors after the study is live (section 7 draft B) | Free | Low | Authority plan item 10 | 3 (after study) |
| 11 | medium.com, hashnode.dev, dev.to | Unverified | Medium (mostly nofollow) | Global, developers | Study or guide, canonical to reddystack.com | Republish only original work with a canonical tag. Founder posts from his own account | Free | Low | Prospects rank 18 | 4 |
| 12 | Indian-startup and freelancer podcasts or newsletters (names to be chosen by founder) | Unverified: none identified in saved evidence | Medium | India | `/about/rahul-reddy-adelli`, `/pricing` | Founder lists 5 shows he already follows; pitch draft D | Free | Low | PROPOSED, no saved evidence of specific shows | 4 |
| 13 | Partner referral pages: local hosting, domain, photography, accountant, co-working (names from founder's network) | Unverified: none identified in saved evidence | High for real customers | Hyderabad, India | `/website-and-seo-services-hyderabad`, `/in` | Personal introduction (customer acquisition doc, referral templates). A mention on their site is a bonus, never a condition | Free | Low | `STUDIO-LAUNCH-MARKETING-PLAN.md` section 12 | 2 |
| 14 | The source of the one genuine anchor ("reddystack: facebook ads not converting...") | Not available. Source domain not saved | High if real | Unknown | `/blog/meta-ads/facebook-ads-not-converting` | Identify from the Semrush export, then thank them | Free | Low | Phase 3 section 07 | 2 |
| 15 | provenexpert.com | Unverified | Low until real reviews exist | UK, EU, AE | `/` | Only after a real client chooses to review | Free tier (verify) | Low | Prospects rank 8 | 5 |
| 16 | Google Business Profile | n/a | High for India local, but not eligible today | India | `/in` | Hold. Founder confirms in-person service and a verifiable Hyderabad address first | Free | High if rules broken | `BUSINESS_PROFILE.md`; Google guideline fetched 14 Dec | Hold |
| 17 | getlisteduae.com, freelistingindia.in | Unverified | Low | AE, IN | `/ae`, `/in` | Optional. List only as an India-based studio serving UAE clients. No UAE address | Free (verify) | Medium (implies local presence) | Prospects 13, 14 | 5 |
| 18 | producthunt.com | Unverified | Low | Global | `/calculator` | Only for a genuine launch of the cost calculator; founder decides | Free | Low | Prospects rank 17 | 5 |
| Hold | topseos.com, 10seos.com, topdevelopers.co, superbcompanies.com, semfirms.com, vendry.io | Unverified | Pay-to-rank or unclear | | | Do not pursue unless a free inclusion route is confirmed in writing | Likely paid | Medium | Prospects ranks 6, 10, 11, 12, 20 | Hold |

Skip entirely: the 69 platform/mega-site domains (profile or UGC link only), the 13 spam-pattern domains, and the off-topic "review manually" domains. Shopify, Webflow and Google Partners programs do not fit (stack is Next.js; Google Ads is not sold).

**Realistic expectation (PROPOSED, not a forecast):** a handful of relevant referring domains in 90 days is a good result for a one-person studio with no clients to cite. The KPI is "new relevant referring domains" counted only when the source is real, on-topic and unpaid (`docs/STUDIO-PHASE-4-MEASUREMENT.md`).

## 5. Discrepancy review (from saved evidence, checked 14 Dec; nothing re-fetched today)

| Item | What the evidence says | Status | Correction (PROPOSED) | Who |
|---|---|---|---|---|
| Business name | Site and schema: "ReddyStack". Clutch shows "Reddystack". `BUSINESS_PROFILE.md` and `AI_SEO_PLAYBOOK.md` use "Reddystack". Instagram display name "ReddyStack \| Digital Marketing" | Inconsistent | Use "ReddyStack" (Studio name "ReddyStack Studio" in long text). Fix Clutch, Instagram display name, and the two stale docs | Founder (listings); engineer (docs) |
| Founder name | /contact and `llms.txt` say "Rahul Reddy". /about and schema say "Rahul Reddy Adelli". Clutch says "Rahul Reddy Adelli (solo founder)" | Inconsistent on the owner's own pages | Founder picks one canonical form. Suggested: "Rahul Reddy Adelli" in full, "Rahul" in running text | Founder, then engineer |
| Phone | Site: +91 70327 84208. Clutch: not listed. GoodFirms: an earlier check noted a phone ending 2577, **not confirmed or cleared** (403) | GoodFirms unverified | Founder checks GoodFirms login. Add the site phone to Clutch if he wants it public | Founder |
| URL | Site canonical `https://www.reddystack.com`. Clutch links "reddystack.com" via profile. Bare-domain redirect not tested locally | Probably fine, unverified | Use `https://www.reddystack.com` in every new listing | Founder |
| Service descriptions | Clutch lists Google Ads, "AI UGC-style videos", ad creatives. Public site sells four packages and never says "AI". `BUSINESS_PROFILE.md` is stale (Google Ads, AI UGC, "Reddystack") | Mismatch | Use the approved description (section 7). Do not copy `BUSINESS_PROFILE.md` text into any listing | Founder; engineer for the doc |
| Pricing | Clutch: "Undisclosed". Site publishes prices | Mismatch | Add "India from INR 5,999" or leave undisclosed. Founder decides what to show | Founder |
| Reviews | Clutch 0 reviews. Instagram 9 followers | Accurate. No reviews anywhere | Do not display, imply or buy reviews | n/a |
| Location | Hyderabad, India, no street address. GBP on hold | Consistent | Keep "Hyderabad, India, remote" | n/a |
| LinkedIn | Schema links `linkedin.com/in/rahulreddyadelli`. Phase 3 could not locate it. No company page (404) | Unverified | Founder confirms URL or tells engineer to remove it from schema | Founder |
| Founded date | Clutch says "Founded April 2026" | Unverified against founder | Founder confirms. Do not repeat "years of experience" anywhere | Founder |

Not checked (blocked or unreachable): Facebook page, Bing Places, Sortlist, The Manifest, UpCity, Justdial, IndiaMART. "Not found" on a blocked site is not proof of absence.

## 6. Approved description (reuse from the content plan; PROPOSED, unpublished)

Short (about 160 characters):

> ReddyStack Studio is a founder-led digital studio in Hyderabad, India. Rahul Reddy Adelli builds websites and runs local SEO and Meta ads for small businesses.

Long: use section 10 of `docs/STUDIO-CONTENT-AND-AUTHORITY-PLAN.md` unchanged. Re-check prices on the live pages before each use. No "agency", team, office, award, rating, review, client count, results or years claim. No "AI".

## 7. Outreach drafts (NOT SENT; founder edits, approves and sends from his own account)

Every draft is honest about who is writing and what is asked. None offers payment, a swap, or anything in exchange for a link.

**A. Directory support, correcting a listing** (reuse of Authority plan template A)

> Subject: Please update the ReddyStack profile
> Hello, I run ReddyStack Studio and I am the owner of the listing on your site. Please update: name "ReddyStack", phone +91 70327 84208, services "websites, local SEO and Meta ads management", location "Hyderabad, India". Description: [approved short description]. Thank you.
> Rahul Reddy Adelli, ReddyStack Studio, https://www.reddystack.com

**B. Pricing study to an editor or newsletter writer** (only after the study is live and approved)

> Subject: What small studios publish for website, SEO and Meta ads prices
> Hello [name], I compared the published prices of small web studios in India, the UAE, the US, the UK, Canada and Singapore. Most publish none. The ranges and the method are here: [URL]. If it is useful to your readers you are welcome to link to it, and I can answer questions about how I collected it. If it is not a fit, no problem.
> Rahul Reddy Adelli, Hyderabad

**C. Resource-page owner** (a page that lists guides on a topic ours answers)

> Subject: A guide for your [topic] page
> Hello [name], I saw your page "[title]" at [URL]. I wrote a plain guide on [topic], with the actual prices a small business pays in India: [guide URL]. If you think it helps your readers it could sit next to the others you list. I understand if it is not a fit.
> Rahul

**D. Podcast or interview pitch**

> Subject: Guest idea: how a one-person studio prices websites in public
> Hello [host], I am Rahul, a solo web developer in Hyderabad who publishes fixed prices for websites, local SEO and Meta ads in six currencies. I can talk about why most studios hide prices, what a small business should ask before paying for a website, and how I scope a project. I have no big client stories to sell. I would keep it practical. A sample of my work and prices: https://www.reddystack.com. Happy to send questions or a short outline.
> Rahul Reddy Adelli

**E. Referral partner introduction** (hosting reseller, accountant, photographer, co-working space)

> Hi [name], I build websites and run local SEO and Meta ads for small businesses from Hyderabad. Some of your customers may need a website and not know who to ask. I would be glad to be a name you can pass on, and I will do the same for your services. Nothing is expected either way. Prices are public here: https://www.reddystack.com/in. Can I send you a short note you can forward?
> Rahul, +91 70327 84208

**F. Thank-you to a genuine linker** (once identified)

> Hello [name], thank you for linking to my guide on [topic] on [page]. It is appreciated. If a reader question comes up that I can answer, write to me anytime.
> Rahul

**G. Review request to a real client** (founder sends personally; no incentive; only if the client has actually paid and been delivered to)

> Hi [first name], thank you for working with me on [project]. If you are happy to, a short honest review on [Clutch/Google] would help other business owners. It takes about three minutes: [link]. Any feedback, good or critical, is welcome.
> Rahul

## 8. Exact founder approvals needed (REQUIRES FOUNDER APPROVAL)

| # | Approval | Why now |
|---|---|---|
| 1 | One canonical founder name ("Rahul Reddy Adelli" suggested) and confirmation that `linkedin.com/in/rahulreddyadelli` is his profile | Every listing and schema depend on it |
| 2 | Edit Clutch (name, remove "AI" wording, four packages, optional price and phone) and check GoodFirms from his own login | Highest value, lowest risk fixes |
| 3 | Create the LinkedIn company page from his account | Brand entity is weak (brand query position 8.3) |
| 4 | Create free profiles at DesignRush, TechBehemoths, Techreviewer, Crunchbase, each only after he reads the terms | Free basic listings only; no paid tier, no sponsorship |
| 5 | Confirm in writing that he never bought links or "niche edits", and decide the stance on the spam profile: monitor, no disavow | Answers how to read the 224 domains |
| 6 | Export the Semrush referring-domains list and save it in the repo research folder | Audit is aggregate-only without it |
| 7 | Consent from the ReelsXpress client before it appears on Behance or any new listing | Client work needs the client's agreement |
| 8 | Approve each outreach draft and each named recipient before it is sent | None is sent without him |
| 9 | Decide whether to display starting prices on Clutch | Site is public on price; Clutch says Undisclosed |
| 10 | Google Business Profile stays on hold unless he confirms in-person service and a verifiable Hyderabad address | Misrepresenting location risks suspension |

Not recommended without a separate decision: Clutch Verified (USD 499/yr), any sponsorship, paid leads (Sulekha), any paid placement.

## 9. Open questions for the founder

1. Which listing logins exist (Clutch, GoodFirms, LinkedIn personal, Crunchbase)?
2. Does GoodFirms have a ReddyStack profile? What phone does it show?
3. Did he or a freelancer ever buy backlinks, niche edits or "SEO packages" for reddystack.com?
4. Which podcasts, newsletters, communities and local founder groups does he already follow or belong to? Named, so pitches are real.
5. Which existing contacts (hosting, domain, photography, accounting, co-working) could refer small businesses?
6. Is the ReelsXpress client willing to be named and linked in a case study?

## 10. Rules recap

No paid links. No automated or bulk submissions. No PBNs, link exchanges or swaps. No fake or incentivised reviews. No disavow on toxicity labels. Same name, phone, email, location and description everywhere. Free, relevant, honest sources only. Report only links that exist and are checked, with a date.
