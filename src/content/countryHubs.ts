// Wording and prices for the country hubs (/ae, /us, /uk, /ca, /sg) and the homepage
// country rows. Prices are the owner's approved list (2026-12-23), fixed per currency:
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
  localHeading: string;
  proofIntro: string;
  localNotes: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
};

export type HubPackageKey = 'landing' | 'website' | 'seo' | 'ads';

/** The four priced packages every hub shows; `service` is the contact form choice it opens with. */
export const hubPackages: { key: HubPackageKey; service: string; title: string; cta: string; body: string; monthly: boolean; includes: string[]; note?: string }[] = [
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
  ae: { seo: 'AED 1,299', landing: 'AED 899', website: 'AED 2,499', ads: 'AED 1,299' },
  us: { seo: '$349', landing: '$249', website: '$699', ads: '$349' },
  uk: { seo: '£249', landing: '£199', website: '£499', ads: '£279' },
  ca: { seo: 'C$479', landing: 'C$349', website: 'C$899', ads: 'C$479' },
  sg: { seo: 'S$449', landing: 'S$329', website: 'S$799', ads: 'S$449' },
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

/** Time difference to India, stated as plain arithmetic (India has no daylight saving). */
const timeDifference: Record<string, string> = {
  ae: 'The UAE is 90 minutes behind India all year.',
  us: 'India is 10 hours 30 minutes ahead of US Eastern time in winter (9 hours 30 minutes in summer) and 13 hours 30 minutes ahead of Pacific time in winter (12 hours 30 minutes in summer).',
  uk: 'India is 5 hours 30 minutes ahead of the UK in winter and 4 hours 30 minutes ahead during British Summer Time.',
  ca: 'India is 10 hours 30 minutes ahead of Toronto in winter (9 hours 30 minutes in summer) and 13 hours 30 minutes ahead of Vancouver in winter (12 hours 30 minutes in summer).',
  sg: 'Singapore is 2 hours 30 minutes ahead of India all year.',
};

/** Payment and time zone, answered the same way on every hub: no payment provider is claimed, the method is agreed in writing. */
const payment = (code: string, place: string, currencyName: string) => ({
  question: `How do payment and time zones work for ${place}?`,
  answer: `Your quote is fixed in ${currencyName} and in writing before any work starts, and sending an enquiry never starts paid work. An advance books the work and the rest is paid on delivery. This website does not take payments, so the payment method is agreed in that written quote. ${timeDifference[code]} Updates are written, so nobody needs to stay up for a call.`,
});

/** The honest answer to "do you have clients here?": examples are labelled and nothing local is claimed. */
const localProof = (place: string) => ({
  question: `Do you have clients in ${place}?`,
  answer: `This site does not show a case study from a client in ${place}, and the examples on this page are labelled as examples. What you can check is the ReelsXpress booking platform Rahul built as a freelancer in India, the labelled personal projects on the Works page, public prices, and a written scope before you pay.`,
});

export const hubCopy: Record<string, HubCopy> = {
  in: {
    place: 'India',
    currencyName: 'rupees',
    summary: 'Public prices in rupees for businesses anywhere in India.',
    title: '', description: '', h1: '', intro: '', facts: '', localHeading: '', proofIntro: '', localNotes: [], faqs: [],
  },
  ae: {
    place: 'the UAE',
    currencyName: 'dirhams',
    summary: 'SEO, websites and Meta ads, with prices in dirhams.',
    title: "Website Design & Local SEO in the UAE | ReddyStack",
    description: `Business websites, local SEO and Google Business Profile help for UAE service businesses. Landing page ${p.ae.landing}, website ${p.ae.website}, SEO ${p.ae.seo} a month.`,
    h1: "Website design and local SEO for UAE businesses",
    intro: "Show customers what you do, which emirates you serve and what to send for a quote. Get a website with clear service pages, local SEO and a WhatsApp enquiry route, priced in dirhams.",
    facts: "Rahul builds from Hyderabad, India. The UAE is 90 minutes behind India. Scope, prices and review notes stay in writing.",
    localHeading: "Show where you work and make quotes easier",
    proofIntro: "For ReelsXpress in India, Rahul built a booking site and admin tools as a freelancer. Customers choose their city before exploring booking options. A UAE service team could use the same approach to confirm coverage before a WhatsApp quote.",
    localNotes: [
      { title: "Show the emirates you serve", body: "Give customers a clear service area and travel limits before they message. Add an area page only when it has useful details, such as a genuine service boundary or a real project." },
      { title: "Keep your Maps listing and site consistent", body: "If eligible, use your real business name, hours and service information on Google Business Profile. The website and listing should send customers to the right place." },
      { title: "Example: A car-detailing quote on WhatsApp", body: "A mobile detailer could ask for the car model, emirate and two photos in the first message instead of spending ten messages collecting the basics." },
    ],
    faqs: [
      { question: 'How much does website design cost in Dubai with you?', answer: `A landing page is ${p.ae.landing} and a business website of up to 5 pages is ${p.ae.website}. SEO is ${p.ae.seo} a month and Meta ads management ${p.ae.ads} a month, with ad spend paid by you to Meta. Booking, online payments or more pages add to the website development cost in Dubai, and are quoted in writing first.` },
      { question: 'Do you have an office in the UAE?', answer: 'No. ReddyStack is run by Rahul Reddy from Hyderabad, India, and works with UAE businesses remotely over WhatsApp, email and scheduled calls.' },
      { question: 'Who will build my website?', answer: `Rahul Reddy, who runs ReddyStack and builds each website himself from Hyderabad, India. You deal with him directly. Each package has a fixed public price in dirhams, such as ${p.ae.website} for a business website of up to 5 pages, and the scope is agreed in writing before work starts.` },
      pricing('dirhams'),
      { question: 'Do you offer SEO consulting services?', answer: `Yes, as part of local SEO at ${p.ae.seo} a month rather than advice on its own: Rahul reviews your site and Business Profile, makes the agreed changes where you give access and reports on them every month.` },
      { question: 'Can you set up my Google Business Profile in the UAE?', answer: `Only if the business qualifies. Google lists businesses that meet customers in person or serve an area, so we check eligibility first and say so if an online-only business would not qualify, instead of creating a profile Google may remove. Where it qualifies you add us as a manager, the profile stays in your name and it is part of local SEO at ${p.ae.seo} a month.` },
      localProof('the UAE'),
      payment('ae', 'the UAE', 'dirhams'),
      { question: "Can the website collect the details I need for a UAE quote?", answer: "Yes. We agree the fields together. A car detailer might start with the car model, emirate and photos through WhatsApp; a business needing a structured brief can use a form." },
      ownership,
    ],
  },
  us: {
    place: 'the US',
    currencyName: 'US dollars',
    summary: 'SEO, websites and Meta ads, with prices in US dollars.',
    title: "Web Design, Local SEO & Facebook Ads for US Business | ReddyStack",
    description: `Small business web design, local SEO and Facebook ads management for US businesses. Landing page ${p.us.landing}, website ${p.us.website}, ads ${p.us.ads} a month, in USD.`,
    h1: "Web design and local SEO for US service businesses",
    intro: "Help customers see what you do, check whether you serve their ZIP code and request an estimate. Get a business website with a clear quote flow and local SEO, priced in US dollars.",
    facts: "Rahul builds from Hyderabad, India. Send the brief by email; we agree a review window in your US time zone before work begins.",
    localHeading: "Turn a visit into an estimate request",
    proofIntro: "Rahul built the ReelsXpress booking site and admin tools for a freelance client in India. The site asks for the event city first. A US home service team could use a ZIP code the same way, before scheduling an estimate.",
    localNotes: [
      { title: "Make service coverage clear", body: "Show the towns or ZIP codes you actually serve. Create a dedicated area page only if you can offer details that help buyers in that area decide." },
      { title: "Show what happens after the form", body: "Tell people whether you’ll email an estimate, call to check the details or schedule an on-site visit. Do not make them guess whether the form went through." },
      { title: "Example: A ZIP-code quote form", body: "A painting contractor could ask for the ZIP code, rooms to paint and an approximate start date so the team can tell if the job fits before calling." },
    ],
    faqs: [
      { question: 'Are you based in the US?', answer: 'No. Rahul Reddy runs ReddyStack from Hyderabad, India, and works with US businesses remotely by email, WhatsApp and calls booked in advance.' },
      pricing('US dollars'),
      { question: 'Can I hire you just for Facebook ads?', answer: `Yes. Meta ads management, which covers Facebook and Instagram, is ${p.us.ads} a month on its own, without a website. Rahul Reddy runs the account himself. If the ads need a page to send people to, the landing page is ${p.us.landing} one time.` },
      { question: `Does the ${p.us.ads} Meta ads fee include my ad spend?`, answer: `No. The ${p.us.ads} a month covers setup, ad images, weekly changes and a written report. Your ad budget is paid by you directly to Meta, and the ad account stays in your name.` },
      { question: 'What do your small business SEO packages include?', answer: `There is one monthly local SEO package, ${p.us.seo} a month, rather than tiered SEO pricing packages. It covers your Google Business Profile for Google Maps, on-page fixes and new content on your service pages, rank tracking and a written monthly report. No ranking is promised.` },
      { question: 'How do I get a website design quote?', answer: `Email your business name, the ZIP codes you serve and the pages you need. Rahul replies with a written website design quote. Small business website design services start from public prices: a landing page is ${p.us.landing} and a business website of up to 5 pages is ${p.us.website}. You hire a website developer who builds it himself, not an agency team.` },
      { question: 'What is the difference between a landing page and a small business website?', answer: `A landing page (${p.us.landing}, one time) is one page for one offer or one ad. A small business website (${p.us.website}, up to 5 pages) has your home, services, about and contact pages. Both include WhatsApp, call and form buttons with every enquiry sent to your phone, plus basic SEO. A landing page is usually live in 5 to 7 days and a website in 2 to 3 weeks.` },
      localProof('the US'),
      payment('us', 'the US', 'US dollars'),
      { question: "Can customers request an estimate without calling?", answer: "Yes. We can put the estimate form first and route it to the email address you already use. We agree the fields and the confirmation text before launch." },
      ownership,
    ],
  },
  uk: {
    place: 'the UK',
    currencyName: 'pounds',
    summary: 'SEO, websites and Meta ads, with prices in pounds.',
    title: "Web Design Packages & Local SEO for UK Businesses | ReddyStack",
    description: `Fixed-price web design for UK small businesses: landing page ${p.uk.landing}, five-page website ${p.uk.website}, local SEO ${p.uk.seo} a month. Work directly with Rahul.`,
    h1: "Fixed-price website design and local SEO for UK businesses",
    intro: "Give buyers a clear scope, a useful service-area page and an easy way to request a quote. Website design packages are priced in pounds; local SEO and Meta ads are available separately.",
    facts: "Rahul builds from Hyderabad, India. Send the brief by email and agree a review slot in UK time. Your website, domain and accounts stay yours.",
    localHeading: "Make the quote and the next step clear",
    proofIntro: "The live ReelsXpress booking system below is a freelance client build from India. The example for UK trades explains how the same approach could work for a different business.",
    localNotes: [
      { title: "Explain what a fixed price covers", body: "List page count, what the buyer supplies and any separate hosting or ongoing costs. Avoid a headline price that leaves the work unclear." },
      { title: "Give each service area useful details", body: "Show where the team takes jobs and what customers can book. A town page should answer local questions, not repeat the same pitch with a different place name." },
      { title: "Example: A postcode-first request for a trade", body: "A kitchen fitter could ask for the postcode, whether the work is a refit or a new installation, and when the customer wants to start." },
    ],
    faqs: [
      { question: 'How much does website design cost in the UK?', answer: `With us, a landing page is ${p.uk.landing} and a business website of up to 5 pages is ${p.uk.website}. SEO is ${p.uk.seo} a month and Meta ads management ${p.uk.ads} a month, with ad spend paid by you to Meta. Each website design package is confirmed in a written website design quote before work starts. You hire a website developer who builds it himself, not an agency.` },
      { question: 'Are you based in the UK?', answer: 'No. Rahul Reddy runs ReddyStack from Hyderabad, India, and works with UK businesses remotely by email, WhatsApp and calls booked in advance.' },
      pricing('pounds'),
      { question: 'Do you have small business SEO packages?', answer: `One: a local SEO package at ${p.uk.seo} a month, run by Rahul Reddy as an independent local SEO consultant rather than an agency. It covers your Google Business Profile, page fixes, rank tracking and a monthly report, with the scope in writing.` },
      { question: 'Can I hire you just for Facebook ads management?', answer: `Yes. Facebook ads management, covering Facebook and Instagram, is ${p.uk.ads} a month on its own: campaign setup, ad images, weekly optimisation and a weekly written report. Ad spend is paid by you directly to Meta.` },
      { question: 'Is local SEO the same as paying for ads?', answer: `No. Local SEO works on the free results: your Google Business Profile, fixes and new content on your own pages, rank tracking and a plain monthly report. It is ${p.uk.seo} a month. Paid ads are a separate service, and you choose whether to add them.` },
      { question: 'Do I pay anything monthly once the website is live?', answer: `Not to us, unless you choose monthly SEO (${p.uk.seo}) or Meta ads management (${p.uk.ads}). Your domain and hosting are paid by you directly.` },
      localProof('the UK'),
      payment('uk', 'the UK', 'pounds'),
      { question: "Can a UK trade website filter jobs by postcode?", answer: "The form can ask for a postcode and show your service area before someone enquires. If you need automatic eligibility or routing rules, we scope those separately." },
      ownership,
    ],
  },
  ca: {
    place: 'Canada',
    currencyName: 'Canadian dollars',
    summary: 'SEO, websites and Meta ads, with prices in Canadian dollars.',
    title: "Web Design & Local SEO for Canadian Businesses | ReddyStack",
    description: `Business websites and local SEO for Canadian service businesses: landing page ${p.ca.landing}, website ${p.ca.website}, SEO ${p.ca.seo} a month. Built remotely by Rahul.`,
    h1: "Web design and local SEO for Canadian businesses",
    intro: "Show your service area clearly and collect enough detail to quote the right jobs. Get a mobile-friendly website with local SEO and estimate requests, priced in Canadian dollars.",
    facts: "Rahul builds from Hyderabad, India. Share your brief by email and agree review windows in your Canadian time zone. Prices are fixed in writing.",
    localHeading: "Make regional coverage clear up front",
    proofIntro: "See Rahul’s freelance work for ReelsXpress in India: a customer booking website and admin tools. The Canadian service example above is not local client proof.",
    localNotes: [
      { title: "Set clear coverage by region", body: "List the cities, suburbs or regions you serve and name any travel limits. For a business with more than one branch, show the right contact for each." },
      { title: "Make service details clear in the language you support", body: "Publish a language version only when you can answer enquiries in it and the copy can be reviewed. A second language is scoped separately." },
      { title: "Example: A postal-code estimate request", body: "A property maintenance company could ask for the postal code, property type and whether the job is one-off or seasonal before sending the estimate." },
    ],
    faqs: [
      { question: 'Are you based in Canada?', answer: 'No. Rahul Reddy runs ReddyStack from Hyderabad, India, and works with Canadian businesses remotely by email, WhatsApp and calls booked in advance.' },
      pricing('Canadian dollars'),
      { question: 'Who does the local SEO work?', answer: `Rahul Reddy does it himself, remotely from Hyderabad, India. ReddyStack is not a full digital marketing agency. Local SEO is ${p.ca.seo} a month: your Google Business Profile, fixes and new content on your pages, rank tracking and a monthly report. Meta ads management is separate, at ${p.ca.ads} a month.` },
      { question: 'What does your SEO package cost?', answer: `There is one local SEO package, ${p.ca.seo} a month, rather than tiered SEO pricing packages. It covers your Google Business Profile, page fixes, rank tracking and a monthly report. Facebook ad management is a separate plan at ${p.ca.ads} a month, with ad spend paid by you to Meta.` },
      localProof('Canada'),
      payment('ca', 'Canada', 'Canadian dollars'),
      { question: "Can I show different contact details for different branches?", answer: "Yes. We can show the right branch details on its page and route enquiries by location. If you need routing rules behind the form, we quote those separately." },
      ownership,
    ],
  },
  sg: {
    place: 'Singapore',
    currencyName: 'Singapore dollars',
    summary: 'SEO, websites and Meta ads, with prices in Singapore dollars.',
    title: "Web Design & Local SEO for Singapore SMEs | ReddyStack",
    description: `Mobile-first business websites and local SEO for Singapore SMEs: landing page ${p.sg.landing}, website ${p.sg.website}, SEO ${p.sg.seo} a month. Work directly with Rahul.`,
    h1: "Mobile-first web design and local SEO for Singapore SMEs",
    intro: "Make it easy for buyers to check your services, hours and branch details on a phone, then enquire by form or WhatsApp. Website packages are priced in Singapore dollars.",
    facts: "Rahul builds from Hyderabad, India. Singapore is 2 hours 30 minutes ahead of India. Agree a review window in Singapore time; updates stay in writing.",
    localHeading: "Help mobile visitors find the right branch",
    proofIntro: "The ReelsXpress booking and admin tools are a freelance client project from India. The Singapore example above shows a possible setup, not work for a Singapore client.",
    localNotes: [
      { title: "Show branch hours and directions", body: "Give each branch a consistent name, address and hours. Link to the correct map listing rather than sending every visitor to the head office." },
      { title: "Keep the next step visible on a phone", body: "Put the form or WhatsApp link next to the service details so visitors don’t have to reopen a menu when they’re ready to enquire." },
      { title: "Example: Branch and timing for a trial class", body: "A tuition centre could collect the preferred branch, subject and lesson timing, without asking a parent to share sensitive student details in the first message." },
    ],
    faqs: [
      { question: 'Do you have a team in Singapore?', answer: `No. You work directly with Rahul Reddy, who designs and builds your website remotely from Hyderabad, India. You can reach him by WhatsApp or email. A business website of up to five pages costs ${p.sg.website}, and you get the scope in writing before you pay.` },
      pricing('Singapore dollars'),
      { question: 'What is the web design price in Singapore?', answer: `With us, a landing page is ${p.sg.landing} and a business website of up to 5 pages is ${p.sg.website}. Local SEO is ${p.sg.seo} a month and Meta ads management ${p.sg.ads} a month, with ad spend paid by you to Meta. Website development costs beyond a package, such as online booking or a second outlet, are quoted in writing first.` },
      localProof('Singapore'),
      payment('sg', 'Singapore', 'Singapore dollars'),
      { question: "Can customers choose a branch before they enquire?", answer: "Yes. A form can collect the preferred branch and service. If you need live availability, online booking or changes to an existing system, we scope those separately." },
      ownership,
    ],
  },
};
