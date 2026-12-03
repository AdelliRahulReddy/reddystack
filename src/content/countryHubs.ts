// Wording for the country hubs (/ae, /uk, /sg) and the homepage country cards.
// Draft for the owner to approve (2026-12-03). Facts used: run by Rahul Reddy
// from Hyderabad, India; quotes abroad in US dollars; the client owns the site
// and accounts; written updates. No local office, client or result is claimed.
// The registry (codes, hreflang, services, published) stays in MarketConfig.

import type { MarketServiceSlug } from '@/data/MarketConfig';

export type HubCopy = {
  /** The country as it reads in a sentence ("the UAE", "the UK", "Singapore"). */
  place: string;
  /** One line on the homepage "Where we work" card. */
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

/** What each service includes, shown on every hub that offers it. */
export const hubServiceCopy: Record<Exclude<MarketServiceSlug, 'meta-ads'>, { title: string; body: string; includes: string[] }> = {
  'website-development': {
    title: 'Website development',
    body: 'A fast website or landing page that explains what you sell and turns visitors into enquiries. You own the code and the domain.',
    includes: ['Design and build, mobile first', 'Contact form, WhatsApp and call buttons', 'Page titles and structure search engines can read'],
  },
  'seo-services': {
    title: 'SEO setup',
    body: 'The groundwork search engines need before anyone can find you: clean structure, fast pages, Google Search Console and, if you serve customers in person, a Google Business Profile.',
    includes: ['Technical checks and fixes', 'Search Console and sitemap set up', 'Business Profile set up where it fits'],
  },
  'whatsapp-automation': {
    title: 'Enquiry automation',
    body: 'Every form, WhatsApp chat and call reaches your phone or inbox, tagged with the page and campaign that brought it, so you can see what works.',
    includes: ['Form and WhatsApp routing', 'Source page and campaign on every enquiry', 'A plain report of what came in'],
  },
};

export const hubCopy: Record<string, HubCopy> = {
  in: {
    place: 'India',
    summary: 'Public prices in rupees for businesses anywhere in India.',
    title: '', description: '', h1: '', intro: '', facts: '', localNotes: [], faqs: [],
  },
  ae: {
    place: 'the UAE',
    summary: 'Websites, SEO and enquiry automation, with a fixed quote in US dollars.',
    title: 'Websites, SEO and Enquiry Automation for UAE Businesses | ReddyStack',
    description:
      'Websites, SEO setup and enquiry automation for businesses in Dubai, Abu Dhabi and across the UAE. Built remotely by one founder, with a fixed quote in US dollars.',
    h1: 'Websites, SEO and enquiry automation for UAE businesses',
    intro:
      'We build your website, set up the SEO that helps buyers in the UAE find you on Google, and route every form, WhatsApp chat and call to your phone. You get a fixed quote in US dollars before any work starts.',
    facts:
      'Run remotely from Hyderabad, India, which is 1 hour 30 minutes ahead of the UAE. Updates are written, so you review the work when it suits you.',
    localNotes: [
      { title: 'Found on google.ae', body: 'We set up Google Search Console for your site, and a Google Business Profile if customers visit you, so you can see which searches bring people in.' },
      { title: 'A page for each area you serve', body: 'If you serve Dubai, Abu Dhabi or Sharjah, each area you actually serve can have its own page, instead of one page trying to rank everywhere.' },
      { title: 'WhatsApp when your customers prefer it', body: 'Your site can open a WhatsApp chat with a message that already names the page the customer was reading, so you know what they want before you reply.' },
    ],
    faqs: [
      { question: 'Do you have an office in the UAE?', answer: 'No. ReddyStack is run by Rahul Reddy from Hyderabad, India, and works with UAE businesses remotely over WhatsApp, email and scheduled calls.' },
      { question: 'How do you price work for UAE businesses?', answer: 'You get a fixed quote in US dollars before any work starts, based on what you need. Your domain and any paid tools stay in your name and are paid by you directly.' },
      { question: 'Can you show work for UAE clients?', answer: 'Not yet. The work on this page is labelled as client work or our own projects, and none of it is from the UAE. We will not invent local case studies.' },
      { question: 'Who owns the website and the accounts?', answer: 'Your business does. The domain, the website code, Search Console and any ad accounts stay in your name, and you keep access to everything we set up.' },
    ],
  },
  uk: {
    place: 'the UK',
    summary: 'Websites, SEO and enquiry automation, with a fixed quote in US dollars.',
    title: 'Websites, SEO and Enquiry Automation for UK Businesses | ReddyStack',
    description:
      'Websites, SEO setup and enquiry automation for UK businesses in London, Manchester and beyond. Built remotely by one founder, with a fixed quote in US dollars first.',
    h1: 'Websites, SEO and enquiry automation for UK businesses',
    intro:
      'A fast website, the SEO groundwork that helps people across the UK find you on Google, and every enquiry sent straight to your phone or inbox. One person does the work, and you get a fixed quote in US dollars first.',
    facts:
      'Run remotely from Hyderabad, India, which is 5 hours 30 minutes ahead of the UK in winter and 4 hours 30 minutes ahead in summer. Your morning is our afternoon, and updates are written so nothing waits on a call.',
    localNotes: [
      { title: 'Found on google.co.uk', body: 'Search Console, a sitemap and, for businesses customers visit, a Google Business Profile, set up so you can see the searches and pages that bring enquiries.' },
      { title: 'Pages for the towns you serve', body: 'Location pages only for the places you really cover, written for the people searching there, never copied town by town.' },
      { title: 'Enquiries in the right inbox', body: 'Forms, calls and WhatsApp messages go to the phone or email address you choose, with the page and campaign that brought each one.' },
    ],
    faqs: [
      { question: 'Are you based in the UK?', answer: 'No. Rahul Reddy runs ReddyStack from Hyderabad, India, and works with UK businesses remotely by email, WhatsApp and calls booked in advance.' },
      { question: 'Do you quote in pounds?', answer: 'Quotes outside India are fixed in US dollars and agreed in writing before work starts. Your domain and any paid tools are billed to you directly.' },
      { question: 'Do you have UK case studies?', answer: 'Not yet. Every project shown is labelled as client work or our own, and none of it is from the UK. We would rather show less than claim more.' },
      { question: 'Who owns what you build?', answer: 'You do. The website, the domain, Search Console and any ad accounts are set up in your business name and stay yours.' },
    ],
  },
  sg: {
    place: 'Singapore',
    summary: 'Websites, SEO and enquiry automation, with a fixed quote in US dollars.',
    title: 'Websites, SEO and Enquiry Automation for Singapore Businesses | ReddyStack',
    description:
      'Websites, SEO setup and enquiry automation for businesses across Singapore. Built remotely by one founder in India, with a fixed quote in US dollars before work starts.',
    h1: 'Websites, SEO and enquiry automation for Singapore businesses',
    intro:
      'We build a website that loads fast on a phone, set up the SEO that helps people in Singapore find you on Google, and send every enquiry to your phone with the page it came from. The quote is fixed in US dollars before we start.',
    facts:
      'Run remotely from Hyderabad, India. Singapore is 2 hours 30 minutes ahead of India, so your afternoon is our working morning. Updates are written, and calls are booked in advance.',
    localNotes: [
      { title: 'Found on google.com.sg', body: 'Search Console and a sitemap from day one, plus a Google Business Profile if customers come to you, so you can see what people search before they enquire.' },
      { title: 'Fast on a phone', body: 'Pages are built to load quickly on mobile data, and we measure them with Google PageSpeed Insights before launch.' },
      { title: 'WhatsApp or a form, their choice', body: 'Customers can message you on WhatsApp, call or fill a short form, and every route tells you which page they came from.' },
    ],
    faqs: [
      { question: 'Do you have a team in Singapore?', answer: 'No. ReddyStack is one founder, Rahul Reddy, working from Hyderabad, India, with Singapore businesses remotely over WhatsApp, email and booked calls.' },
      { question: 'How is the price set for Singapore?', answer: 'You get a fixed quote in US dollars, agreed in writing before any work starts. Your domain and any paid tools stay in your name and are billed to you.' },
      { question: 'Have you worked with Singapore businesses?', answer: 'Not yet. The projects on this page are labelled as client work or our own, and none is from Singapore. We do not make up local results.' },
      { question: 'Will the website and accounts be mine?', answer: 'Yes. The site, the domain, Search Console and any ad accounts are in your business name, and you keep full access.' },
    ],
  },
};
