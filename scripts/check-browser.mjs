import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';

// Uses the installed agent-browser CLI; no browser dependency is added to the application.
const browser = process.env.AGENT_BROWSER_BIN || (process.platform === 'win32'
  ? join(process.env.APPDATA, 'npm/node_modules/agent-browser/bin/agent-browser-win32-x64.exe') : 'agent-browser');
const base = process.env.SEO_CHECK_BASE || 'http://localhost:3187';
const run = (...args) => {
  const result = JSON.parse(execFileSync(browser, ['--session', 'reddystack-regression', '--json', ...args], { encoding: 'utf8', timeout: 45000 }));
  assert.ok(result.success, result.error);
  return result.data;
};
const evaluate = (code) => run('eval', code).result;
const contrast = (fg, bg) => String.raw`(() => {
  const lum = (c) => c.match(/[\d.]+/g).slice(0, 3).map(Number).map((x) => x / 255).map((x) => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
  const a = lum(${fg}), b = lum(${bg});
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
})()`;
// Launch without captured pipes so detached Chrome cannot keep a Windows stdout pipe open.
execFileSync(browser, ['--session', 'reddystack-regression', 'open', base], { stdio: 'ignore', timeout: 45000 });
try {
  // The regression browser never writes real leads. The successful paths below
  // provide their own fetch responses. The failed contact attempt hits this guard.
  run('network', 'route', '**/api/contact', '--abort');
  run('network', 'route', '**/api/calculator', '--abort');
  const local = ['localhost', '127.0.0.1'].includes(new URL(base).hostname);
  if (local) {
    // Test only the UI callback on loopback. check-contact.mjs exercises server verification.
    run('network', 'route', 'https://challenges.cloudflare.com/turnstile/**', '--body',
      "window.turnstile={render:(el,opts)=>{opts.callback('local-test-only');el.dataset.fixture='ready';return 'mock'},remove:()=>{}}");
  }
  const waitForForm = () => {
    run('wait', 'form[aria-busy=false]');
    if (local) run('wait', '--fn', 'Boolean(document.querySelector("[data-fixture=ready]"))');
  };
  run('set', 'viewport', '1440', '1000');

  // Content must be readable before (or without) JavaScript: nothing hidden behind scripts.
  run('network', 'route', '**/_next/static/**/*.js', '--abort');
  for (const path of ['/', '/service/meta-ads', '/blog/meta-ads/facebook-ads-audit-checklist']) {
    run('open', `${base}${path}`);
    assert.ok(evaluate(`(() => {
      const els = [document.querySelector('h1'), document.querySelector('main a[href^="/contact"]') || document.querySelector('main a')];
      const hidden = [...document.querySelectorAll('[data-reveal], [data-split]')].filter((e) => getComputedStyle(e).opacity === '0');
      return els.every((e) => e && getComputedStyle(e).opacity === '1' && e.getBoundingClientRect().height > 0) && hidden.length === 0;
    })()`), `${path}: heading, a call to action and all reveal content must render without JavaScript`);
  }
  run('network', 'unroute', '**/_next/static/**/*.js');

  run('open', base);
  run('wait', '--load', 'networkidle');
  evaluate('window.regressionErrors=[]; window.addEventListener("error", e => window.regressionErrors.push(e.message))');
  assert.ok(!evaluate('Boolean(document.getElementById("loading"))'), 'No full-screen loader over server-rendered content');
  assert.equal(evaluate('getComputedStyle(document.querySelector(".hero-fit .site-opening")).flexGrow'), '0',
    'The desktop switcher must not expand into the card space while HTML arrives');
  assert.deepEqual(evaluate('[...document.querySelectorAll(".opening-path")].map(a => [a.pathname, a.ariaCurrent])'),
    [['/', 'page'], ['/community', null]], 'Studio and Builders stay directly reachable from the opening');

  // Primary buttons stay readable at rest and on hover (the hover fill is the
  // band's own --color-action-hover: purple on light, lime in the dark hero).
  const cta = 'main a.bg-action[href^="/contact"]';
  assert.ok(evaluate(contrast(`getComputedStyle(document.querySelector('${cta}')).color`, `getComputedStyle(document.querySelector('${cta}')).backgroundColor`)) >= 4.5, 'Primary button text contrast');
  assert.ok(evaluate(contrast(`getComputedStyle(document.querySelector('${cta}')).color`, `(() => { const d = document.createElement('i'); d.style.color = getComputedStyle(document.querySelector('${cta}')).getPropertyValue('--color-action-hover'); document.body.append(d); const c = getComputedStyle(d).color; d.remove(); return c; })()`)) >= 4.5, 'Primary button hover contrast');
  run('hover', cta);
  assert.deepEqual(evaluate('window.regressionErrors'), [], 'Hover must not throw');

  // FAQ answers stay in the page and expose their state. The homepage hides its FAQ while the faqs table is empty.
  run('open', `${base}/service/meta-ads`);
  run('wait', '--load', 'networkidle');
  assert.ok(evaluate(`(() => { const d = document.querySelectorAll('#main details')[1]; d.querySelector('summary').click(); return d.open; })()`), 'FAQ items must open');
  run('open', base);
  run('wait', '--load', 'networkidle');
  evaluate('window.regressionErrors=[]; window.addEventListener("error", e => window.regressionErrors.push(e.message))');

  // Repeated client-side navigation cleans up scroll scenes and listeners.
  // Keyboard activation: the header hides while scrolling, so pointer clicks would depend on scroll timing.
  for (let i = 0; i < 3; i++) {
    run('focus', 'header a[href="/contact"]');
    run('press', 'Enter');
    run('wait', '--url', '**/contact');
    run('focus', 'header a[aria-label="ReddyStack home"]');
    run('press', 'Enter');
    run('wait', '--url', `${base}/`);
    run('wait', '#home-title');
  }
  assert.deepEqual(evaluate('window.regressionErrors'), [], 'Client-side navigation must not throw');
  console.log('Verified no-JS content, button contrast, FAQ and repeated navigation.');

  // The hero SEO card opens the service page. Pricing has its own shortcut.
  for (const [width, height] of [['1440', '900'], ['390', '844']]) {
    run('set', 'viewport', width, height);
    run('open', base);
    const card = '.hero-fit a[data-hero-seo]';
    run('wait', card);
    const projects = evaluate(`[...document.querySelectorAll('.hero-fit a[href^="/works#project-"]')].map(a=>a.hash)`);
    assert.ok(projects.length, 'Featured work links to specific projects');
    assert.equal(evaluate(`document.querySelector('.hero-fit a[href^="/about/"]')?.pathname`), '/about/rahul-reddy-adelli');
    assert.equal(evaluate(`document.querySelector('${card}').getAttribute('href')`), '/seo-services');
    run('click', card);
    run('wait', '--fn', 'location.pathname === "/seo-services" && !location.hash && !document.querySelector(".hero-fit") && !!document.querySelector("main h1")');
    run('open', base + '/works');
    for (const hash of new Set(projects)) {
      assert.ok(evaluate(`document.getElementById(${JSON.stringify(hash.slice(1))})?.matches('article')`), `Works must include ${hash}`);
    }
  }

  // Mobile: no sideways scroll, menu is a dialog that Escape closes.
  run('set', 'viewport', '390', '844');
  for (const path of ['/in', '/us', '/ae', '/uk', '/ca', '/sg']) {
    run('open', `${base}${path}`);
    const expected = { '/in': '/seo-services', '/us': '/us/home-services-seo', '/ae': '/ae/local-seo-dubai' };
    assert.equal(evaluate('document.querySelector(".hero-fit a[data-hero-seo]").getAttribute("href")'),
      expected[path] ?? '/service/seo-local-seo', `${path}: My SEO destination`);
    assert.ok(evaluate('document.documentElement.scrollWidth <= innerWidth'), `Mobile ${path} must not overflow`);
  }
  run('open', base);
  assert.ok(evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Mobile home must not overflow');
  run('wait', '--fn', 'Boolean(document.querySelector("main .offscreen, main .is-revealed"))');
  run('find', 'role', 'button', 'click', '--name', 'Open menu');
  run('wait', '[role="dialog"]');
  run('press', 'Escape');
  run('wait', '--fn', '!document.querySelector("[role=dialog]")');

  // On the homepage verification should start near the form or on keyboard focus.
  const challengeScript = 'Boolean(document.querySelector("script[src*=turnstile]"))';
  assert.equal(evaluate(challengeScript), false, 'Defer verification while the form is offscreen');
  evaluate('document.getElementById("home-name").focus({preventScroll:true})');
  run('wait', '--fn', challengeScript);

  // Contact form: focus and errors, and a failed send keeps the enquiry.
  run('open', `${base}/contact`);
  waitForForm();
  run('click', 'button[type="submit"]');
  run('wait', '--fn', 'document.activeElement && document.activeElement.id === "contact-name"');
  assert.equal(evaluate('["name","company","phone","message"].filter(f => document.getElementById(`contact-${f}-error`).textContent).length'), 4);
  assert.ok(evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Mobile contact must not overflow');
  run('fill', '#contact-name', 'Browser check');
  run('fill', '#contact-company', 'Example');
  run('fill', '#contact-email', 'test@example.test');
  run('fill', '#contact-message', 'Keep this enquiry on a failed send.');
  run('focus', 'button[type="submit"]');
  run('press', 'Enter');
  run('wait', '--fn', 'Boolean(document.querySelector("form p[role=alert] a[target=_blank]"))');
  assert.equal(evaluate('document.getElementById("contact-message").value'), 'Keep this enquiry on a failed send.');

  // Each cost-guide enquiry opens the corresponding service, with the guide as its source.
  const costGuide = '/how-much-does-a-website-cost-in-india';
  for (const [slug, label] of [['landing-page-basic', 'Landing page'], ['website', 'Business website']]) {
    run('open', base + costGuide);
    const link = `article a[href^="/contact?service=${slug}&"]`;
    run('wait', link);
    assert.ok(evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Website comparison fits a phone');
    // Place the action between the sticky header and bottom contact bar.
    evaluate(`document.querySelector('${link}').scrollIntoView({block:'center', behavior:'instant'})`);
    run('wait', '--fn', `(() => {const a=document.querySelector('${link}');const r=a.getBoundingClientRect();return a.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})()`);
    run('click', link);
    waitForForm();
    run('wait', '--fn', 'Boolean(document.querySelector("fieldset button[aria-pressed=true]"))');
    assert.equal(evaluate('new URL(location.href).searchParams.get("source")'), costGuide);
    assert.equal(evaluate('document.querySelector("fieldset button[aria-pressed=true]").textContent'), label);
  }
  // The India calculator's items have no per-item link, but one chosen package must still reach the form.
  run('open', `${base}/in`);
  run('wait', '--load', 'networkidle');
  assert.ok(evaluate(`[...document.querySelectorAll('#local-pricing a[href*="brief="], #prices a[href*="brief="]')].some((a) => new URL(a.href).searchParams.get('service') === 'landing-page-basic')`), '/in calculator: one chosen package preselects it on the form');
  console.log('Verified cost guide package selection and source on mobile, and the India calculator package link.');

  // Service pages: a quote link is visible without scrolling on a small phone and carries context.
  run('set', 'viewport', '360', '800');
  run('open', `${base}/service/meta-ads`);
  const earlyCta = 'main a[href^="/contact?service="]';
  assert.ok(evaluate(`document.querySelector('${earlyCta}').getBoundingClientRect().bottom <= innerHeight`), 'Mobile quote link must be visible without scrolling');
  run('click', earlyCta);
  waitForForm();
  run('wait', '--fn', 'Boolean(document.querySelector("form[aria-busy=false] fieldset button[aria-pressed=true]:enabled"))');
  assert.equal(evaluate('document.querySelector("fieldset button[aria-pressed=true]").textContent'), 'Meta ads management');
  run('click', 'fieldset button[aria-pressed=true]');
  assert.equal(evaluate('document.querySelectorAll("fieldset:first-of-type button[aria-pressed=true]").length'), 0, 'Preselected service remains editable');
  run('find', 'role', 'button', 'click', '--name', 'Meta ads management', '--exact');
  run('find', 'role', 'button', 'click', '--name', 'Under ₹25k', '--exact');
  evaluate(`window.enquiryEvents=[]; window.gtag=(...args)=>window.enquiryEvents.push(args);
    window.fetch=async (url, options)=>{if(url!='/api/contact') throw new Error('Unexpected test fetch'); window.enquiryBody=JSON.parse(options.body); return new Response(JSON.stringify({success:true,requestId:'test-reference'}), {status:200,headers:{'Content-Type':'application/json'}});}`);
  run('fill', '#contact-name', 'Browser check');
  run('fill', '#contact-company', 'My project');
  run('fill', '#contact-email', 'test@example.test');
  run('fill', '#contact-message', 'Discuss the Meta ads scope.');
  run('focus', 'button[type="submit"]');
  run('press', 'Enter');
  run('wait', '--fn', 'window.enquiryEvents.some(e=>e[1]==="contact_form_submit")');
  assert.equal(evaluate('window.enquiryBody.sourcePage'), '/service/meta-ads');
  assert.equal(evaluate('window.enquiryBody.phone'), '', 'Mobile email-only enquiries leave the phone blank');
  assert.deepEqual(evaluate('window.enquiryBody.services'), ['Meta ads management']);
  assert.equal(evaluate('window.enquiryBody.budget'), 'Under ₹25k', 'Rupee budgets reach the API');
  const lead = evaluate('window.enquiryEvents.find(e=>e[1]==="contact_form_submit")[2]');
  assert.equal(lead.source_page, '/service/meta-ads');
  assert.equal(lead.lead_id, 'test-reference');
  assert.ok(!JSON.stringify(lead).includes('test@example.test'), 'Do not send enquiry PII to analytics');
  run('wait', '--fn', 'document.body.textContent.includes("Message sent.")');
  assert.equal(lead.event_category, 'lead', 'A confirmed send is a lead');
  // A WhatsApp tap is contact intent, not a lead.
  evaluate(`window.enquiryEvents=[]; const a=document.createElement('a'); a.href='https://wa.me/910000000000'; a.addEventListener('click', (e) => e.preventDefault()); document.body.append(a); a.click(); a.remove();`);
  const tap = evaluate('window.enquiryEvents.find(e=>e[1]==="contact_whatsapp_click")?.[2]');
  assert.equal(tap?.event_category, 'contact_click', 'WhatsApp taps must not be counted as leads');
  assert.ok(!('link_url' in tap), 'Contact events must not include phone numbers or messages');

  // Quote targets stay still while their card enters, and an early tap navigates (no wait for the motion to end).
  // A card scaled from 0.6 on entry once moved the /us detail link ~140px: press on the link, release on the card.
  const focusLinks = '#hub-focus ~ div a';
  const entryCheck = (path, width, height) => {
    run('set', 'viewport', width, height);
    run('open', `${base}${path}`);
    run('wait', '--load', 'networkidle');
    return evaluate(`new Promise((done) => {
      const links = [...document.querySelectorAll('${focusLinks}')];
      const card = links[0].closest('.bento-surface');
      links[links.length - 1].scrollIntoView({ block: 'center', behavior: 'instant' });
      const start = links.map((a) => a.getBoundingClientRect());
      let moved = 0, frames = 0, animated = false;
      const tick = () => {
        frames++;
        links.forEach((a, i) => { const r = a.getBoundingClientRect(); moved = Math.max(moved, Math.abs(r.x - start[i].x), Math.abs(r.y - start[i].y), Math.abs(r.width - start[i].width)); });
        animated ||= card.getAnimations().some((an) => an.playState === 'running');
        if (frames < 45) requestAnimationFrame(tick); else done({ moved, animated, links: links.length });
      };
      requestAnimationFrame(tick);
    })`);
  };
  // An early pointer click (press and release through the real input pipeline) lands on its target and navigates.
  const earlyClick = (path, width, height, nth, motion) => {
    run('set', 'viewport', width, height);
    run('open', `${base}${path}`);
    run('wait', '--load', 'networkidle');
    const selector = `${focusLinks}:nth-of-type(${nth})`;
    const href = evaluate(`(async () => { const a = document.querySelector('${selector}'); const card = a.closest('.bento-surface');
      a.scrollIntoView({ block: 'center', behavior: 'instant' });
      // IntersectionObserver schedules the reveal after scrolling. Wait for its first frame.
      if (${motion}) {
        const deadline = performance.now() + 2000;
        while (!card.getAnimations().some(an => an.playState === 'running')) {
          if (performance.now() > deadline) throw new Error('Card did not start entering');
          await new Promise(requestAnimationFrame);
        }
      }
      window.earlyPress = null;
      document.addEventListener('pointerdown', () => { window.earlyPress = card.getAnimations().some((an) => an.playState === 'running'); }, { capture: true, once: true });
      return new URL(a.href).pathname + new URL(a.href).search; })()`);
    run('click', selector);
    run('wait', '--fn', `location.pathname + location.search === ${JSON.stringify(href)}`);
    assert.equal(evaluate('window.earlyPress'), motion, `${path} ${width} link ${nth}: the click ${motion ? 'happened while the card was entering' : 'met no entry animation'}`);
  };
  const entries = [];
  for (const [path, width, height] of [['/us', '390', '844'], ['/us', '1440', '1000'], ['/ae', '390', '844'], ['/uk', '390', '844'], ['/uk', '1440', '1000']]) {
    const entry = entryCheck(path, width, height);
    entries.push(`${path}@${width}: ${entry.links} links, moved ${entry.moved.toFixed(2)}px`);
    assert.ok(entry.animated, `${path} ${width}: the entry animation must actually run during the check`);
    assert.ok(entry.moved < 1, `${path} ${width}: quote and detail links must not move while the card enters (moved ${entry.moved}px)`);
  }
  earlyClick('/us', '390', '844', 2, true); // Home services SEO detail link
  earlyClick('/us', '1440', '1000', 1, true); // primary quote
  earlyClick('/ae', '390', '844', 2, true); // UAE secondary quote (website)
  earlyClick('/uk', '390', '844', 2, true); // UK secondary quote (one page)
  earlyClick('/uk', '1440', '1000', 3, true); // UK detail link
  run('set', 'media', 'dark', 'reduced-motion');
  const still = entryCheck('/us', '390', '844');
  assert.ok(!still.animated && still.moved < 1, '/us reduced motion: no entry animation and no movement');
  earlyClick('/ae', '390', '844', 2, false);
  run('set', 'media', 'dark');
  console.log(`Verified quote and detail links stay still while hub cards enter (${entries.join('; ')}), early clicks navigate, reduced motion has no entry.`);

  // Intended market (rendered clicks on a 390 x 844 phone). One rule for every form and the phone bar: a pick on the
  // current form, then the country offer (page or validated ?source=), then the last market shown, then the landing page.
  // Every journey types the message first, then switches market, then checks budget reset, services, currency, the
  // written message, and the mocked payload and lead event together.
  run('set', 'viewport', '390', '844');
  const centre = (selector) => evaluate(`document.querySelector('${selector}').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  const mockContact = (id) => evaluate(`window.enquiryEvents=[]; window.gtag=(...args)=>window.enquiryEvents.push(args);
    window.fetch=async (url, options)=>{if(url!='/api/contact') throw new Error('Unexpected test fetch'); window.enquiryBody=JSON.parse(options.body); return new Response(JSON.stringify({success:true,requestId:'${id}'}), {status:200,headers:{'Content-Type':'application/json'}});}`);
  const sent = () => [evaluate('window.enquiryBody.attribution.market'), evaluate('window.enquiryBody.attribution.landing_page'), evaluate('window.enquiryEvents.find(e=>e[1]==="contact_form_submit")[2].market')];
  const marketValue = () => evaluate('document.querySelector("#contact-market").value');
  const firstBudget = { '': 'Under ₹25k', in: 'Under ₹25k', us: 'Under $1,000', uk: 'Under £800', ae: 'Under AED 3,500' };
  const pickedServices = () => evaluate('[...document.querySelectorAll("fieldset:first-of-type button[aria-pressed=true]")].map(b => b.textContent)');
  const switchAndSend = (label, { from, to, services, landing }) => {
    assert.equal(marketValue(), from, `${label}: opens on the expected market`);
    const message = `${label}: written before switching.`;
    run('fill', '#contact-message', message);
    // Smooth scrolling can still be moving when the tool clicks, so bring the button into place first.
    evaluate(`[...document.querySelectorAll('button')].find((b) => b.textContent.trim() === ${JSON.stringify(firstBudget[from])}).scrollIntoView({ block: 'center', behavior: 'instant' })`);
    run('find', 'role', 'button', 'click', '--name', firstBudget[from], '--exact');
    run('select', '#contact-market', to);
    assert.ok(evaluate(`document.body.textContent.includes(${JSON.stringify(firstBudget[to])}) && !document.body.textContent.includes(${JSON.stringify(firstBudget[from])})`), `${label}: shows ${to} budgets only`);
    assert.equal(evaluate('document.querySelectorAll("fieldset:last-of-type button[aria-pressed=true]").length'), 0, `${label}: the old budget is cleared`);
    assert.equal(evaluate('document.querySelector("#contact-message").value'), message, `${label}: written details survive the switch`);
    assert.deepEqual(pickedServices(), services, `${label}: selected services survive the switch`);
    run('find', 'role', 'button', 'click', '--name', firstBudget[to], '--exact');
    mockContact(`test-${label}`);
    run('fill', '#contact-name', 'Browser check');
    run('fill', '#contact-company', 'My project');
    run('fill', '#contact-email', 'test@example.test');
    run('focus', 'button[type="submit"]');
    run('press', 'Enter');
    run('wait', '--fn', 'window.enquiryEvents.some(e=>e[1]==="contact_form_submit")');
    assert.deepEqual(sent(), [to, landing, to], `${label}: payload market, first landing page and lead event market`);
    assert.equal(evaluate('window.enquiryBody.budget'), firstBudget[to], `${label}: budget in the new currency`);
    assert.equal(evaluate('window.enquiryBody.message'), message, `${label}: message sent as typed`);
  };
  const fresh = (path) => {
    run('open', `${base}/`);
    run('eval', 'sessionStorage.clear()');
    run('open', `${base}${path}`);
    run('wait', '--load', 'networkidle');
  };

  // 1. Follow the US hub's local offer, then verify a generic service retains the US market.
  fresh('/');
  centre('#local-pricing a[href="/us"]');
  run('click', '#local-pricing a[href="/us"]');
  run('wait', '--fn', 'location.pathname === "/us"');
  const usDetail = 'main a[href="/us/home-services-seo"]';
  run('wait', usDetail);
  centre(usDetail);
  run('click', usDetail);
  const seoQuote = '.market-hero a[href="/contact?source=/us/home-services-seo&service=seo"]';
  run('wait', seoQuote);
  run('click', seoQuote);
  waitForForm();
  switchAndSend('global-us-seo', { from: 'us', to: 'uk', services: ['SEO'], landing: '/' });

  fresh('/us');
  run('open', base + '/service/meta-ads');
  run('wait', earlyCta);
  assert.deepEqual(evaluate('[...document.querySelectorAll(".phone-dock a[href^=\\"/contact\\"]")].map(a => [a.getAttribute("href"), a.textContent.trim()])'),
    [['/contact?source=/service/meta-ads', 'Get a quote']], 'The phone bar quotes from the page the visitor is on, in the US market');
  run('click', earlyCta);
  waitForForm();
  switchAndSend('us-meta', { from: 'us', to: 'uk', services: ['Meta ads management'], landing: '/us' });

  // 2. Codex sequence 1: start on /us, pick UK on the contact form, then send the homepage form.
  fresh('/us');
  run('open', `${base}/contact?source=/us&service=meta-ads`);
  waitForForm();
  run('fill', '#contact-message', 'Typed before switching.');
  run('select', '#contact-market', 'uk');
  assert.equal(evaluate('document.querySelector("#contact-message").value'), 'Typed before switching.');
  run('open', `${base}/`);
  run('wait', '--load', 'networkidle');
  centre('#home-name');
  if (local) run('wait', '--fn', 'Boolean(document.querySelector("[data-fixture=ready]"))');
  mockContact('test-home');
  run('fill', '#home-name', 'Browser check');
  run('fill', '#home-company', 'My project');
  run('fill', '#home-phone', '+44 20 7946 0000');
  run('fill', '#home-email', 'test@example.test');
  run('fill', '#home-message', 'Homepage enquiry after a UK pick.');
  run('focus', 'section[aria-labelledby="home-enquiry"] button[type="submit"]');
  run('press', 'Enter');
  run('wait', '--fn', 'window.enquiryEvents.some(e=>e[1]==="contact_form_submit")');
  assert.deepEqual(sent(), ['uk', '/us', 'uk'], 'The homepage form sends the picked UK market and keeps /us as the first page');

  // 3. Codex sequence 2 as reproduced: /us, then plain /contact, switch to UK: no stale quote link in the phone bar.
  fresh('/us');
  run('open', `${base}/contact`);
  waitForForm();
  assert.equal(evaluate('document.querySelectorAll(".phone-dock a[href^=\\"/contact\\"]").length'), 0, 'No stale or redundant quote link in the phone bar on /contact');
  switchAndSend('us-contact-uk', { from: 'us', to: 'uk', services: [], landing: '/us' });
  assert.equal(evaluate('document.querySelectorAll(".phone-dock a[href^=\\"/contact\\"]").length'), 0, 'Still no quote link after the switch');
  // ...then a fresh UAE offer in the same tab opens on dirhams, not the older UK pick.
  run('open', `${base}/contact?source=/us`);
  waitForForm();
  assert.equal(marketValue(), 'us', 'A US offer link opens on US even after an older UK pick');
  run('open', `${base}/contact?source=/ae&service=website`);
  waitForForm();
  // 4. Back and forward keep each offer's own market; the UAE offer then switches to India.
  run('back');
  waitForForm();
  assert.equal(marketValue(), 'us', 'Back returns to the US offer');
  run('forward');
  waitForForm();
  switchAndSend('ae-offer-india', { from: 'ae', to: 'in', services: ['Business website'], landing: '/us' });

  // 5. Storage blocked: the country offer still decides, an explicit pick still reaches the payload, nothing throws.
  fresh('/ae');
  evaluate(`window.regressionErrors=[]; addEventListener('error', e => window.regressionErrors.push(e.message));
    for (const m of ['getItem','setItem','removeItem']) Storage.prototype[m] = () => { throw new Error('storage blocked'); };`);
  centre(`${focusLinks}:nth-of-type(2)`);
  run('click', `${focusLinks}:nth-of-type(2)`);
  run('wait', '--fn', 'location.pathname === "/contact"');
  waitForForm();
  switchAndSend('blocked-storage', { from: 'ae', to: 'us', services: ['Business website'], landing: '/contact' });
  assert.deepEqual(evaluate('window.regressionErrors'), [], 'Blocked storage raises no page errors');

  // 6. A direct visit with no known market: rupees are a fallback, not an Indian choice.
  fresh('/contact');
  waitForForm();
  assert.ok(evaluate('document.body.textContent.includes("Choose market (INR)")'), 'The fallback is labelled');
  // A clipped grid can leave document.scrollWidth unchanged. Check the actual form edges.
  run('set', 'viewport', '320', '800');
  assert.ok(evaluate(`['main form', '#contact-market', '#contact-message', 'main aside'].every(selector => {
    const rect = document.querySelector(selector)?.getBoundingClientRect();
    return rect && rect.width > 0 && rect.left >= 0 && rect.right <= innerWidth;
  })`), 'Contact form, fields and alternatives fit a narrow phone');
  run('set', 'viewport', '390', '844');
  switchAndSend('direct-visit', { from: '', to: 'ae', services: [], landing: '/contact' });
  run('set', 'viewport', '360', '800'); // the state the next block was written for
  console.log('Verified intended market: global to US to Meta ads, UK pick to the homepage form, /contact phone bar, fresh UAE offer, back and forward, India switch, blocked storage, direct visit; payloads and lead events agree; messages typed first survive.');

  // Quote flow on a phone, arriving on the India page: the saved quote carries the landing page; nothing is saved.
  run('open', `${base}/in`);
  run('eval', 'sessionStorage.clear()');
  run('open', `${base}/in`);
  run('wait', '--load', 'networkidle');
  run('open', `${base}/calculator`);
  run('wait', '[id^="pick-"] button');
  run('wait', '--load', 'networkidle');
  run('focus', '[id^="pick-"] button');
  run('press', 'Enter');
  run('wait', '[id^="pick-"] button[aria-pressed=true]');
  evaluate(`window.enquiryEvents=[]; window.gtag=(...args)=>window.enquiryEvents.push(args);
    window.fetch=async (url, options)=>{if(url!='/api/calculator') throw new Error('Unexpected test fetch'); window.quoteBody=JSON.parse(options.body); return new Response(JSON.stringify({success:true,quote_id:'test-quote',totals:{total_one_time:1,total_monthly:0},items_summary:'Test'}), {status:200,headers:{'Content-Type':'application/json'}});}`);
  run('focus', '#calc-quote summary');
  run('press', 'Enter');
  run('wait', '#calc-quote details[open] #calc-name');
  run('fill', '#calc-name', 'Browser check');
  run('fill', '#calc-business', 'My business');
  run('fill', '#calc-phone', '+91 98765 43210');
  run('wait', '#calc-quote button[type="submit"]:enabled');
  run('focus', 'form button[type="submit"]');
  run('press', 'Enter');
  run('wait', '--fn', 'window.enquiryEvents.some(e=>e[1]==="quote_form_submit")');
  assert.equal(evaluate('window.quoteBody.attribution.landing_page'), '/in', 'The quote records the page the visit started on');
  const quote = evaluate('window.enquiryEvents.find(e=>e[1]==="quote_form_submit")[2]');
  assert.deepEqual([quote.market, quote.lead_id, quote.event_category], ['in', 'test-quote', 'lead'], 'A saved quote is a lead for the intended market');
  assert.ok(evaluate('document.documentElement.scrollWidth <= innerWidth'), 'Mobile calculator must not overflow');
  run('open', `${base}/contact?service=unknown&source=https%3A%2F%2Fspam.example`);
  assert.equal(evaluate('document.querySelectorAll("fieldset:first-of-type button[aria-pressed=true]").length'), 0, 'Unknown service must not select a category');
  assert.equal(evaluate('document.querySelector("link[rel=canonical]").href'), 'https://www.reddystack.com/contact', 'Context must not create a separate canonical URL');
  // Older service links keep their buyer's intent; custom requests stay distinct, editable and unpriced.
  const pressed = 'JSON.stringify([...document.querySelectorAll("fieldset:first-of-type button[aria-pressed=true]")].map(b=>b.textContent))';
  run('open', base + '/ca');
  run('wait', '--load', 'networkidle');
  evaluate(`[...document.querySelectorAll('#prices .card-soft button[aria-pressed]')].find(b => b.querySelector('.font-semibold')?.textContent.trim() === 'SEO').setAttribute('data-test-pick','seo')`);
  run('click', '[data-test-pick=seo]');
  const plan = evaluate(`document.querySelector('#prices a[href*="brief="]').href`);
  assert.equal(new URL(plan).searchParams.getAll('service').length, 2);
  run('open', plan);
  run('wait', 'fieldset:first-of-type button:enabled');
  assert.deepEqual(JSON.parse(evaluate(pressed)).sort(), ['Landing page', 'SEO']);
  assert.ok(evaluate('document.querySelector("#contact-message").value.includes("C$")'));
  run('click', 'fieldset:first-of-type button:first-child');
  assert.equal(evaluate('document.querySelector("#contact-message").value'), '', 'Remove stale generated estimate');
  run('fill', '#contact-message', 'Keep my own brief.');
  run('click', 'fieldset:first-of-type button[aria-pressed=true]');
  assert.equal(evaluate('document.querySelector("#contact-message").value'), 'Keep my own brief.');
  for (const [slug, label] of [['seo-websites', 'Business website'], ['seo-local-seo', 'SEO']]) {
    run('open', `${base}/contact?service=${slug}&source=%2Fservice`);
    run('wait', 'fieldset:first-of-type button:enabled');
    assert.equal(evaluate(pressed), JSON.stringify([label]), `${slug} keeps its package`);
  }
  run('open', `${base}/contact?service=google-ads&source=%2Fservice%2Fgoogle-ads`);
  run('wait', 'fieldset:first-of-type button:enabled');
  assert.equal(evaluate(pressed), JSON.stringify(['Google Ads management']), 'Google Ads stays Google Ads, never Meta ads or Not sure yet');
  evaluate(`window.enquiryEvents=[]; window.gtag=(...args)=>window.enquiryEvents.push(args);
    window.fetch=async (url, options)=>{if(url!='/api/contact') throw new Error('Unexpected test fetch'); window.enquiryBody=JSON.parse(options.body); return new Response(JSON.stringify({success:true,requestId:'test-custom'}), {status:200,headers:{'Content-Type':'application/json'}});}`);
  run('fill', '#contact-name', 'Browser check');
  run('fill', '#contact-company', 'Example');
  run('fill', '#contact-email', 'test@example.test');
  run('fill', '#contact-message', 'Search campaigns for one service area.');
  run('focus', 'button[type="submit"]');
  run('press', 'Enter');
  run('wait', '--fn', 'window.enquiryEvents.some(e=>e[1]==="contact_form_submit")');
  assert.deepEqual([evaluate('window.enquiryBody.services'), evaluate('window.enquiryBody.customIntents'), evaluate('window.enquiryBody.message'), evaluate('window.enquiryBody.sourcePage')],
    [[], ['google-ads'], 'Search campaigns for one service area.', '/service/google-ads'], 'The custom request reaches the payload by slug, beside the buyer\'s own message');
  run('open', `${base}/contact?service=google-ads`);
  run('wait', 'fieldset:first-of-type button:enabled');
  run('find', 'role', 'button', 'click', '--name', 'Google Ads management', '--exact');
  assert.equal(evaluate(pressed), '[]', 'A custom request can be removed');
  console.log('Verified mobile menu and overflow, validation, failed-send recovery, early mobile CTA, service mapping (aliases and custom requests), rupee budgets, lead analytics (leads vs taps) and the mobile quote flow. No email sent and no quote saved.');

  // A correct hash alone can hide a scroll interrupted by the closing menu.
  function openMobileMenu() {
    run('find', 'role', 'button', 'click', '--name', 'Open menu');
    run('wait', '[role=dialog]');
    run('wait', '--fn', `document.querySelector('[role=dialog]').getAnimations({subtree:true})
      .every(a => a.effect.getComputedTiming().endTime === Infinity || a.playState === 'finished')`);
  }
  // After the menu closes, sample until the position holds for 1s (bounded at 5s): a late second scroll must show up as drift.
  const settledJump = (target) => evaluate(`new Promise((done) => {
    const t = document.querySelector('${target}'), start = performance.now(), seen = [];
    const tick = () => {
      if (!document.querySelector('[role=dialog]')) seen.push([Math.round(performance.now() - start), t.getBoundingClientRect().top, scrollY]);
      // Timers can run late. Require both ten readings and a full second of stability,
      // even if collecting those readings takes longer than one second.
      const last = seen.at(-1);
      const lastMove = seen.findLastIndex(([, top]) => Math.abs(top - last[1]) >= 1);
      const stable = seen.slice(lastMove + 1);
      const still = stable.length >= 10 && last[0] - stable[0][0] >= 1000;
      if (still || performance.now() - start > 5000) done({ still, top: seen.at(-1)?.[1], range: seen.length ? Math.max(...seen.map(s => s[2])) - Math.min(...seen.map(s => s[2])) : null,
        header: document.querySelector('header').getBoundingClientRect().bottom, focused: document.activeElement === t, hash: location.hash });
      else setTimeout(tick, 100);
    };
    tick();
  })`);
  const jumps = [];
  for (const motion of [[], ['reduced-motion']]) {
    run('set', 'media', 'dark', ...motion);
    for (const [w, h] of [['360', '800'], ['390', '844']]) {
      run('set', 'viewport', w, h);
      for (const [path, target] of [['/', '#local-pricing'], ['/us', '#prices']]) {
        for (let attempt = 0; attempt < 2; attempt++) {
          run('open', base + path);
          run('wait', '--load', 'networkidle');
          openMobileMenu();
          run('click', `[role="dialog"] a[href="${target}"]`);
          const jump = settledJump(target);
          const label = `${path} ${w}x${h} ${motion[0] || 'motion'} #${attempt + 1}`;
          assert.ok(jump.still, `${label}: pricing kept moving after the menu closed (last top ${jump.top})`);
          assert.ok(jump.top >= jump.header && jump.top < 350, `${label}: pricing must settle below the ${jump.header}px header, got ${jump.top}`);
          assert.ok(jump.focused && jump.hash === target, `${label}: focus and ${target} hash`);
          // Back must undo only the jump: same page, no hash (a missing entry would leave the page).
          assert.deepEqual(evaluate(`new Promise((done) => { addEventListener('popstate', () => done([location.pathname, location.hash]), { once: true }); history.back(); })`), [path, ''], `${label}: one history entry`);
          jumps.push(jump.top);
        }
      }
    }
  }
  run('set', 'media', 'dark');
  assert.ok(Math.max(...jumps) - Math.min(...jumps) < 2, `Every mobile pricing jump should settle at the same place, got ${jumps.join(', ')}`);
  console.log(`Verified mobile pricing jumps (${jumps.length} runs, 360 and 390 wide, both motion settings): one stable landing at ${Math.round(jumps[0])}px, focus, hash and one history entry.`);

  // FAQ from the menu on a fresh hub load, before anything has forced the deferred #who section to
  // lay out: it only has an estimated height, so a jump that passes it must not land short.
  const faqLandings = [];
  const activateFaq = (label, how) => {
    const link = '[role="dialog"] a[href="#home-faq"]';
    openMobileMenu();
    if (how === 'keyboard') { run('focus', link); run('press', 'Enter'); } else run('click', link);
    const jump = settledJump('#home-faq');
    const question = evaluate(`(() => { const r = document.querySelector('#home-faq').closest('section').querySelector('summary').getBoundingClientRect(); return [r.top, r.bottom, innerHeight]; })()`);
    assert.ok(jump.still, `${label}: FAQ kept moving after the menu closed (last top ${jump.top})`);
    assert.ok(jump.top >= jump.header && jump.top < question[2] / 3, `${label}: FAQ heading must settle below the ${jump.header}px header and well inside the screen, got ${jump.top}`);
    assert.ok(question[0] >= jump.header && question[1] <= question[2], `${label}: the first FAQ question must be visible, got ${question[0]}-${question[1]}`);
    assert.ok(jump.focused && jump.hash === '#home-faq', `${label}: focus and #home-faq hash`);
    faqLandings.push(jump.top);
    return jump;
  };
  const goBack = (label, path, hash = '') => assert.deepEqual(evaluate(`new Promise((done) => { addEventListener('popstate', () => done([location.pathname, location.hash]), { once: true }); history.back(); })`), [path, hash], `${label}: Back returns to the previous entry (${hash || 'no hash'})`);
  let faqLoads = 0;
  const faqLoad = (path, w, h, motion, how, viaServices) => {
    const label = `${path} ${w}x${h} ${motion} ${how}${viaServices ? ' via Services' : ''}`;
    run('open', base + path);
    run('wait', '--load', 'networkidle');
    if (viaServices) {
      openMobileMenu();
      run('click', '[role="dialog"] a[href="#services"]');
      assert.ok(settledJump('#services').still, `${label}: Services must settle`);
    }
    activateFaq(`${label} first`, how);
    // Repeat with the hash already #home-faq: it must land the same and add no history entry.
    evaluate(`scrollTo({ top: 0, behavior: 'instant' })`);
    activateFaq(`${label} repeat (same hash)`, how);
    // One Back leaves FAQ for the entry before it (#services after Services → FAQ, as native anchors would).
    goBack(`${label} repeat (same hash)`, path, viaServices ? '#services' : '');
    faqLoads++;
  };
  // The hero's FAQ shortcut is a normal page link, outside the menu, and must not land short either.
  const heroFaq = (path, motion) => {
    run('open', base + path);
    run('wait', '--load', 'networkidle');
    evaluate(`(() => { const a = [...document.querySelectorAll('a[href="#home-faq"]')].find((a) => !a.closest('[role=dialog]') && a.getBoundingClientRect().width > 0); a.dataset.heroFaq = ''; a.scrollIntoView({ block: 'center', behavior: 'instant' }); })()`);
    run('click', 'a[data-hero-faq]');
    const jump = settledJump('#home-faq');
    assert.ok(jump.still && jump.top >= jump.header && jump.top < 350 && jump.hash === '#home-faq', `${path} 390 ${motion} hero FAQ link: heading must settle below the ${jump.header}px header, got ${jump.top}`);
  };
  for (const motion of [[], ['reduced-motion']]) {
    run('set', 'media', 'dark', ...motion);
    for (const [w, h] of [['360', '800'], ['390', '844']]) {
      run('set', 'viewport', w, h);
      for (const path of ['/uk', '/us']) {
        faqLoad(path, w, h, motion[0] || 'motion', 'pointer', false);
        faqLoad(path, w, h, motion[0] || 'motion', 'keyboard', true);
      }
    }
  }
  run('set', 'viewport', '390', '844');
  for (const motion of [[], ['reduced-motion']]) {
    run('set', 'media', 'dark', ...motion);
    for (const path of ['/uk', '/us']) heroFaq(path, motion[0] || 'motion');
  }
  run('set', 'media', 'dark');
  for (const [path, w, h, how] of [['/ca', '390', '844', 'pointer'], ['/ae', '360', '800', 'keyboard'], ['/sg', '390', '844', 'keyboard']]) {
    run('set', 'viewport', w, h);
    faqLoad(path, w, h, 'motion', how, how === 'keyboard');
  }
  assert.ok(Math.max(...faqLandings) - Math.min(...faqLandings) < 2, `Every mobile FAQ jump should settle at the same place, got ${faqLandings.join(', ')}`);
  console.log(`Verified mobile FAQ jumps (${faqLoads} fresh loads, first and same-hash repeat, pointer and keyboard, direct and via Services, 360 and 390 wide, both motion settings, /uk /us /ca /ae /sg): one landing at ${Math.round(faqLandings[0])}px with the first question visible, focus, hash, no entry for a same-hash repeat, and Back; hero FAQ link on /uk and /us in both motion settings.`);

  if (local) {
    // Exercise the real links and browser storage without posting to the wall.
    const lesson = '#lessons details:first-of-type';
    const mark = lesson + ' .bk-mark';
    for (const [w, h] of [['360', '800'], ['390', '844']]) {
      run('set', 'viewport', w, h);
      run('open', base);
      run('wait', '--load', 'networkidle');
      openMobileMenu();
      run('click', '[role=dialog] a[href="/community"]');
      run('wait', '.club-nav');
      assert.equal(evaluate('document.querySelector(".opening-path[aria-current=page]")?.pathname'), '/community');
      run('click', '.club-nav a[href*="view=learn"]');
      run('wait', '#lessons');
      assert.equal(evaluate('document.querySelector(".site-opening")'), null, 'Keep the intro off lessons');
      // At 360x800 the control sits on the fold edge: centre it, then require a visible, unobstructed target (not under the sticky bar) before a real click.
      const press = (label) => {
        evaluate(`document.querySelector('${mark}').scrollIntoView({block:'center',behavior:'instant'})`);
        assert.ok(evaluate(`(() => { const m = document.querySelector('${mark}'), r = m.getBoundingClientRect();
          return r.top >= 0 && r.bottom <= innerHeight && m.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); })()`), `${w}x${h}: the lesson button must be visible and unobstructed to ${label}`);
        run('click', mark);
      };
      run('click', lesson + ' summary');
      const initial = evaluate(`document.querySelector('${mark}').ariaPressed`);
      press('mark the lesson');
      run('wait', '--fn', `document.querySelector('${mark}').ariaPressed !== "${initial}"`);
      run('reload');
      run('wait', '--load', 'networkidle');
      assert.notEqual(evaluate(`document.querySelector('${mark}').ariaPressed`), initial, `${w}x${h}: lesson progress survives reload`);
      if (!evaluate(`document.querySelector('${lesson}').open`)) run('click', lesson + ' summary');
      press('restore the lesson');
      run('wait', '--fn', `document.querySelector('${mark}').ariaPressed === "${initial}"`);
    }
    run('click', '.club-nav a[href*="view=stack"]');
    run('wait', '#directory');
    run('fill', '#directory input', 'zz-no-tool-matches');
    run('wait', '#directory [role=status]');
    run('click', '#directory [role=status] button');
    run('wait', '#directory article');
    run('click', '#playground [role=group] button:last-child');
    run('wait', '#playground textarea');
    run('click', '.club-nav a[href*="view=wall"]');
    run('wait', '.wall-pad');
    run('wait', '--load', 'networkidle');
    const [x, y] = evaluate(`(() => {
      const pad = document.querySelector('.wall-pad');
      pad.scrollIntoView({block:'center',behavior:'instant'});
      const rect = pad.getBoundingClientRect();
      return [Math.round(rect.left + rect.width / 3), Math.round(rect.top + rect.height / 2)];
    })()`);
    run('mouse', 'move', String(x), String(y));
    run('mouse', 'down', 'left');
    run('mouse', 'move', String(x + 40), String(y + 20));
    run('mouse', 'up', 'left');
    run('wait', '.wall-pad polyline');
    run('find', 'role', 'button', 'click', '--name', 'Undo');
    run('wait', '--fn', '!document.querySelector(".wall-pad polyline")');
    run('click', 'header a[href="/"]:not([aria-label])');
    run('wait', '#home-title');
    console.log('Verified Builders navigation, local lesson progress, tool search recovery, playground and sketch undo.');
  }

  // Reduced motion: everything visible immediately, SVG animations paused, no smooth-scroll hijack.
  run('set', 'viewport', '1440', '1000');
  run('set', 'media', 'dark', 'reduced-motion');
  for (const path of ['/in', '/ae']) {
    run('open', `${base}${path}`);
    run('wait', '--load', 'networkidle');
    assert.ok(evaluate(`[...document.querySelectorAll('[data-reveal], [data-split]')].every((e) => getComputedStyle(e).opacity !== '0')`), `Reduced motion must not hide ${path} content`);
  }
  run('open', base);
  run('wait', '--load', 'networkidle');
  assert.equal(evaluate('getComputedStyle(document.querySelector(".opening-signature")).display'), 'none', 'Reduced motion skips the opening');
  assert.ok(evaluate(`[...document.querySelectorAll('[data-reveal], [data-split]')].every((e) => getComputedStyle(e).opacity !== '0')`), 'Reduced motion must not hide content');
  assert.ok(evaluate(`!document.documentElement.classList.contains('lenis-smooth')`), 'Reduced motion must keep native scrolling');
  assert.ok(evaluate(`[...document.querySelectorAll('svg')].filter((s) => s.querySelector('animate, animateMotion')).every((s) => s.animationsPaused())`), 'Reduced motion must pause SVG animation');
  console.log('Verified reduced motion.');
} finally {
  run('close');
}
