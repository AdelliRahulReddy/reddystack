// One buyer question per country hub, answered with the hub's own prices (src/content/countryHubs.ts)
// or, for India, the D1 price list. Topics come from docs/STUDIO-KEYWORD-ADOPTION.md.
// Facts only: remote from Hyderabad, accounts stay in the client's name, scope in writing.
// Examples are labelled as examples; no client, result or local office is claimed.
import type { HubPackageKey } from './countryHubs';

export type HubPrices = Record<HubPackageKey, string>;

export type HubFocus = {
  label: string;
  heading: string;
  intro: string;
  /** Contact form choice the call to action opens with. */
  service: 'landing-page-basic' | 'website' | 'seo' | 'meta-ads';
  cta: string;
  /** A second, distinct package for buyers the main offer does not fit; same source page. */
  alt?: { service: 'landing-page-basic' | 'website'; cta: string };
  points: { title: string; body: string }[];
  example: { caption: string; rows: [string, string][]; note: string };
  link: { href: string; label: string };
  /** More pages for this buyer's question. These are the global pages, so their prices are in rupees (HubLocal says so). */
  related: { href: string; label: string }[];
};

/** "$249" + 750 → "$999": adds an example amount to a hub price, keeping its currency prefix. */
export function addToPrice(price: string, amount: number): string {
  const prefix = price.split(/\d/)[0];
  const value = Number(price.replace(/[^\d.]/g, '')) + amount;
  return prefix + value.toLocaleString('en-US');
}

const usAdBudget = 750; // A hypothetical media budget, labelled as an example on the page.

