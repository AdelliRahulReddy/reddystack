import { marketPlan } from '../data/MarketConfig.ts';

/**
 * Where an enquiry came from: the first page of the visit, the page the form was
 * sent from, the intended market and the channel. The browser keeps only a path,
 * a channel name and UTM tags for this tab (sessionStorage); never the full
 * referring URL. The server re-checks everything (`sanitizeAttribution`).
 */
export const CHANNELS = [
  'google-organic', 'google-ads', 'meta-ads', 'meta-organic', 'other-search',
  'whatsapp', 'email', 'referral', 'direct', 'other',
] as const;
export type Channel = (typeof CHANNELS)[number];

export type Attribution = {
  landing_page: string;
  source_page: string;
  market: string;
  channel: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
};

/** What the browser sends with a form (the server validates it). */
export type AttributionInput = Partial<Pick<Attribution, 'landing_page' | 'channel' | 'utm_source' | 'utm_medium' | 'utm_campaign' | 'market'>>;

const PATH = /^\/(?!\/)[a-z0-9/-]{0,199}$/;
const UTM = /^[\w .~+\-:|/]{1,100}$/;
const MARKETS = new Set(marketPlan.map((m) => m.code));

export function deriveChannel(input: {
  utmSource?: string; utmMedium?: string; referrerHost?: string; ownHost?: string; gclid?: boolean; fbclid?: boolean;
}): Channel {
  const source = (input.utmSource ?? '').toLowerCase();
  const medium = (input.utmMedium ?? '').toLowerCase();
  const paid = /^(cpc|ppc|paid|paid[-_ ]?social|paidsocial|display|ads?)$/.test(medium);
  const google = source.includes('google');
  const meta = /facebook|instagram|meta|^fb$|^ig$/.test(source);

  if (input.gclid || (paid && google)) return 'google-ads';
  if (paid && meta) return 'meta-ads';
  if (source) {
    if (meta) return 'meta-organic';
    if (source.includes('whatsapp')) return 'whatsapp';
    if (medium === 'email' || source.includes('mail')) return 'email';
    if (google) return 'google-organic';
    return paid ? 'other' : 'referral';
  }
  if (input.fbclid) return 'meta-organic';

  const host = (input.referrerHost ?? '').toLowerCase();
  if (!host || host === (input.ownHost ?? '').toLowerCase()) return 'direct';
  if (/(^|\.)google\.[a-z.]+$/.test(host)) return 'google-organic';
  if (/(^|\.)(bing|duckduckgo|yahoo|yandex|ecosia|baidu)\.[a-z.]+$/.test(host)) return 'other-search';
  if (/(^|\.)(facebook|instagram)\.com$|^fb\.me$/.test(host)) return 'meta-organic';
  if (/(^|\.)whatsapp\.(com|net)$|^wa\.me$/.test(host)) return 'whatsapp';
  return 'referral';
}

/** The market a page belongs to: its first path segment when that is a market code (/ae, /ae/seo-services). */
export function marketFromPath(path: string): string {
  const code = path.split('/')[1] ?? '';
  return MARKETS.has(code) ? code : '';
}

const cleanPath = (value: unknown) => (typeof value === 'string' && PATH.test(value) ? value : '');
// A quote follows the selected offer. Retain the original landing page for acquisition reporting.
export function enquiryMarket(input: AttributionInput | undefined, source: string): string {
  return (input?.market && MARKETS.has(input.market) ? input.market : '')
    || marketFromPath(cleanPath(source)) || marketFromPath(cleanPath(input?.landing_page));
}

const cleanUtm = (value: unknown) => (typeof value === 'string' && UTM.test(value.trim()) ? value.trim() : '');

/**
 * Server side (trust boundary): keep only well-formed values. `market` is the INTENDED market (the
 * market the visitor chose or was reading about), never their own country: an explicit choice, then
 * the landing page's market, then the form page's market. The phone number is stored separately.
 */
