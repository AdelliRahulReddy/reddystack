// Plain-words copy for the offer, written for a business owner with no
// marketing background. Wording only: names, prices and the guarantee itself
// always come from the database (bundles, services, settings).

export const offerHeadline = 'More customer enquiries, set up in 7 days.';

export const offerSentence =
  'We build your enquiry page, run your Facebook and Instagram ads, and send every WhatsApp chat, call and form straight to your phone.';

/** Public display name of the lead offer. The database bundle name is unchanged; pages show this label. */
export const planLabel = '7 day enquiry plan';

/** What the lead offer includes, in plain words (the database description stays the formal version). */
export const offerIncludes = [
  { title: 'Your enquiry page', body: 'One tap to WhatsApp, call or a form.' },
  { title: 'Facebook and Instagram ads', body: 'One campaign, shown to people near you.' },
  { title: 'Ad images made for you', body: 'In your colours, with your offer.' },
  { title: 'Every enquiry tracked', body: 'You see which ad brought it.' },
  { title: '7 days of improvements', body: 'Written updates, no daily calls.' },
  { title: 'One plain report', body: 'Spend, enquiries and what to do next.' },
] as const;

/** The customer journey the explainer animates. */
export const journeySteps = [
  { title: 'A customer sees your ad', body: 'On Facebook or Instagram, near where you work.' },
  { title: 'They message, call or fill a form', body: 'WhatsApp, a call or a short form.' },
  { title: 'The enquiry reaches your phone', body: 'With the ad it came from, ready to reply.' },
] as const;

/** Plain names for the doors a customer can use. */
export const enquiryDoors = ['WhatsApp chats', 'Phone calls', 'Instagram messages', 'Form fills'] as const;

/** How a project runs (Process page and homepage). The advance percentage comes from settings. */
export const processSteps = [
  { title: 'Tell us what you need', body: 'Pick the services in the price calculator, or just describe your business. We agree the exact work and price before anything starts.' },
  { title: 'Pay the advance', body: 'The advance books the work. The rest is paid on delivery.' },
  { title: 'We build and run it', body: 'We do the work and send written updates as we go. You review at agreed points, with no daily calls needed.' },
  { title: 'You get the report', body: 'You receive everything agreed, plus a plain summary of what was done and what to check next.' },
] as const;

/*
 * Homepage copy, written to landing-page-design (one offer, one action, plain
 * words, no hyphens). Facts only: prices, the promise and the advance come
 * from the database and settings at render time.
 */


/** The one action, word for word the same at the top and the bottom of every page. */
export const primaryCta = 'Get my free plan';


/** How working with us goes, in three steps. The advance percentage comes from settings. */
export const howSteps = [
  { title: 'Tell us about your business', body: 'Fill a two minute form or message us on WhatsApp. Rahul replies with a plan and a fixed price.' },
  { title: 'We build and go live', body: 'Pay the advance and we build what you picked: a landing page goes live in 5 to 7 days. The rest is paid on delivery.' },
  { title: 'Enquiries reach your phone', body: 'Customers message, call or fill the form. Every week you get a plain report on what came in.' },
] as const;

/**
 * Real client results. Empty until the owner sends numbers; the section stays
 * hidden while empty, so nothing invented is ever shown.
 */
export const clientResults: { client: string; result: string; detail: string }[] = [];

/**
 * Owner-approved FAQ (2026-11-17), written from facts already on the site.
 * Shown, and published as FAQ schema, whenever the faqs table is empty;
 * answers added in Admin, Content replace it.
 */
