type PriceRow = { slug: string; base_price: number; currency: string; is_active?: boolean };

import type { IntentLandingPage } from '../data/IntentLandingPagesData';
import { under10000Guidance } from '../data/intentLandingPages/under10000Guidance.ts';

export function validInrPrices<T extends PriceRow>(services: T[] | null): T[] {
  return (services ?? []).filter(s => s.is_active !== false && s.currency === 'INR' &&
    Number.isFinite(s.base_price) && s.base_price > 0);
}

export function budgetPage(page: IntentLandingPage, services: PriceRow[] | null): IntentLandingPage {
  const prices = validInrPrices(services);
  const landing = prices.find(s => s.slug === 'landing-page-basic');
  if (landing && landing.base_price < 10000) return page;

  const guidance = { ...page, ...under10000Guidance };
  if (landing) return { ...guidance, contactService: 'landing-page-basic' };

  const reason = services && !services.some(s => s.slug === 'landing-page-basic' && s.is_active !== false)
    ? 'The landing page package is not currently listed.'
    : 'We cannot confirm the current landing page price.';
  const message = reason + ' Tell us your budget and we will confirm the available options in writing.';
  return {
    ...guidance,
    intro: message,
    metaDescription: message,
    pricingText: message,
    faqItems: guidance.faqItems.map((item, i) => i === 0 ? { ...item, answer: message } : item),
  };
}