export function sanitizeAttribution(input: AttributionInput | undefined, sourcePage: string): Attribution {
  const raw = input ?? {};
  const landing_page = cleanPath(raw.landing_page);
  const source_page = cleanPath(sourcePage);
  const chosen = typeof raw.market === 'string' && MARKETS.has(raw.market) ? raw.market : '';
  return {
    landing_page,
    source_page,
    market: chosen || marketFromPath(landing_page) || marketFromPath(source_page),
    channel: (CHANNELS as readonly string[]).includes(raw.channel ?? '') ? (raw.channel as string) : '',
    utm_source: cleanUtm(raw.utm_source),
    utm_medium: cleanUtm(raw.utm_medium),
    utm_campaign: cleanUtm(raw.utm_campaign),
  };
}

// ---- Browser side ----

const KEY = 'rs-attribution';
type Stored = Pick<Attribution, 'landing_page' | 'channel' | 'utm_source' | 'utm_medium' | 'utm_campaign'>;

function fromLocation(): Stored {
  const url = new URL(window.location.href);
  const q = url.searchParams;
  let referrerHost = '';
  try { referrerHost = document.referrer ? new URL(document.referrer).host : ''; } catch { /* unreadable referrer */ }
  return {
    landing_page: url.pathname.toLowerCase(),
    channel: deriveChannel({
      utmSource: q.get('utm_source') ?? '', utmMedium: q.get('utm_medium') ?? '',
      referrerHost, ownHost: url.host, gclid: q.has('gclid'), fbclid: q.has('fbclid'),
    }),
    utm_source: q.get('utm_source') ?? '',
    utm_medium: q.get('utm_medium') ?? '',
    utm_campaign: q.get('utm_campaign') ?? '',
  };
}

/** Runs once per tab on the first public page: remembers where the visit started. */
export function captureLanding(): void {
  try {
    if (!sessionStorage.getItem(KEY)) sessionStorage.setItem(KEY, JSON.stringify(fromLocation()));
  } catch { /* storage blocked: readAttribution falls back to the current page */ }
}

const MARKET_KEY = 'rs-market';

/**
 * Intended offer market for this tab: the last country hub viewed (/us, /in...) or a market the visitor
 * picked on the contact form, whichever came last. Kept apart from first-touch acquisition (`rs-attribution`),
 * which it never changes. Never inferred from location or IP.
 */
export function rememberMarket(code: string): void {
  if (!MARKETS.has(code)) return;
  try { sessionStorage.setItem(MARKET_KEY, code); } catch { /* storage blocked: the form falls back to the page path */ }
}

export function readIntendedMarket(): string {
  try {
    const code = sessionStorage.getItem(MARKET_KEY) ?? '';
    return MARKETS.has(code) ? code : '';
  } catch { return ''; }
}

/**
 * The one precedence rule for the intended offer market, used by every form and the phone bar:
 * an explicit pick on the current form, then the country offer being viewed (this page, or a
 * validated country source page), then the last market this tab showed (for neutral pages),
 * then the first landing page. '' when none is known: never a default such as India.
 */
export function resolveMarket(m: { explicit?: string; page?: string; source?: string; intended?: string; landing?: string }): string {
  const valid = (code?: string) => (code && MARKETS.has(code) ? code : '');
  return valid(m.explicit) || marketFromPath(cleanPath(m.page)) || marketFromPath(cleanPath(m.source))
    || valid(m.intended) || marketFromPath(cleanPath(m.landing));
}

/** `resolveMarket` with this tab's remembered market and first landing page (browser only). */
export function intendedMarketFor(page: string, source = ''): string {
  return resolveMarket({ page, source, intended: readIntendedMarket(), landing: readAttribution().landing_page });
}

/** What a form sends. Falls back to the current page when storage is unavailable. */
export function readAttribution(): AttributionInput {
  try {
    const stored = sessionStorage.getItem(KEY);
    if (stored) return JSON.parse(stored) as Stored;
  } catch { /* fall through */ }
  return typeof window === 'undefined' ? {} : fromLocation();
}
