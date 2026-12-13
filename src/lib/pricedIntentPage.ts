import { cache } from 'react';
import { fillPrices, getIntentLandingPage, pageServices, type IntentLandingPageSlug } from '@/data/IntentLandingPagesData';
import { getDb } from './db';
import { listActiveServices } from './services';

/** Active INR price list, read once per request. Null when the database is unavailable. */
export const loadActiveServices = cache(async () => listActiveServices(await getDb()));

/** An intent page with {price:…} filled from the admin price list, plus its price cards. Cached per request. */
export const loadPricedIntentPage = cache(async (slug: IntentLandingPageSlug) => {
  const base = getIntentLandingPage(slug);
  if (!base) throw new Error(`Intent landing page data missing: ${slug}`);
  const services = await loadActiveServices();
  return { page: fillPrices(base, services), prices: pageServices(base, services) };
});
