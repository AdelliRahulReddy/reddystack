import { NextResponse } from 'next/server';
import * as yup from 'yup';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { randomUUID } from 'node:crypto';

import { siteConfig } from '@/data/siteConfig';
import { contactBudgetTitles } from '@/data/contactOptions';
import { listEnquiryChoices } from '@/lib/enquiryChoices';
import { CUSTOM_INTENT_SLUGS, mergeServices } from '@/lib/customIntents';
import { getDb } from '@/lib/db';
import { insertEnquiry } from '@/lib/enquiries';
import { enquiryMarket, sanitizeAttribution } from '@/lib/attribution';
import { allowFormPost } from '@/lib/rateLimit';
import { contactDetails } from '@/lib/contactDetails';
import { verifyEnquiryTurnstile } from '@/lib/enquiryTurnstile';

import { sendEnquiryReceipt } from '@/lib/enquiryReceipt';

export const runtime = 'nodejs';

const contactSchema = yup
  .object({
    name: yup.string().trim().max(100).required(),
    ...contactDetails,
    company: yup.string().trim().max(200).required(),
    message: yup.string().trim().max(4000).required(),
    budget: yup.string().oneOf(['Not specified', ...contactBudgetTitles]).default('Not specified'),
    services: yup.array().max(12).of(yup.string().trim().max(120).required()).default([]).required(),
    // Allowlisted custom requests; the label is derived on the server, never taken from the visitor.
    customIntents: yup.array().max(6).of(yup.string().oneOf(CUSTOM_INTENT_SLUGS).required()).default([]).required(),
    website: yup.string().max(0).default(''),
    sourcePage: yup.string().max(200).matches(/^\/(?!\/)[a-z0-9/-]*(?![\s\S])/, { excludeEmptyString: true }).default(''),
    // Checked field by field in sanitizeAttribution; bad values become '' instead of failing the enquiry.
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
  const requestId = randomUUID();
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: 'Please use the contact form on this website.' }, { status: 403 });
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return NextResponse.json({ error: 'Please send a JSON enquiry.' }, { status: 415 });
  }
  try {
    const { env } = await getCloudflareContext({ async: true });
    const reader = request.body?.getReader();
    if (!reader) return NextResponse.json({ error: 'An enquiry is required.' }, { status: 400 });
    const decoder = new TextDecoder();
    let bytes = 0;
    let json = '';
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > 24 * 1024) {
          await reader.cancel();
          return NextResponse.json({ error: 'Your enquiry is too large. Please shorten it.' }, { status: 413 });
        }
        json += decoder.decode(value, { stream: true });
      }
      json += decoder.decode();
    } finally {
      reader.releaseLock();
    }
    const body = JSON.parse(json);
    const payload = await contactSchema.validate(body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (!(await allowFormPost(request, 'contact'))) {
      return NextResponse.json({ error: 'Too many enquiries. Please try again in a minute or contact us directly.' }, {
        status: 429, headers: { 'Retry-After': '60' },
      });
    }

    const secret = process.env.TURNSTILE_SECRET;
    const hostnames = process.env.TURNSTILE_HOSTNAMES;
    if (!secret || !hostnames) {
      console.error('contact_send_failed', { requestId, reason: 'turnstile_not_configured' });
      return NextResponse.json(
        { error: 'The security check is temporarily unavailable. Please email us or use WhatsApp.' },
        { status: 503 },
      );
    }
    if (!(await verifyEnquiryTurnstile(body.challengeToken, body.formAction, new URL(request.url).hostname, { secret, hostnames }))) {
      return NextResponse.json({ error: 'The security check didn’t pass. Please try again.' }, { status: 403 });
    }

    // Service choices come from the same rows as the price list. If the database
    // is unreachable, accept the enquiry rather than lose it.
    const db = await getDb();
    const choices = await listEnquiryChoices(db);
    const services = mergeServices(payload.services, payload.customIntents, choices && choices.map((choice) => choice.title));
    if (!services) {
      return NextResponse.json({ error: 'Please complete all required fields correctly.' }, { status: 400 });
    }

    const source = payload.sourcePage || '/contact';
    const attribution = sanitizeAttribution({ ...payload.attribution, market: enquiryMarket(payload.attribution, source) }, source);
    const originLine = `Market: ${attribution.market || 'unknown'} · Channel: ${attribution.channel || 'unknown'} · Landing page: ${attribution.landing_page || 'unknown'}`;

    const selectedServices = services.length
      ? services.join(', ')
      : 'Not selected';

    const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;

    const subject = `New ReddyStack enquiry from ${payload.name.replace(/\s+/g, ' ')}`;
    const text = [
      `Name: ${payload.name}`,
      `Phone: ${payload.phone || 'Not given'}`,
      `Email: ${payload.email || 'Not given'}`,
      `Business / project: ${payload.company}`,
      `Budget: ${payload.budget}`,
      `Services: ${selectedServices}`,
      `Source page: ${payload.sourcePage || '/contact'}`,
      originLine,
      `Enquiry reference: ${requestId}`,
      '',
      'Message:',
      payload.message,
    ].join('\n');

    const html = `
      <div>
        <h2>New ReddyStack inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(payload.phone || 'Not given')}</p>
        <p><strong>Email:</strong> ${escapeHtml(payload.email || 'Not given')}</p>
        <p><strong>Business / project:</strong> ${escapeHtml(payload.company)}</p>
        <p><strong>Budget:</strong> ${escapeHtml(payload.budget)}</p>
        <p><strong>Services:</strong> ${escapeHtml(selectedServices)}</p>
        <p><strong>Source page:</strong> ${escapeHtml(payload.sourcePage || '/contact')}</p>
        <p>${escapeHtml(originLine)}</p>
        <p><strong>Enquiry reference:</strong> ${requestId}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(payload.message).replace(/\n/g, '<br />')}</p>
      </div>
    `;

    // Save before notifying. Either channel can retain a validated enquiry during an outage.
    let saved = false;
    try {
      saved = Boolean(db && await insertEnquiry(db, {
        name: payload.name,
        business_name: payload.company,
        phone: payload.phone,
        email: payload.email,
        service_interest: selectedServices,
        message: payload.budget === 'Not specified' ? payload.message : [`Budget: ${payload.budget}`, payload.message].join(' · '),
        source: 'website',
        attribution,
      }, requestId));
    } catch {
      // Continue to the owner email even when the database write throws.
    }
    if (!saved) console.error('contact_enquiry_insert_failed', { requestId, reason: 'db_unavailable' });

    if (!env.ENQUIRY_EMAIL) {
      console.error('contact_send_failed', { requestId, reason: 'not_configured', saved });
      if (saved) return NextResponse.json({ success: true, requestId });
      return NextResponse.json(
        { error: 'The form is temporarily unavailable. Please email us or use WhatsApp.', requestId },
        { status: 503 },
      );
    }

    try {
      await env.ENQUIRY_EMAIL.send({
        from: { email: 'hello@reddystack.com', name: 'ReddyStack' },
        to: toEmail,
        ...(payload.email ? { replyTo: payload.email } : {}),
        subject,
        text,
        html,
      });
    } catch (cause) {
      const code = cause && typeof cause === 'object' && 'code' in cause ? cause.code : undefined;
      const reason = typeof code === 'string' && /^E_[A-Z0-9_]{1,58}$/.test(code) ? code : 'provider_error';
      console.error('contact_send_failed', { requestId, reason, saved });
      if (saved) return NextResponse.json({ success: true, requestId });
      return NextResponse.json(
        { error: 'Unable to send right now. Your form is unchanged; retry or contact us directly.', requestId },
        { status: 502 },
      );
    }

    if (saved && db && payload.email && process.env.ENQUIRY_RECEIPTS === 'on') {
      try {
        await sendEnquiryReceipt(db, payload.name, payload.email, toEmail);
      } catch {
        console.error('contact_receipt_failed', { requestId });
      }
    }

    return NextResponse.json({ success: true, requestId });
  } catch (error) {
    if (error instanceof yup.ValidationError || error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Please complete all required fields correctly.' },
        { status: 400 }
      );
    }

    console.error('contact_send_failed', { requestId, reason: 'transport_or_internal_error' });
    return NextResponse.json(
      { error: 'Unable to send right now. Your form is unchanged; retry or contact us directly.', requestId },
      { status: 502 }
    );
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