export function hubFocus(code: string, p: HubPrices): HubFocus | undefined {
  switch (code) {
    case 'us': {
      const budget = p.ads.split(/\d/)[0] + usAdBudget.toLocaleString('en-US');
      return {
        label: 'Facebook ads pricing',
        heading: `What ${p.ads} a month pays for, and what you pay Meta`,
        intro: `Facebook ads management covers Facebook and Instagram, and it has two separate costs. The management fee is ${p.ads} a month, fixed in writing. Your ad budget is paid by you, directly to Meta, and never passes through us.`,
        service: 'meta-ads',
        cta: 'Get a Facebook ads quote',
        points: [
          { title: 'Campaign setup', body: 'Campaigns, audiences and the route to your enquiry form or WhatsApp, set up in your own ad account.' },
          { title: 'Ad images made for you', body: 'Images for each campaign are included in the fee, not billed per design.' },
          { title: 'Weekly improvements and report', body: 'Each week we change what is not working and send a short written report.' },
          { title: 'What to send for a quote', body: 'The area you serve, the monthly ad budget you are comfortable with, what a new customer is worth to you and whether you already have an ad account.' },
        ],
        example: {
          caption: 'Example month with a hypothetical ad budget',
          rows: [
            ['Management fee, paid to ReddyStack', p.ads],
            ['Example ad budget, paid to Meta', budget],
            ['Example total for the month', addToPrice(p.ads, usAdBudget)],
          ],
          note: 'Before any applicable taxes. The ad budget is your choice and goes straight to Meta. The ad account stays in your business name.',
        },
        link: { href: '/service/meta-ads', label: 'How Meta ads management works' },
        related: [
          { href: '/landing-page-development-for-lead-generation', label: 'Landing pages for lead generation' },
          { href: '/website-development', label: 'Small business website development' },
          { href: '/industries/contractors', label: 'Websites and SEO for contractors' },
        ],
      };
    }
    case 'ca':
      return {
        label: 'Small business SEO',
        heading: `Your first month of SEO at ${p.seo} a month`,
        intro: 'Our local SEO services are a monthly plan priced in Canadian dollars, built around your Google Business Profile and website. It fits a small service business with one location or service area and a profile it can verify. The first month sets up the basics, so every report after it has something real to measure.',
        service: 'seo',
        cta: 'Request my Canadian SEO plan',
        points: [
          { title: 'Review your profile and service area', body: 'We check your Google Business Profile and agree, in writing, the cities or regions you actually serve.' },
          { title: 'Fix one priority service page', body: 'The page for your most valuable service gets clearer wording, a quote request and the on-page fixes it needs.' },
          { title: 'Count enquiries, not button taps', body: 'A tap on a call button does not confirm that a call happened. Submitted forms are counted on their own, calls and messages are checked with you, and the report lists enquiries apart from other clicks.' },
          { title: 'Send the first monthly report', body: 'A plain summary of the work done and what comes next. No figures are promised in advance.' },
        ],
        example: {
          caption: 'What a monthly report contains (sample layout, no client data)',
          rows: [
            ['Work completed', 'Profile updates, page changes and new content'],
            ['Search visibility', 'Searches, clicks and tracked rankings'],
            ['Enquiries', 'Submitted forms, plus calls and messages you confirm. Button taps are listed separately'],
            ['Next month', 'The planned work and the reason for it'],
          ],
          note: 'We need manager access to your Business Profile and Search Console. Both stay in your name.',
        },
        link: { href: '/service/seo-local-seo', label: 'See how the monthly local SEO work is done' },
        related: [
          { href: '/seo-services', label: 'SEO services and what each month includes' },
          { href: '/website-development', label: 'Business website development' },
          { href: '/blog/seo-local-seo/google-business-profile-optimization-checklist', label: 'Google Business Profile checklist' },
        ],
      };
    case 'uk':
      return {
        label: 'Fixed-price website',
        heading: `What ${p.website} buys a UK trade business`,
        intro: `A one-off price for small business website design: up to five pages, built remotely and handed over in your name. Here is how it could look for an electrician.`,
        service: 'website',
        cta: 'Get my five-page quote',
        alt: { service: 'landing-page-basic', cta: `Only need one page? ${p.landing}` },
        points: [
          { title: 'What you send', body: 'Your logo, photos of your own jobs, your list of services and the postcodes you cover.' },
          { title: 'What you get at handover', body: 'The finished site and its logins, with the domain, the website code and Search Console in your name.' },
          { title: 'One page or five?', body: `A single campaign page at ${p.landing} suits one service or one advert. Five pages suit a trade with several job types and areas to show.` },
          { title: 'Renewals and extras', body: `The build is a one-time fee. Domain and hosting renew with your provider. SEO at ${p.seo} a month and Meta ads management at ${p.ads} a month are optional, with ad spend paid to Meta. More pages, booking or payments are quoted first.` },
        ],
        example: {
          caption: 'Example: five pages for an electrician (illustrative, not client work)',
          rows: [
            ['Home', 'What you do, where you work and a quote button'],
            ['Services', 'Each job type, with photos of your own work'],
            ['Areas covered', 'The towns and postcodes you take work in'],
            ['About', 'Who you are, how long you have traded and how to reach you'],
            ['Contact', 'A postcode-first quote form, call and WhatsApp'],
          ],
          note: 'Your domain and hosting are paid by you directly.',
        },
        link: { href: '/industries/contractors', label: 'Websites for trades and contractors' },
        related: [
          { href: '/website-development', label: 'Business website development' },
          { href: '/service/seo-local-seo', label: 'Local SEO for small businesses' },
          { href: '/seo-services', label: 'SEO services and what each month includes' },
        ],
      };
    case 'sg':
      return {
        label: 'Local SEO for SMEs',
        heading: `What ${p.seo} a month adds to free Google tools`,
        intro: 'A Google Business Profile and Search Console are free. Local SEO in Singapore pays for the work around them, for one location, priced in Singapore dollars.',
        service: 'seo',
        cta: 'Request my SME SEO plan',
        points: [
          { title: 'Eligibility comes first', body: 'Google lists businesses that meet customers in person or serve an area. We confirm your outlet qualifies before any profile work.' },
          { title: 'You give access, you keep ownership', body: 'Add us as a manager on your Business Profile and Search Console. Both stay in your company’s name.' },
          { title: 'The work each month', body: 'Profile upkeep, on-page fixes and new content for your service pages, with rankings tracked and a plain monthly report.' },
          { title: 'More than one outlet', body: 'Each further branch needs its own profile details and page, so it is quoted separately before work starts.' },
        ],
        example: {
          caption: 'Example: one tuition centre outlet (illustrative)',
          rows: [
            ['Business Profile', 'Correct hours, subjects and photos for the outlet'],
            ['Service pages', 'One page per subject, with the enquiry form beside it'],
            ['Enquiry path', 'A form or WhatsApp message asking branch, subject and timing'],
          ],
          note: 'A second outlet or a booking integration is quoted separately before work starts.',
        },
        link: { href: '/service/seo-local-seo', label: 'What local SEO includes, step by step' },
        related: [
          { href: '/website-development', label: 'Business website development' },
          { href: '/seo-services', label: 'SEO services and what each month includes' },
          { href: '/blog/seo-local-seo/google-business-profile-optimization-checklist', label: 'Google Business Profile checklist' },
        ],
      };
    case 'ae':
      return {
        label: 'Remote delivery',
        heading: 'Local SEO in Dubai and websites in Abu Dhabi, delivered remotely',
        intro: `Rahul works from Hyderabad, India, with no office in the UAE. Local SEO is ${p.seo} a month and a website of up to five pages is ${p.website} one-off, both priced in dirhams.`,
        service: 'seo',
        cta: 'Request a local SEO quote in AED',
        alt: { service: 'website', cta: `Get a website quote, ${p.website}` },
        points: [
          { title: 'What we need to start', body: 'Your Google Business Profile link, the emirates and areas you serve, and your list of services.' },
          { title: 'Your accounts stay yours', body: 'You add us as a manager. The profile, domain, website and Search Console stay in your business name.' },
          { title: 'Which to buy first', body: `No working website yet? Start with the website, so your profile has somewhere to send people. Already have a site that works on a phone? Start with local SEO at ${p.seo} a month.` },
          { title: 'A website for an Abu Dhabi business', body: `Responsive website design and web development: up to five pages for ${p.website}, with WhatsApp and form enquiries, built and handed over remotely.` },
        ],
        example: {
          caption: 'Example: a Dubai home-services company (illustrative)',
          rows: [
            ['Service area', 'The communities you cover, the same on the site and profile'],
            ['Business Profile', 'Correct categories, hours and service list'],
            ['Enquiries', 'A first WhatsApp message that asks for the area and job type'],
          ],
          note: 'Meta ads management is a separate AED plan; ad spend is paid by you directly to Meta.',
        },
        link: { href: '/service/seo-local-seo', label: 'Business Profile and local SEO in detail' },
        related: [
          { href: '/website-development', label: 'Business website development' },
          { href: '/seo-services', label: 'SEO services and what each month includes' },
          { href: '/blog/seo-local-seo/google-business-profile-optimization-checklist', label: 'Google Business Profile checklist' },
        ],
      };
    case 'in':
      return {
        label: 'SEO packages in India',
        heading: `What the ${p.seo} monthly SEO package covers`,
        intro: 'One monthly SEO package with a public price, for businesses anywhere in India. Every website build already includes basic SEO, so compare the two before you decide.',
        service: 'seo',
        cta: 'Request an SEO quote',
        points: [
          { title: 'When basic SEO is enough', body: 'Every landing page and website includes basic SEO. That is enough if most customers already know your name or come by referral.' },
          { title: 'What the monthly work adds', body: 'Google Business Profile upkeep if you are eligible, on-page fixes and new pages for the searches new customers make.' },
          { title: 'Rank tracking and a report', body: 'The searches that matter to you, tracked over time, with a plain monthly report on what was done and what comes next.' },
          { title: 'One-time or recurring', body: `A website or landing page is paid once. SEO at ${p.seo} and Meta ads management at ${p.ads} are optional monthly fees for ongoing work.` },
        ],
        example: {
          caption: 'Monthly SEO package compared with one-time website charges',
          rows: [
            ['SEO', `${p.seo} a month, ongoing work`],
            ['Business website', `${p.website} once, up to 5 pages`],
            ['Landing page', `${p.landing} once, one page`],
          ],
          note: 'Basic SEO is part of both one-time builds. Domain, hosting and ad spend are paid by you directly.',
        },
        link: { href: '/blog/seo-local-seo/local-seo-cost-india', label: 'Compare local SEO costs in India' },
        related: [
          { href: '/how-much-does-a-website-cost-in-india', label: 'What a website costs in India' },
          { href: '/website-development', label: 'Business website development' },
          { href: '/service/seo-local-seo', label: 'Local SEO and Google Business Profile' },
        ],
      };
    default:
      return undefined;
  }
}
