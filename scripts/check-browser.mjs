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

  // Mobile: no sideways scroll, menu is a dialog that Escape closes.
  run('set', 'viewport', '390', '844');
  for (const path of ['/in', '/ae', '/uk', '/sg']) {
    run('open', `${base}${path}`);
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
  console.log('Verified cost guide package selection and source on mobile.');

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
  console.log('Verified mobile menu and overflow, validation, failed-send recovery, early mobile CTA, service mapping, rupee budgets, lead analytics (leads vs taps) and the mobile quote flow. No email sent and no quote saved.');

  // A correct hash alone can hide a scroll interrupted by the closing menu.
  function openMobileMenu() {
    run('find', 'role', 'button', 'click', '--name', 'Open menu');
    run('wait', '[role=dialog]');
    run('wait', '--fn', `document.querySelector('[role=dialog]').getAnimations({subtree:true})
      .every(a => a.effect.getComputedTiming().endTime === Infinity || a.playState === 'finished')`);
  }
  for (const [path, target] of [['/', '#local-pricing'], ['/us', '#prices']]) {
    run('open', base + path);
    run('wait', '--load', 'networkidle');
    openMobileMenu();
    run('click', `[role="dialog"] a[href="${target}"]`);
    run('wait', '--fn', `!document.querySelector('[role=dialog]') && document.activeElement === document.querySelector('${target}')`);
    const top = evaluate(`document.querySelector('${target}').getBoundingClientRect().top`);
    assert.ok(top >= 0 && top < 350, `${path} mobile pricing should be visible, got ${top}`);
  }
  console.log('Verified mobile pricing jumps and keyboard focus.');

  if (local) {
    // Exercise the real links and browser storage without posting to the wall.
    openMobileMenu();
    run('click', '[role=dialog] a[href="/community"]');
    run('wait', '.club-nav');
    assert.equal(evaluate('document.querySelector(".opening-path[aria-current=page]")?.pathname'), '/community');
    run('click', '.club-nav a[href*="view=learn"]');
    run('wait', '#lessons');
    assert.equal(evaluate('document.querySelector(".site-opening")'), null, 'Keep the intro off lessons');
    const lesson = '#lessons details:first-of-type';
    const mark = lesson + ' .bk-mark';
    run('click', lesson + ' summary');
    const initial = evaluate(`document.querySelector('${mark}').ariaPressed`);
    run('click', mark);
    run('wait', '--fn', `document.querySelector('${mark}').ariaPressed !== "${initial}"`);
    run('reload');
    run('wait', '--load', 'networkidle');
    assert.notEqual(evaluate(`document.querySelector('${mark}').ariaPressed`), initial, 'Lesson progress survives reload');
    if (!evaluate(`document.querySelector('${lesson}').open`)) run('click', lesson + ' summary');
    run('click', mark);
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
