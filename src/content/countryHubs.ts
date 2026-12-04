// Wording and prices for the country hubs (/ae, /us, /uk, /ca, /sg) and the homepage
// country rows. Prices are the owner's approved list (2026-12-04), fixed per currency:
// they are not converted from rupees at runtime. Facts used: run by Rahul Reddy from
// Hyderabad, India; the client owns the site and accounts; written updates.
// No local office, client or result is claimed.
// The registry (codes, hreflang, published) stays in MarketConfig.
// shortcut: hub prices live here, not in D1 (its currency column allows only INR and USD); move them to D1 if the owner wants to edit them in Admin.

export type HubCopy = {
  /** The country as it reads in a sentence ("the UAE", "the UK", "Singapore"). */
  place: string;
  /** The currency in words, for sentences ("pounds"). */
  currencyName: string;
  /** One line on the homepage "Where we work" row. */
  summary: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Plain facts shown beside the hero: where we are, time difference, how we work. */
  facts: string;
  localNotes: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
};

export type HubPackageKey = 'landing' | 'website' | 'seo' | 'ads';

/** The four priced packages every hub shows; `service` is the contact form choice it opens with. */
export const hubPackages: { key: HubPackageKey; service: string; title: string; cta: string; body: string; monthly: boolean; includes: string[]; note?: string }[] = [
  {
    key: 'landing',
    service: 'landing-page-basic',
    title: 'Landing page',
    cta: 'Start a landing page',
    body: 'One fast page with one job: turn visitors into enquiries.',
    monthly: false,
    includes: ['WhatsApp, call and form buttons', 'Every enquiry sent to your phone', 'SEO basics and speed checks', 'Live in 5 to 7 days'],
  },
  {
    key: 'website',
    service: 'website',
    title: 'Business website',
    cta: 'Start a website',
    body: 'A full website for your business: home, services, about, contact and more.',
    monthly: false,
    includes: ['Up to 5 pages', 'Enquiry form, WhatsApp and call buttons', 'Basic SEO and Search Console', 'Live in 2 to 3 weeks'],
  },
  {
    key: 'seo',
    service: 'seo',
    title: 'SEO',
    cta: 'Start SEO',
    body: 'Show up on Google when people nearby search for what you sell.',
    monthly: true,
    includes: ['Google Business Profile', 'On page fixes and new content', 'Rank tracking', 'A plain monthly report'],
  },
  {
    key: 'ads',
    service: 'meta-ads',
    title: 'Meta ads',
    cta: 'Start Meta ads',
    body: 'Facebook and Instagram ads that bring messages and calls, run for you.',
    monthly: true,
    includes: ['Campaign setup', 'Ad images made for you', 'Weekly improvements', 'A weekly written report'],
    note: 'Ad spend is paid by you, directly to Meta.',
  },
];

/** ISO currency of each hub's prices (for schema). */
export const hubCurrency: Record<string, string> = { ae: 'AED', us: 'USD', uk: 'GBP', ca: 'CAD', sg: 'SGD' };

/** Approved prices per hub, written exactly as shown. */
export const hubPrices: Record<string, Record<HubPackageKey, string>> = {
  ae: { landing: 'AED 729', website: 'AED 1,649', seo: 'AED 729', ads: 'AED 919' },
  us: { landing: '$199', website: '$449', seo: '$199', ads: '$249' },
  uk: { landing: '£159', website: '£359', seo: '£159', ads: '£199' },
  ca: { landing: 'C$279', website: 'C$619', seo: 'C$279', ads: 'C$349' },
  sg: { landing: 'S$269', website: 'S$599', seo: 'S$269', ads: 'S$339' },
};

const p = hubPrices;

const ownership = {
  question: 'Who owns the website and the accounts?',
  answer: 'Your business does. The domain, the website code, Search Console and any ad accounts stay in your name, and you keep access to everything we set up.',
};

const pricing = (currencyName: string) => ({
  question: 'What do the prices include?',
  answer: `Each package lists what is included, priced in ${currencyName} and fixed in writing before work starts. Automations, a content dashboard or anything else get a fixed custom quote. Your domain, hosting and ad spend are paid by you directly.`,
});

