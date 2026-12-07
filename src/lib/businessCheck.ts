export type Finding = { area: string; label: string; detail: string };
export type WebsiteCheck = { host: string; mobileScore: number | null; findings: Finding[]; sample?: true };

const goals = {
  website: { label: 'Website', service: 'website', next: 'Make one page that explains your services, shows real work, and gives buyers one clear way to ask for a quote.' },
  seo: { label: 'Get found on Google', service: 'seo', next: 'Check what buyers search for and whether your website or Google listing answers that search. Make your services and service area easy to find.' },
  automation: { label: 'Stop missing enquiries', service: '', next: 'Put incoming enquiries in one list. Give each enquiry an owner and a reminder if it has not been answered.' },
  ads: { label: 'Improve Meta ads', service: 'meta-ads', next: 'Pick one offer and one place for enquiries to go. If ads are already running, compare the cost of qualified enquiries before changing the budget.' },
} as const;

export const businessOutcomes = {
  calls: { label: 'More calls', next: 'Put a tap-to-call button near the top so customers can reach you quickly.' },
  bookings: { label: 'More bookings', next: 'Add a short booking form for the service and preferred date. Tell customers when you will confirm.' },
  sales: { label: 'More sales', next: 'Show the price and what is included for your best-selling offer. Give buyers one clear next step.' },
} as const;

export type BusinessGoal = keyof typeof goals;
export const businessGoals = goals;

export const businessExamples = {
  detailing: { label: 'Auto detailing', copy: 'Show packages and before-and-after photos. Let customers send their car model and photos on WhatsApp for a quote.' },
  trades: { label: 'Home services', copy: 'List the areas you serve and the jobs you take. Let customers send their postcode and a short job description before you call.' },
  lessons: { label: 'Classes or coaching', copy: 'Show class times, locations and who the lessons suit. Let customers ask about a trial class from their phone.' },
  retail: { label: 'Shop or showroom', copy: 'Show what is in stock, your opening hours and directions. Give customers a way to check availability before visiting.' },
  other: { label: 'Other business', copy: 'Explain what you sell, where you work and what happens after someone asks for a quote. Add a short form or WhatsApp button.' },
} as const;

export function homepageFromInput(input: unknown): URL | null {
  if (typeof input !== 'string' || input.length > 250) return null;
  const value = input.trim();
  if (!value || /[\s\\]/.test(value)) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    if (url.username || url.password || url.port) return null;
    const host = url.hostname.toLowerCase();
    if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(host)) return null;
    if (/\.(?:local|localhost|internal|test|invalid|example|onion|lan|home|arpa)$/.test(host)) return null;
    return new URL(url.origin);
  } catch {
    return null;
  }
}

export const sampleWebsiteCheck: WebsiteCheck = {
  host: 'example.com', mobileScore: 62, sample: true,
  findings: [
    { area: 'Enquiries', label: 'Quote button opens a broken page', detail: 'In this sample, the quote link returns a 404. Repair the link before paying for more visitors.' },
    { area: 'Search', label: 'The page title does not say what you sell', detail: 'Name your main service so people can tell what your page offers.' },
    { area: 'Mobile', label: 'A large image slows mobile load', detail: 'Resize the main image for phone screens and check it again.' },
  ],
};

type Audit = { score?: number | null; numericValue?: number; displayValue?: string };
export type PageSpeedResult = { lighthouseResult?: {
  runtimeError?: unknown;
  categories?: { performance?: { score?: number | null } };
  audits?: Record<string, Audit>;
} };

export function findingsFromPageSpeed(host: string, data: PageSpeedResult): WebsiteCheck | null {
  const lhr = data?.lighthouseResult;
  if (!lhr?.audits || lhr.runtimeError) return null;
  const audits = lhr.audits;
  const findings: Finding[] = [];
  const check = (id: string, area: string, label: string, detail: string) => {
    const score = audits[id]?.score;
    if (typeof score === 'number' && score < 1) findings.push({ area, label, detail });
  };
  check('is-crawlable', 'Search', 'The homepage may block search indexing', 'Review the page’s indexing instructions before asking Google to show it.');
  check('document-title', 'Search', 'The homepage is missing a page title', 'Add a title that names the main service and business.');
  check('meta-description', 'Search', 'The homepage is missing a description', 'Write a short description that tells buyers what the page offers.');
  check('link-text', 'Usability', 'Some links don’t explain where they go', 'Replace labels like “click here” with wording such as “Request a quote”.');
  const lcp = audits['largest-contentful-paint']?.numericValue;
  if (typeof lcp === 'number' && lcp > 2500) {
    findings.push({ area: 'Mobile', label: 'The main content took ' + (lcp / 1000).toFixed(1) + ' seconds to appear', detail: 'Check the size of the main image and anything that delays the first view. This is one simulated mobile run.' });
  }
  const score = lhr.categories?.performance?.score;
  return { host, mobileScore: typeof score === 'number' && Number.isFinite(score) ? Math.round(score * 100) : null, findings: findings.slice(0, 3) };
}
