import type { IntentLandingPage } from '../IntentLandingPagesData';

// Budget guidance shared by the above-limit and unavailable-price states.
export const under10000Guidance: Partial<IntentLandingPage> = {
  navLabel: 'Website budget guide',
  shortTitle: 'website budgeting',
  metaTitle: 'Planning a Website Budget Under Rs. 10,000 | ReddyStack',
  metaDescription:
    'Planning a website on a budget under Rs. 10,000? What that budget can and cannot cover, which costs sit outside any build, and how to compare quotes.',
  headline: 'Website development under 10000: what that budget can and cannot cover.',
  intro:
    'The current landing page price is at least Rs. 10,000. If your budget is lower, decide which parts of your website can wait.',
  heroHighlights: [
    'Plan a small first release',
    'Get a written quote before committing',
    'Domain and hosting are always paid separately',
  ],
  fitTitle: 'Who this guidance is for',
  fitIntro:
    'Founders, freelancers, local businesses and small teams with a fixed budget who want to know what a first website realistically costs before they commit.',
  fitBullets: [
    'You have a fixed budget and want to know what it can cover',
    'You are comparing quotes and want to check what each one includes',
    'You want to plan a first release now and add to it later',
  ],
  processTitle: 'Three steps before you ask for a quote',
  processSteps: [
    { label: '01. Set the full budget', text: 'Separate the build from domain, hosting and paid tools, which are paid directly.' },
    { label: '02. Cut to one goal', text: 'Keep the first release to one page and one action, using content you already have.' },
    { label: '03. Compare in writing', text: 'Ask for the scope and price in writing, including any recurring costs.' },
  ],
  includedTitle: 'What a budget under Rs. 10,000 has to leave out',
  includedBullets: [
    'More than one page: separate pages for each service take more design and writing time',
    'Online stores, payments, customer logins and dashboards',
    'Ongoing SEO work after launch',
    'Your domain, hosting and paid tools, which are paid directly whatever the build costs',
  ],
  whyTitle: 'How to plan if your budget is fixed',
  whyParagraphs: [
    'Decide whether the figure is the build budget or everything you can spend, including domain, hosting and any paid tools. Those are paid by you directly and are not part of any ReddyStack package.',
    'If the budget cannot move, keep the first release to one page with one action, using copy and photos you already have. Ask any provider for the scope in writing so you can compare like with like.',
  ],
  pricingTitle: 'What to ask before paying',
  pricingText:
    'Ask for a written price that separates the build from hosting, domain renewal and optional monthly SEO.',
  finalCtaTitle: 'Ask what your budget can cover.',
  finalCtaText:
    'Tell us your budget and the one thing the website must do. Rahul will tell you plainly whether a current package fits, before you pay anything.',
  faqItems: [
    {
      question: 'Can I get a website under Rs. 10,000?',
      answer:
        'The current landing page price starts at Rs. 10,000 or more. Ask for a written quote and budget for your domain and hosting separately.',
      some_features: ['Budget', 'Current Packages'],
    },
    {
      question: 'What usually does not fit in a small website budget?',
      answer:
        'More than one page, an online store or payments, customer logins, dashboards, several languages and monthly SEO work.',
      some_features: ['Scope Limits'],
    },
    {
      question: 'Will a budget website rank on Google immediately?',
      answer:
        'No website can guarantee rankings. A small site can be built with search basics, but visibility depends on useful content, time and ongoing work.',
      some_features: ['SEO Basics'],
    },
  ],
  priceSlugs: ['landing-page-basic', 'website'],
  contactService: null,
};
