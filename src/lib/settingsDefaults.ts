import type { AppSettings } from '@/types/database';

// Seed values, kept in one named place so the public site has a known fallback
// while the database remains the source of truth.
export const DEFAULT_SETTINGS: AppSettings = {
  whatsapp_number: '917207022577',
  email: 'rahul@reddystack.com',
  advance_percent: 50,
  guarantee_text:
    'Not live with first enquiries in the agreed window? We work free until it is.',
  fx_rates: 'SGD=1.30,AED=3.67,AUD=1.53,NZD=1.70,EUR=0.86,GBP=0.75',
};
