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

// shortcut: +1 (US and Canada share it) gives no market; the hub page or a form choice decides those.
const PHONE_MARKETS: [string, string][] = [['971', 'ae'], ['91', 'in'], ['44', 'uk'], ['65', 'sg'], ['61', 'au'], ['64', 'nz'], ['353', 'ie']];

/** The market from an international phone number ("+971 50 …" → "ae"); '' when unknown. */
export function marketFromPhone(phone: string): string {
  const trimmed = phone.trim();
  if (!trimmed.startsWith('+')) return '';
  const digits = trimmed.replace(/\D/g, '');
  return [...PHONE_MARKETS].sort((a, b) => b[0].length - a[0].length).find(([prefix]) => digits.startsWith(prefix))?.[1] ?? '';
}

const cleanPath = (value: unknown) => (typeof value === 'string' && PATH.test(value) ? value : '');
const cleanUtm = (value: unknown) => (typeof value === 'string' && UTM.test(value.trim()) ? value.trim() : '');

/**
 * Server side (trust boundary): keep only well-formed values. Intended market, in order:
 * an explicit market choice, the landing page's market, the form page's market, the phone's country code.
 */
export function sanitizeAttribution(input: AttributionInput | undefined, sourcePage: string, phone: string): Attribution {
  const raw = input ?? {};
  const landing_page = cleanPath(raw.landing_page);
  const source_page = cleanPath(sourcePage);
  const chosen = typeof raw.market === 'string' && MARKETS.has(raw.market) ? raw.market : '';
  return {
    landing_page,
    source_page,
    market: chosen || marketFromPath(landing_page) || marketFromPath(source_page) || marketFromPhone(phone),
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

/** What a form sends. Falls back to the current page when storage is unavailable. */
export function readAttribution(): AttributionInput {
  try {
    const stored = sessionStorage.getItem(KEY);
    if (stored) return JSON.parse(stored) as Stored;
  } catch { /* fall through */ }
  return typeof window === 'undefined' ? {} : fromLocation();
}