export const defaultFaqs = [
  { question: 'What does it cost?', answer: 'A landing page is ₹5,999 and a business website is ₹19,999, one time. SEO is ₹9,999 a month and Meta ads management ₹14,999 a month. Automations and anything else get a fixed custom quote.' },
  { question: 'Is ad spend included?', answer: 'No. You choose your ad budget and pay Meta directly from your own ad account. Our price covers the setup and the work.' },
  { question: 'What exactly do I get?', answer: 'Each service on the pricing page lists what is included and what is not. Every website comes with WhatsApp, call and form buttons, and every enquiry is sent to your phone.' },
  { question: 'How fast will it be live?', answer: 'A landing page in 5 to 7 days and a business website in 2 to 3 weeks, once the advance is paid and we have your business details. Meta ads go live within days.' },
  { question: 'How do I pay?', answer: 'An advance books the work and the rest is paid on delivery. Sending an enquiry or saving a quote never starts paid work.' },
  { question: 'Do I need to join calls or learn any tools?', answer: 'No. We send written updates as we go, and you review the work at agreed points.' },
  { question: 'Who will I work with?', answer: 'Rahul Reddy, the founder, based in Hyderabad, who answers every enquiry personally.' },
  { question: 'Do you work outside Hyderabad?', answer: 'Yes. We work with businesses anywhere in India, over WhatsApp and phone.' },
  { question: 'Who owns the ad account and the page?', answer: 'Your business does. The ad account stays in your name, and you keep access to everything we set up.' },
] as const;

/** Homepage hero (owner's word 2026-12-03): short headline, one sentence. */
/** The global homepage ("/"). */
export const hero = {
  heading: 'Websites and ads that bring you enquiries',
  intro: 'We build your website, get you found on Google, run your Meta ads and send every enquiry to your phone.',
} as const;

/** The India page ("/in"): the same promise, with prices in rupees below. */
export const indiaHero = {
  heading: 'Websites and ads that bring Indian businesses enquiries',
  intro: 'Websites, local SEO and WhatsApp enquiries for businesses across India, with prices in rupees. Start with a landing page or a business website, then add SEO or Meta ads when you need them.',
} as const;

/** FAQ on the global homepage: no rupee prices and no India-only answers (those stay on /in). */
export const globalFaqs = [
  { question: 'Which countries do you work with?', answer: 'Businesses anywhere in India, with public rupee prices on the India page, and businesses in the UAE, the US, the UK, Canada and Singapore, each with its own page and prices in local currency. Anywhere else, ask for a quote.' },
  { question: 'How is the price set?', answer: 'You get a fixed price in writing before any work starts. Sending an enquiry is free and never starts paid work.' },
  { question: 'Is ad spend included?', answer: 'No. You choose your ad budget and pay Meta directly from your own ad account. Our price covers the setup and the work.' },
  { question: 'Do I need to join calls or learn any tools?', answer: 'No. We send written updates as we go, and you review the work at agreed points.' },
  { question: 'Who will I work with?', answer: 'Rahul Reddy, the founder, based in Hyderabad, India, who answers every enquiry personally over WhatsApp, phone or email.' },
  { question: 'Who owns the ad account and the website?', answer: 'Your business does. The ad account stays in your name, and you keep access to everything we set up.' },
] as const;

/**
 * The four things we run (homepage cards and hero picture). `slugs` are the
 * service rows whose lowest price is shown; an empty list means it comes
 * free with every website (bigger automations are a custom quote).
 */
export const homeServices = [
  { key: 'website', icon: 'page', title: 'Website', line: 'A fast website or landing page that turns visitors into enquiries.', slugs: ['landing-page-basic', 'website'], href: '/website-development' },
  { key: 'seo', icon: 'google', title: 'SEO', line: 'Show up on Google when buyers search for what you sell.', slugs: ['seo'], href: '/seo-services' },
  { key: 'ads', icon: 'ads', title: 'Meta ads', line: 'Facebook and Instagram ads that bring messages and calls, not just likes.', slugs: ['meta-ads'], href: '/service/meta-ads' },
  { key: 'automation', icon: 'bell', title: 'Automation', line: 'Every WhatsApp, call and form reaches your phone, with the ad that brought it.', slugs: [], href: '/pricing' },
] as const;
