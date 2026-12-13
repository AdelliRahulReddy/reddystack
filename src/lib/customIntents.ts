/**
 * Service requests that have a page on the site but are not a priced package.
 * One explicit allowlist: the form shows these labels and the server derives
 * the stored / notified label from the slug, never from visitor-supplied text.
 * No prices here; these are quoted after the buyer's message is read.
 */
export const CUSTOM_INTENTS = {
  'google-ads': 'Google Ads management',
  'ad-creatives': 'Ad creatives',
  'ugc-videos': 'UGC-style video ads',
  applications: 'Web and mobile applications',
  'mvp-builds': 'MVP build',
  'business-automation': 'Business automation',
} as const;

export type CustomIntentSlug = keyof typeof CUSTOM_INTENTS;
export const CUSTOM_INTENT_SLUGS = Object.keys(CUSTOM_INTENTS) as CustomIntentSlug[];

/** Older inbound slugs that mean an existing package; used only when that package is active. */
export const SERVICE_ALIASES: Record<string, string> = { 'seo-websites': 'website', 'seo-local-seo': 'seo' };

const own = (object: object, key: string) => Object.hasOwn(object, key);

export const isCustomIntent = (slug: string): slug is CustomIntentSlug => own(CUSTOM_INTENTS, slug);

/**
 * Turns a ?service= value into the slug the form should select: an exact
 * active choice first, then an alias whose target is active, then an
 * allowlisted custom intent, else '' (select nothing, echo nothing).
 */
export function resolveServiceSlug(raw: string, choiceSlugs: readonly string[]): string {
  if (choiceSlugs.includes(raw)) return raw;
  if (own(SERVICE_ALIASES, raw) && choiceSlugs.includes(SERVICE_ALIASES[raw])) return SERVICE_ALIASES[raw];
  return isCustomIntent(raw) ? raw : '';
}

export function resolveServiceSlugs(raw: string | string[] | undefined, active: readonly string[]): string[] {
  const values = Array.isArray(raw) ? raw : raw ? [raw] : [];
  return [...new Set(values.slice(0, 18).map(value => resolveServiceSlug(value, active)).filter(Boolean))];
}

/**
 * Final service list for a saved enquiry: the active-choice titles the buyer
 * kept plus the trusted labels of the custom requests they kept. Returns null
 * when a title is not an active choice (choices known) or a slug is not allowlisted.
 */
export function mergeServices(
  titles: readonly string[],
  customSlugs: readonly string[],
  choiceTitles: readonly string[] | null,
): string[] | null {
  if (choiceTitles && titles.some((title) => !choiceTitles.includes(title))) return null;
  if (!customSlugs.every(isCustomIntent)) return null;
  return [...new Set([...titles, ...customSlugs.map((slug) => CUSTOM_INTENTS[slug as CustomIntentSlug])])];
}
