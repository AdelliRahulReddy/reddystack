import { NextResponse } from 'next/server';
import * as yup from 'yup';

import { getDb } from '@/lib/db';
import { listBundles } from '@/lib/bundles';
import { listActiveServices, listServiceOptions } from '@/lib/services';
import { createQuote } from '@/lib/quotes';
import { sanitizeAttribution } from '@/lib/attribution';
import { allowFormPost } from '@/lib/rateLimit';
import { computeQuoteTotals } from '@/lib/quote';
import { resolveQuoteSelection } from '@/lib/quoteSelection';
import { planLabel } from '@/content/plainOffer';

export const runtime = 'nodejs';

const calculatorSchema = yup
  .object({
    bundle_ids: yup.array().of(yup.string().uuid()).max(10).default([]),
    service_ids: yup.array().of(yup.string().uuid()).max(50).default([]),
    option_ids: yup.array().of(yup.string().uuid()).max(50).default([]),
    ad_spend_estimate: yup.number().integer().min(0).max(100000000).default(0),
    name: yup.string().trim().max(100).required(),
    business_name: yup.string().trim().max(200).required(),
    phone: yup.string().trim().max(30).matches(/^\+?[\d ()-]+$/).test('digits', 'Invalid phone', (value) => {
      const count = value?.replace(/\D/g, '').length ?? 0;
      return count >= 7 && count <= 15;
    }).required(),
    email: yup.string().trim().email().max(254).default(''),
    message: yup.string().trim().max(4000).default(''),
    website: yup.string().max(0).default(''),
    // Checked field by field in sanitizeAttribution; bad values become '' instead of failing the quote.
    attribution: yup.object({
      landing_page: yup.string().max(200),
      channel: yup.string().max(40),
      market: yup.string().max(8),
      utm_source: yup.string().max(200),
      utm_medium: yup.string().max(200),
      utm_campaign: yup.string().max(200),
    }).default(undefined),
  })
  .required();

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: 'Please use the calculator on this website.' }, { status: 403 });
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return NextResponse.json({ error: 'Please send a JSON request.' }, { status: 415 });
  }

  let payload: yup.InferType<typeof calculatorSchema>;
  try {
    const body = await request.json();
    payload = await calculatorSchema.validate(body, { abortEarly: false, stripUnknown: true });
  } catch {
    return NextResponse.json({ error: 'Please complete all required fields correctly.' }, { status: 400 });
  }

  if (!(await allowFormPost(request, 'calculator'))) {
    return NextResponse.json({ error: 'Too many quotes. Please try again in a minute.' }, { status: 429, headers: { 'Retry-After': '60' } });
  }

  const client = await getDb();
  const [bundles, services, options] = await Promise.all([
    listBundles(client),
    listActiveServices(client),
    listServiceOptions(client),
  ]);

  if (!bundles || !services || !options) {
    return NextResponse.json(
      { error: 'Unable to build the quote right now. Please try again or use WhatsApp.' },
      { status: 502 },
    );
  }

  // Prices are resolved server-side from the DB, never trusted from the client.
  const { items: pricedItems, lines } = resolveQuoteSelection(
    {
      bundleIds: (payload.bundle_ids ?? []).filter((id): id is string => Boolean(id)),
      serviceIds: (payload.service_ids ?? []).filter((id): id is string => Boolean(id)),
      optionIds: (payload.option_ids ?? []).filter((id): id is string => Boolean(id)),
    },
    { bundles, services, options },
  );

  if (lines.every((line) => line.kind === 'option')) {
    return NextResponse.json({ error: 'Pick at least one service to build a quote.' }, { status: 400 });
  }

  const requestedCount = [payload.bundle_ids, payload.service_ids, payload.option_ids]
    .reduce((sum, ids) => sum + new Set(ids).size, 0);
  if (lines.length !== requestedCount) {
    return NextResponse.json({ error: 'A selected item is unavailable. Refresh the calculator and check your selection.' }, { status: 409 });
  }

  const totals = computeQuoteTotals(pricedItems);
  const serviceInterest = lines.filter((line) => line.kind !== 'option').map((line) => line.name).join(', ');

  const result = await createQuote(client, {
    lines,
    totals,
    ad_spend_estimate: payload.ad_spend_estimate,
    enquiry: {
      name: payload.name,
      business_name: payload.business_name,
      phone: payload.phone,
      email: payload.email,
      service_interest: serviceInterest,
      message: payload.message,
      source: 'calculator',
      attribution: sanitizeAttribution(payload.attribution, '/calculator'),
    },
  });

  if (!result) {
    return NextResponse.json(
      { error: 'Unable to save the quote right now. Please try again or use WhatsApp.' },
      { status: 502 },
    );
  }

  return NextResponse.json({
    success: true,
    quote_id: result.quote_id,
    totals,
    // The visitor sees (and sends on WhatsApp) the plan's public label.
    items_summary: pricedItems.map((item) => (item.type === 'bundle' ? planLabel : item.name)).join(', '),
  });
}