export const hubCopy: Record<string, HubCopy> = {
  in: {
    place: 'India',
    currencyName: 'rupees',
    summary: 'Public prices in rupees for businesses anywhere in India.',
    title: '', description: '', h1: '', intro: '', facts: '', localNotes: [], faqs: [],
  },
  ae: {
    place: 'the UAE',
    currencyName: 'dirhams',
    summary: 'Websites, SEO and Meta ads, with prices in dirhams.',
    title: 'Website Design and SEO in Dubai and Abu Dhabi | ReddyStack',
    description:
      'Website design, SEO and Meta ads for businesses in Dubai, Abu Dhabi and Sharjah. Landing pages from AED 729, websites from AED 1,649, prices fixed upfront.',
    h1: 'Website design and SEO for businesses in Dubai, Abu Dhabi and Sharjah',
    intro:
      'We build your website, help buyers in the UAE find you on Google, run your Facebook and Instagram ads, and send every enquiry to your phone. Prices are in dirhams and fixed before any work starts.',
    facts:
      'Run remotely from Hyderabad, India, which is 1 hour 30 minutes ahead of the UAE. Updates are written, so you review the work when it suits you.',
    localNotes: [
      { title: 'Found on google.ae', body: 'We set up Google Search Console for your site, and a Google Business Profile if customers visit you, so you can see which searches bring people in.' },
      { title: 'A page for each area you serve', body: 'If you serve Dubai, Abu Dhabi or Sharjah, each area you actually serve can have its own page, instead of one page trying to rank everywhere.' },
      { title: 'WhatsApp when your customers prefer it', body: 'Your site can open a WhatsApp chat with a message that already names the page the customer was reading, so you know what they want before you reply.' },
    ],
    faqs: [
      { question: 'How much does website design cost in Dubai with you?', answer: `A landing page is ${p.ae.landing} and a business website of up to 5 pages is ${p.ae.website}. SEO is ${p.ae.seo} a month and Meta ads management ${p.ae.ads} a month, with ad spend paid by you to Meta.` },
      { question: 'Do you have an office in the UAE?', answer: 'No. ReddyStack is run by Rahul Reddy from Hyderabad, India, and works with UAE businesses remotely over WhatsApp, email and scheduled calls.' },
      pricing('dirhams'),
      { question: 'Can you show work for UAE clients?', answer: 'Not yet. The work on this page is labelled as client work or our own projects, and none of it is from the UAE. We will not invent local case studies.' },
      ownership,
    ],
  },
  us: {
    place: 'the US',
    currencyName: 'US dollars',
    summary: 'Websites, SEO and Meta ads, with prices in US dollars.',
    title: 'Affordable Web Design, SEO and Meta Ads in the US | ReddyStack',
    description:
      'Affordable website design, SEO and Facebook ads for US small businesses. Landing pages from $199, websites from $449, fixed prices in US dollars.',
    h1: 'Affordable web design, SEO and Meta ads for US businesses',
    intro:
      'A fast website, the SEO that helps local customers find you on Google, Facebook and Instagram ads run for you, and every call and form sent straight to your phone. Prices are in US dollars and fixed before we start.',
    facts:
      'Run remotely from Hyderabad, India, which is 9 hours 30 minutes to 13 hours 30 minutes ahead of the mainland US, depending on your time zone and the season. Work happens while you sleep, and updates are written.',
    localNotes: [
      { title: 'Found on Google near you', body: 'Search Console, a sitemap and, for businesses customers visit, a Google Business Profile, so you can see the searches that bring calls.' },
      { title: 'Pages for the cities you serve', body: 'Location pages only for the cities and towns you really cover, written for the people searching there, never copied city by city.' },
      { title: 'Calls and forms first', body: 'Most US customers call or fill a form, so those buttons come first on your site, and every enquiry tells you which page it came from.' },
    ],
    faqs: [
      { question: 'Are you based in the US?', answer: 'No. Rahul Reddy runs ReddyStack from Hyderabad, India, and works with US businesses remotely by email, WhatsApp and calls booked in advance.' },
      pricing('US dollars'),
      { question: 'Do you have US case studies?', answer: 'Not yet. Every project shown is labelled as client work or our own, and none of it is from the US. We would rather show less than claim more.' },
      ownership,
    ],
  },
  uk: {
    place: 'the UK',
    currencyName: 'pounds',
    summary: 'Websites, SEO and Meta ads, with prices in pounds.',
    title: 'Website Design Packages, SEO and Meta Ads in the UK | ReddyStack',
    description:
      'Website design packages, SEO and Facebook ads for UK businesses. See the website design cost upfront: landing pages from £159, websites from £359.',
    h1: 'Website design packages, SEO and Meta ads for UK businesses',
    intro:
      'A fast website, the SEO that helps people across the UK find you on Google, Facebook and Instagram ads run for you, and every enquiry sent straight to your phone or inbox. Prices are in pounds and fixed before we start.',
    facts:
      'Run remotely from Hyderabad, India, which is 5 hours 30 minutes ahead of the UK in winter and 4 hours 30 minutes ahead in summer. Your morning is our afternoon, and updates are written so nothing waits on a call.',
    localNotes: [
      { title: 'Found on google.co.uk', body: 'Search Console, a sitemap and, for businesses customers visit, a Google Business Profile, set up so you can see the searches and pages that bring enquiries.' },
      { title: 'Pages for the towns you serve', body: 'Location pages only for the places you really cover, written for the people searching there, never copied town by town.' },
      { title: 'Enquiries in the right inbox', body: 'Forms, calls and WhatsApp messages go to the phone or email address you choose, with the page and campaign that brought each one.' },
    ],
    faqs: [
      { question: 'How much does website design cost in the UK?', answer: `With us, a landing page is ${p.uk.landing} and a business website of up to 5 pages is ${p.uk.website}. SEO is ${p.uk.seo} a month and Meta ads management ${p.uk.ads} a month, with ad spend paid by you to Meta.` },
      { question: 'Are you based in the UK?', answer: 'No. Rahul Reddy runs ReddyStack from Hyderabad, India, and works with UK businesses remotely by email, WhatsApp and calls booked in advance.' },
      pricing('pounds'),
      { question: 'Do you have UK case studies?', answer: 'Not yet. Every project shown is labelled as client work or our own, and none of it is from the UK. We would rather show less than claim more.' },
      ownership,
    ],
  },
  ca: {
    place: 'Canada',
    currencyName: 'Canadian dollars',
    summary: 'Websites, SEO and Meta ads, with prices in Canadian dollars.',
    title: 'Affordable SEO, Websites and Meta Ads in Canada | ReddyStack',
    description:
      'Affordable SEO services, websites and Facebook ads for small businesses across Canada. Landing pages from C$279, SEO from C$279 a month, prices fixed upfront.',
    h1: 'Affordable SEO, websites and Meta ads for Canadian businesses',
    intro:
      'We build a fast website, set up the SEO that helps local customers find you on Google, run your Facebook and Instagram ads, and send every enquiry to your phone. Prices are in Canadian dollars and fixed before we start.',
    facts:
      'Run remotely from Hyderabad, India, which is 8 to 13 hours 30 minutes ahead of Canada, depending on your province and the season. Work happens while you sleep, and updates are written.',
    localNotes: [
      { title: 'Found on google.ca', body: 'Search Console, a sitemap and, for businesses customers visit, a Google Business Profile, so you can see the searches that bring enquiries.' },
      { title: 'Pages for the places you serve', body: 'If you cover several cities or towns, each one you really serve can have its own page, written for the people searching there.' },
      { title: 'Calls and forms first', body: 'Customers can call, fill a short form or message you, and every enquiry tells you which page it came from.' },
    ],
    faqs: [
      { question: 'Are you based in Canada?', answer: 'No. Rahul Reddy runs ReddyStack from Hyderabad, India, and works with Canadian businesses remotely by email, WhatsApp and calls booked in advance.' },
      pricing('Canadian dollars'),
      { question: 'Do you have Canadian case studies?', answer: 'Not yet. Every project shown is labelled as client work or our own, and none of it is from Canada. We would rather show less than claim more.' },
      ownership,
    ],
  },
  sg: {
    place: 'Singapore',
    currencyName: 'Singapore dollars',
    summary: 'Websites, SEO and Meta ads, with prices in Singapore dollars.',
    title: 'Web Design and Local SEO in Singapore, Fixed Prices | ReddyStack',
    description:
      'Web design prices for Singapore businesses: landing pages from S$269, websites from S$599, plus local SEO and Meta ads. Fixed prices, agreed before work starts.',
    h1: 'Web design and local SEO for Singapore businesses, at fixed prices',
    intro:
      'We build a website that loads fast on a phone, help people in Singapore find you on Google, run your Facebook and Instagram ads, and send every enquiry to your phone. Prices are in Singapore dollars and fixed before we start.',
    facts:
      'Run remotely from Hyderabad, India. Singapore is 2 hours 30 minutes ahead of India, so your afternoon is our working morning. Updates are written, and calls are booked in advance.',
    localNotes: [
      { title: 'Found on google.com.sg', body: 'Search Console and a sitemap from day one, plus a Google Business Profile if customers come to you, so you can see what people search before they enquire.' },
      { title: 'Fast on a phone', body: 'Pages are built to load quickly on mobile data, and we measure them with Google PageSpeed Insights before launch.' },
      { title: 'WhatsApp or a form, their choice', body: 'Customers can message you on WhatsApp, call or fill a short form, and every route tells you which page they came from.' },
    ],
    faqs: [
      { question: 'Do you have a team in Singapore?', answer: 'No. ReddyStack is one founder, Rahul Reddy, working from Hyderabad, India, with Singapore businesses remotely over WhatsApp, email and booked calls.' },
      pricing('Singapore dollars'),
      { question: 'What is the web design price in Singapore?', answer: `With us, a landing page is ${p.sg.landing} and a business website of up to 5 pages is ${p.sg.website}. Local SEO is ${p.sg.seo} a month and Meta ads management ${p.sg.ads} a month, with ad spend paid by you to Meta.` },
      { question: 'Have you worked with Singapore businesses?', answer: 'Not yet. The projects on this page are labelled as client work or our own, and none is from Singapore. We do not make up local results.' },
      ownership,
    ],
  },
};
