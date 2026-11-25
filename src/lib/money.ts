// Whole-INR amounts are stored as integers. Format them for the Indian
// visitor without decimals: 14999 -> "₹14,999".

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

export function formatInr(amountInWholeRupees: number): string {
  return inrFormatter.format(amountInWholeRupees);
}

/** Whole amounts in either stored currency: formatMoney(750, 'USD') -> "US$750". */
export function formatMoney(amount: number, currency: 'INR' | 'USD'): string {
  if (currency === 'INR') return formatInr(amount);
  return new Intl.NumberFormat('en', { style: 'currency', currency: 'USD', currencyDisplay: 'symbol', maximumFractionDigits: 0 })
    .format(amount)
    .replace(/^\$/, 'US$');
}

/** Reads the fx_rates setting ("SGD=1.30,AED=3.67") into { SGD: 1.3, AED: 3.67 }. Bad pairs are skipped. */
export function parseFxRates(value: string): Record<string, number> {
  const rates: Record<string, number> = {};
  for (const pair of value.split(',')) {
    const [code, rate] = pair.split('=').map((s) => s.trim());
    const n = Number(rate);
    if (/^[A-Z]{3}$/.test(code ?? '') && Number.isFinite(n) && n > 0) rates[code] = n;
  }
  return rates;
}

/** "about S$975": a USD amount shown in local currency, rounded to a friendly figure. Null if no rate. */
export function approxLocal(usd: number, currency: string, rates: Record<string, number>): string | null {
  const rate = rates[currency];
  if (!rate) return null;
  const raw = usd * rate;
  const step = raw >= 1000 ? 10 : 5;
  const prefix = LOCAL_PREFIX[currency] ?? `${currency} `;
  return `${prefix}${new Intl.NumberFormat('en').format(Math.round(raw / step) * step)}`;
}

// Unambiguous prefixes, so a local figure never looks like US dollars.
const LOCAL_PREFIX: Record<string, string> = { SGD: 'S$', AUD: 'A$', NZD: 'NZ$', AED: 'AED ', EUR: '€', GBP: '£' };
