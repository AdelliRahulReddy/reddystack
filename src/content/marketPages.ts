import { hubPrices } from './countryHubs.ts';

type ServiceCopy = {
  compareLanding?: boolean;
  title: string;
  description: string;
  heading: string;
  intro: string;
  area: string;
  example: string;
  rows: [string, string][];
  takeaway: string;
  scope: string;
  steps: [string, string][];
  questions: [string, string][];
  brief: string;
  application: string;
};

export const marketPages: Record<string, ServiceCopy> = {
  'home-services-seo': {
    title: 'Home Services SEO for US Service Businesses | ReddyStack',
    description: `Local SEO for US plumbers, HVAC teams and contractors at ${hubPrices.us.seo} a month. Review service areas, improve job pages and track estimate requests.`,
    heading: 'Home services SEO for US businesses',
    intro: 'Help homeowners check that you handle their repair and serve their ZIP code before they call. Rahul works on your Google Business Profile and the pages people visit from search.',
    area: 'United States',
    example: 'An HVAC service request',
    rows: [['Search', 'AC tune-up'], ['Service ZIP code', '78704'], ['Job details', 'Two units, seasonal maintenance'], ['Next step', 'Request a callback']],
    takeaway: 'A dispatcher can check coverage and assign the right technician before calling back. An out-of-area job should be easy to spot.',
    scope: 'Which searches lead to jobs you can take?',
    steps: [
      ['Map your service area', 'Start with the towns your crews actually cover. Flag services with a smaller radius, such as emergency callouts, and check the hours on your listing.'],
      ['Separate repair and installation', 'Someone with a broken AC unit needs a different answer from someone comparing replacement systems. We review each page for job details, service area and a clear way to request an estimate.'],
      ['Check lead quality together', 'The monthly report shows search terms, rankings and contact activity. Match estimate requests to your job log to see which calls became booked work.'],
    ],
    questions: [
      ['Can you work with a service-area business?', 'Yes. Send your current Google listing, the ZIP codes you cover and the services you offer in each. We check eligibility before making profile changes.'],
      ['Do I need a new website?', 'Often we can improve an existing site with editing access. If a rebuild or a custom ZIP code checker would help, Rahul quotes that work separately.'],
      ['How do you count a qualified lead?', 'Agree on a job type and service area first. A phone tap alone cannot confirm that someone called or booked. Your call notes and estimate records help verify the outcome.'],
      ['Can we start with one trade?', 'Yes. Pick the service your team has capacity for, such as drain cleaning or AC repair. We can use that as the starting point for the first review.'],
    ],
    application: 'For a home service team, pair a ZIP code with the trade so homeowners can see which crew covers their job.',
    brief: 'Send your website, main trade and the ZIP codes your crew covers. Rahul will reply by email with a written scope.',
  },
  'local-seo-dubai': {
    title: 'Local SEO Services for Dubai Businesses | ReddyStack',
    description: `Local SEO services for Dubai businesses at ${hubPrices.ae.seo} a month. Align your Google Business Profile, service pages and WhatsApp enquiries with the areas you serve.`,
    heading: 'Local SEO services for Dubai businesses',
    intro: 'Make it easy for customers on Google Search and Maps to check your coverage, see your hours and ask for a quote on WhatsApp.',
    area: 'Dubai',
    example: 'A Dubai cleaning enquiry',
    rows: [['Service', 'Move-out cleaning'], ['Neighbourhood', 'Dubai Marina'], ['Property', 'Two-bedroom apartment'], ['Next step', 'Ask for a Saturday slot']],
    takeaway: 'A useful WhatsApp message gives the team a location, property size and preferred day. They can check availability before quoting.',
    scope: 'From a Maps listing to a useful message',
    steps: [
      ['Review your Google listing', 'We check profile eligibility, service categories, opening hours and the number customers call. You keep ownership and grant manager access where needed.'],
      ['Show what you cover', 'We match your website to the parts of Dubai you actually serve. A cleaning page can explain what is included, what costs extra and which property details to send.'],
      ['Follow the enquiry', 'We check the mobile route from your service page to WhatsApp. Each month we review rankings and contact activity alongside the genuine enquiries you received.'],
    ],
    questions: [
      ['Can you help if customers never visit my office?', 'If your team travels to customers, we can review your service-area setup. We use the real coverage you provide and check eligibility before creating or changing a listing.'],
      ['Does this include paid ads?', 'No. The monthly fee covers local search work. Any paid advertising requires its own scope and media budget.'],
      ['Can you guarantee a spot in the top three on Maps?', 'No. Results vary by search and location. The first review establishes a baseline for comparing visibility and relevant enquiries over time.'],
      ['What if I need a new site too?', `A business website of up to five pages costs ${hubPrices.ae.website} once. We can scope the website and monthly SEO separately.`],
    ],
    application: 'For a Dubai cleaning company, ask for the neighbourhood and property size before opening WhatsApp. The team can then check its route and quote the job.',
    brief: 'Share your Google Maps link, website and the Dubai neighbourhoods you cover. Rahul will review the fit and send a written quote.',
  },
  'website-design-abu-dhabi': {
    title: 'Website Design for Abu Dhabi Businesses | ReddyStack',
    description: `Website design for Abu Dhabi businesses. Get up to five pages for ${hubPrices.ae.website}, with mobile enquiry forms, WhatsApp, basic SEO and Search Console setup.`,
    heading: 'Website design for Abu Dhabi businesses',
    intro: 'Give customers one place to check your services, see where you work and request a quote. Get a mobile-friendly business website with up to five pages in two to three weeks.',
    area: 'Abu Dhabi',
    example: 'A maintenance company website',
    rows: [['Home', 'Services and coverage'], ['AC maintenance', 'What a visit includes'], ['Electrical repairs', 'Jobs the team handles'], ['About', 'Team and project photos'], ['Contact', 'Call, WhatsApp or form']],
    takeaway: 'A customer in Khalifa City can choose a service, describe the issue and send the property type before arranging a visit.',
    scope: 'What happens before launch?',
    steps: [
      ['Choose the five pages', 'Send your service list, coverage and photos. Rahul maps the pages to the questions customers ask before they call and agrees the scope with you in writing.'],
      ['Review on your phone', 'Check the service details, contact buttons and enquiry form on a phone. For a maintenance request, the form can ask for the area, job type and callback number.'],
      ['Check delivery and ownership', 'We test an enquiry with you, set up basic on-page SEO and connect Search Console. The website and accounts stay in your name.'],
    ],
    questions: [
      ['Would a landing page be enough?', `For a single offer with one enquiry form, a landing page costs ${hubPrices.ae.landing}. Choose the business website when customers need separate service pages.`],
      ['Can I add Arabic pages or online booking?', 'Send the languages and booking steps you need. Translation, additional pages, scheduling and payment integrations require a separate written estimate.'],
      ['What do I need to provide?', 'Start with your logo, services, photos, contact details and coverage areas. Tell Rahul if you already own a domain or need help setting one up.'],
      ['Is monthly SEO included?', `Basic SEO and Search Console setup are included at launch. Ongoing local SEO is optional at ${hubPrices.ae.seo} a month.`],
    ],
    application: 'For an Abu Dhabi maintenance site, let visitors choose their area and describe the fault first. The team can decide which technician to send.',
    brief: 'Send your service list, preferred launch date and any existing website. Rahul will outline the pages and confirm the cost before work begins.',
  },
  'local-seo-for-contractors': {
    title: 'Local SEO for Contractors in the US | ReddyStack',
    description: `Local SEO for US contractors at ${hubPrices.us.seo} a month. Show completed projects, explain your scope and help homeowners request estimates for the jobs you want.`,
    heading: 'Local SEO for contractors in the US',
    intro: 'A homeowner planning a remodel wants to see a similar job before asking for a bid. Rahul helps you turn completed projects into useful search pages that explain what you build and where you work.',
    area: 'United States',
    example: 'A deck replacement estimate',
    rows: [['Search', 'Deck replacement contractor'], ['Project area', 'Raleigh, NC'], ['Scope', 'Replace a 12 × 16 ft deck'], ['Material', 'Composite decking'], ['Next step', 'Request a site visit']],
    takeaway: 'The estimator can check the town, size and material before scheduling a visit. A crew that only builds full decks can explain up front that it does not take small repair jobs.',
    scope: 'How a finished project helps the next buyer',
    steps: [
      ['Choose the work you want to repeat', 'Tell Rahul which projects fit your crew, how far you travel and what you turn down. We check whether your Google Business Profile and website describe those same services.'],
      ['Show the decisions behind the work', 'With permission, use project photos to explain the original problem, the materials you chose and what changed. Link the example to the service a homeowner would ask for.'],
      ['Review the bids you receive', 'Compare search terms and estimate requests with your bid log. Separate projects that reached a site visit from repair requests, jobs outside your area and requests you declined.'],
    ],
    questions: [
      ['Can we focus on larger projects?', 'Yes. Describe your minimum scope and the types of work you take on. We can explain that on your service pages so homeowners can check fit before requesting a bid.'],
      ['Do I need a page for every town?', 'Start with accurate coverage on your main service pages. A separate town page makes sense when you have useful local details, such as a project you can show there.'],
      ['What if I cannot publish customer photos?', 'We can explain the job using approved details about materials, constraints and the work performed. We leave out private addresses and identifying details.'],
      ['How do I know whether the leads are useful?', 'Mark which requests become site visits, bids and signed jobs. Rahul can use that feedback alongside the monthly search report to decide which services need more attention.'],
    ],
    application: 'For a contractor, ask for the town and project type before offering a site visit. An estimator can separate full builds from small repairs.',
    brief: 'Send your website, the towns you serve and one type of project you want more of. Rahul will reply by email with a written scope.',
  },
  'local-seo-for-plumbers': {
    title: 'Local SEO for Plumbers in the US | ReddyStack',
    description: `Local SEO for US plumbers at ${hubPrices.us.seo} a month. Help customers find your hours, call for urgent repairs or request a scheduled plumbing estimate.`,
    heading: 'Local SEO for plumbers in the US',
    intro: 'Someone with a burst pipe needs a phone number now. Someone replacing a water heater may want a written estimate. Give each customer a clear next step when they find your plumbing business on Google.',
    area: 'United States',
    example: 'Two calls to the same plumbing shop',
    rows: [['Urgent search', 'Burst pipe repair near me'], ['During staffed hours', 'Call the dispatch desk'], ['Planned search', 'Water heater replacement'], ['Estimate details', 'ZIP code, unit type and size'], ['Next step', 'Choose a callback window']],
    takeaway: 'If the shop closes at 6 pm, the page should say when someone will respond. Only advertise overnight dispatch when a plumber is available.',
    scope: 'Help customers reach your dispatch team',
    steps: [
      ['Check the route from Maps', 'We compare your Google Business Profile phone number, opening hours and coverage with the website. Then we check where the call button takes a customer on a phone.'],
      ['Match each page to the job', 'A drain cleaning page can explain which blockages you handle and when to call. A replacement page can ask for the existing unit and ZIP code before the estimate.'],
      ['Review the dispatch log', 'Look at urgent calls, scheduled estimates and jobs you could not serve separately. The monthly review pairs that feedback with the searches and pages bringing people to your site.'],
    ],
    questions: [
      ['Can you help if we do not offer emergency service?', 'Yes. We can focus on scheduled jobs such as fixture installation, drain cleaning and water heater replacement. We show your real hours and callback process.'],
      ['Can we show different coverage for different jobs?', 'Yes. For example, list the ZIP codes covered by your on-call crew separately from the wider area you serve for scheduled installations.'],
      ['Will a click on the phone number count as a booked job?', 'No. A tap shows someone tried to call. Your call records and dispatch notes tell you whether the call connected and a job was booked.'],
      ['Do you need my Google account password?', 'No. You keep ownership of your profile and add Rahul as a manager if access is needed.'],
    ],
    application: 'For a plumbing shop, show dispatch hours alongside the service area. Give urgent callers a phone number and let routine jobs go to a request form.',
    brief: 'Share your website, Google Maps listing, dispatch hours and top plumbing services. Rahul will reply by email with a written scope.',
  },
  'website-development-cost-dubai': {
    compareLanding: true,
    title: 'Website Development Cost in Dubai | ReddyStack',
    description: `Compare ReddyStack website costs for Dubai businesses. A landing page costs ${hubPrices.ae.landing} and a business website costs ${hubPrices.ae.website}. See what costs extra.`,
    heading: 'Website development cost in Dubai',
    intro: `ReddyStack charges ${hubPrices.ae.landing} for one landing page or ${hubPrices.ae.website} for a business website of up to five pages. Both are one-time build fees. Choose based on what customers need to do before they contact you.`,
    area: 'Dubai',
    example: 'A Dubai cleaning company’s options',
    rows: [['One move-out cleaning offer', `${hubPrices.ae.landing} once`], ['Separate pages for several services', `${hubPrices.ae.website} once`], ['Live booking and online payment', 'Custom quote'], ['Optional local SEO', `${hubPrices.ae.seo} per month`]],
    takeaway: 'Choose one build option. If customers can agree a time on WhatsApp, you may be able to launch without a booking calendar or payment integration.',
    scope: 'Which website fits your budget?',
    steps: [
      ['One offer and one enquiry form', 'Choose a landing page for a single campaign. We include call and WhatsApp buttons, an enquiry form and basic SEO. Allow five to seven days for the build.'],
      ['Several services to compare', 'Choose the business website when each service needs its own explanation. A five-page plan could include home, residential cleaning, office cleaning, about and contact. Allow two to three weeks.'],
      ['A customer needs to complete a transaction', 'A live calendar, checkout or customer login changes the work involved. Describe what happens after a customer clicks so Rahul can quote the extra development in writing.'],
    ],
    questions: [
      ['Are these average Dubai market prices?', 'These are ReddyStack’s own fees in dirhams for work delivered remotely from Hyderabad, India. The written quote confirms the pages and features for your project.'],
      ['Do I pay for both the landing page and the website?', 'No. They are alternative starting points. If you also want a separate campaign page alongside your website, include it in your brief.'],
      ['What should I budget for after launch?', 'Check domain and hosting renewals, any paid tools and ongoing maintenance. Share what you already own so the quote can distinguish the build fee from any recurring costs. Monthly SEO is optional.'],
      ['What about Arabic and English versions?', 'Send the page list in each language and tell Rahul who will supply the translation. Extra pages, translation and right-to-left layout work are scoped before you approve the quote.'],
    ],
    application: 'For a Dubai service business, start with a WhatsApp request if staff confirm every slot manually. Budget for a booking system only when customers need to reserve a time online.',
    brief: 'Send the pages you need, your preferred languages and whether customers will enquire, book or pay online. Rahul will itemise the quote in AED.',
  },
};
