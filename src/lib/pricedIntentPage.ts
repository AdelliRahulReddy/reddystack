import { cache } from 'react';
import { fillPrices, getIntentLandingPage, pageServices, type IntentLandingPageSlug } from '@/data/IntentLandingPagesData';
import { getDb } from './db';
import { listActiveServices } from './services';

/** An intent page with {price:…} filled from the admin price list, plus its price cards. Cached per request. */
export const loadPricedIntentPage = cache(async (slug: IntentLandingPageSlug) => {
  const base = getIntentLandingPage(slug);
  if (!base) throw new Error(`Intent landing page data missing: ${slug}`);
  const services = await listActiveServices(await getDb());
  return { page: fillPrices(base, services), prices: pageServices(base, services) };
});
